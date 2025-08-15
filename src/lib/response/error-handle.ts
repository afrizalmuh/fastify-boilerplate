import type { FastifyReply, FastifyRequest } from "fastify";
import { InvariantError, PostgreError } from "../exception";
import { ClientError } from "../exception/client-error";

interface IerrorResponse {
	success?: boolean;
	message?: string;
	reason?: string;
	errorCode?: string;
	reqId?: string;
	statusCode?: number;
	code?: string;
	name?: string;
	data?: unknown;
}

const DEFAULT_ERROR_MESSAGE = "Ooops! Something went wrong";

export enum postgreError {
	TableNotExist = "42P01",
	InvalidQuerySyntax = "42601",
	UniqueConstraintViolation = "23505",
	ForeignKeyConstraintViolation = "23503",
	InvalidInputSyntax = "22P02",
	NotNullConstraintViolation = "23502",
	StringDataRightTruncation = "22001",
	CheckConstraintViolation = "23514",
	UndefinedColumn = "42703",
	DuplicateTable = "42P07",
	InvalidFunctionDefinition = "42P16",
	InvalidDatetimeFormat = "22007",
	DatetimeFieldOverflow = "22008",
	NumericValueOutOfRange = "22003",
	InvalidBinaryStringFormat = "22P05",
	ExclusionConstraintViolation = "23P01",
	SerializationFailure = "40001",
	DeadlockDetected = "40P01",
	DiskFull = "53100",
	OutOfMemory = "53200",
	ProgramLimitExceeded = "54000",
	ObjectNotInPrerequisiteState = "55000",
	QueryCanceled = "57014",
	IOError = "58030",
	ConnectionFailure = "08006",
	RaisedException = "P0001",
	NoDataFound = "P0002",
	TooManyRows = "P0003",
	InvalidParameterValue = "2F003",
	TransactionAborted = "25P02",
}

export const postgreErrorMessages: Record<postgreError, string> = {
	[postgreError.TableNotExist]: "Table does not exist in this schema",
	[postgreError.InvalidQuerySyntax]: "Invalid query syntax",
	[postgreError.UniqueConstraintViolation]: "Unique constraint violation",
	[postgreError.ForeignKeyConstraintViolation]: "Foreign key constraint violation",
	[postgreError.InvalidInputSyntax]: "Invalid input syntax for type",
	[postgreError.NotNullConstraintViolation]: "Not null constraint violation",
	[postgreError.StringDataRightTruncation]: "String data, right truncation",
	[postgreError.CheckConstraintViolation]: "Check constraint violation",
	[postgreError.UndefinedColumn]: "Undefined column",
	[postgreError.DuplicateTable]: "Duplicate table",
	[postgreError.InvalidFunctionDefinition]: "Invalid function definition",
	[postgreError.InvalidDatetimeFormat]: "Invalid datetime format",
	[postgreError.DatetimeFieldOverflow]: "Datetime field overflow",
	[postgreError.NumericValueOutOfRange]: "Numeric value out of range",
	[postgreError.InvalidBinaryStringFormat]: "Invalid binary string format",
	[postgreError.ExclusionConstraintViolation]: "Exclusion constraint violation",
	[postgreError.SerializationFailure]: "Serialization failure",
	[postgreError.DeadlockDetected]: "Deadlock detected",
	[postgreError.DiskFull]: "Disk full",
	[postgreError.OutOfMemory]: "Out of memory",
	[postgreError.ProgramLimitExceeded]: "Program limit exceeded",
	[postgreError.ObjectNotInPrerequisiteState]: "Object not in prerequisite state",
	[postgreError.QueryCanceled]: "Query canceled",
	[postgreError.IOError]: "IO error",
	[postgreError.ConnectionFailure]: "Connection failure",
	[postgreError.RaisedException]: "Raised exception",
	[postgreError.NoDataFound]: "No data found",
	[postgreError.TooManyRows]: "Too many rows",
	[postgreError.InvalidParameterValue]: "Invalid parameter value",
	[postgreError.TransactionAborted]:
		"Process aborted. Please try again. If the problem persists, contact support.",
};

export function errorResponse(request: FastifyRequest, reply: FastifyReply, err: IerrorResponse) {
	switch (true) {
		case err instanceof ClientError:
			return reply.code(Number(err.statusCode)).send({
				message: err.message,
				data: err.data,
			});

		case err instanceof InvariantError:
			return reply.code(400).send({
				message: err.message,
				data: err.data,
			});

		case err instanceof PostgreError:
			return reply.code(500).send({
				message: postgreErrorMessages[err.code] || err.message,
				code: `PG_${err.code || "PARAMS"}`,
			});

		default:
			return reply.code(err.statusCode || 500).send({
				message: err.message || DEFAULT_ERROR_MESSAGE,
				code: err.code || "InternalServerError",
				data: err?.data,
			});
	}
}
