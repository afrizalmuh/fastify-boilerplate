import { Resend } from "resend";
import config from "@/config";

const resend = new Resend(config.RESEND_API_KEY);

export const sendEmail = async ({
	from,
	to,
	subject,
	html,
}: {
	from: string;
	to: string[];
	subject: string;
	html: string;
}) => {
	try {
		let senderEmail = from && from !== "" ? from : "Acme <onboarding@resend.dev>";
		let response = await resend.emails.send({
			from: senderEmail,
			to,
			subject,
			html: html,
		});
		console.log("response => ", response);

		// Check if domain verification error occurred
		if (response?.data === null && response?.error) {
			console.warn(
				`Domain "${from}" is not verified. Retrying with "Acme <onboarding@resend.dev>"...`,
			);

			senderEmail = "Acme <onboarding@resend.dev>";
			response = await resend.emails.send({
				from: senderEmail,
				to,
				subject,
				html,
			});
		}

		return response;
	} catch (error) {
		console.error(`"Error sending email. cause: ${JSON.stringify(error)}`);
		throw new Error("Failed to send email");
	}
};
