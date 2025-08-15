const emailTemplates = {
	signUp: {
		subject: "Welcome to Our Service",
		body: `
    <body style="font-family: Arial, sans-serif; background-color: #f6f8fa; padding: 20px;">
      <table align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; background: white; border-radius: 8px; overflow: hidden;">
        <tr>
          <td style="background-color: #4CAF50; padding: 16px; color: white; text-align: center;">
            <h2>Verify Your Email</h2>
          </td>
        </tr>
        <tr>
          <td style="padding: 20px; color: #333;">
            <p>Hi <b>{{name}}</b>,</p>
            <p>Thank you for signing up for <b>BOILERPLATE</b>! To complete your registration, please click the button below:</p>
            <p style="text-align: center; margin: 30px 0;">
              <a href="{{verificationLink}}" style="background-color: #4CAF50; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">Verify Email</a>
            </p>
            <p>If you did not sign up for <b>BOILERPLATE</b>, you can safely ignore this email.</p>
          </td>
        </tr>
        <tr>
          <td style="background-color: #f0f0f0; padding: 12px; text-align: center; font-size: 12px; color: #777;">
            © 2025 BOILERPLATE. All rights reserved.
          </td>
        </tr>
      </table>
    </body>
    `,
		requiredParams: ["name", "verificationLink"],
	},
};

const generateTemplate = (templateName: string, params: object) => {
	const template = emailTemplates[templateName];

	if (!template) {
		throw new Error(`Template "${templateName}" not found`);
	}

	const subject = template.subject.replace(/\{\{(\w+)\}\}/g, (_, key) => params[key] || "");
	const body = template.body.replace(/\{\{(\w+)\}\}/g, (_, key) => params[key] || "");

	return { subject, body };
};

export const emailHelper = (templateName, params, emailOptions) => {
	const emailTemplate = generateTemplate(templateName, params);
	return {
		...emailOptions,
		subject: emailTemplate.subject,
		html: emailTemplate.body,
	};
};
