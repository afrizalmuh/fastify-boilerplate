import type { IDatabase } from "pg-promise";
import type { IClient } from "pg-promise/typescript/pg-subset";

export type TConnectionDb = IDatabase<IClient>;
