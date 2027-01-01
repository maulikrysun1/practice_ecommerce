
import nodemailer from "nodemailer";

export const sendEmail = async (
    email,
    emailType,
    userId
) => {
    const {
        MAILTRAP_HOST,
        MAILTRAP_PORT,
        MAILTRAP_USER,
        MAILTRAP_PASSWORD,
        DOMAIN,
        EMAIL_FROM,
    } = process.env;

    if (
        !MAILTRAP_HOST ||
        !MAILTRAP_PORT ||
        !MAILTRAP_USER ||
        !MAILTRAP_PASSWORD ||
        !DOMAIN ||
        !EMAIL_FROM
    ) {
        throw new Error("Missing environment variables");
    }

    console.log("SMTP CONFIG CHECK:", {
        host: MAILTRAP_HOST,
        port: Number(MAILTRAP_PORT),
        username: MAILTRAP_USER,
        passwordLength: MAILTRAP_PASSWORD.length,
    });

    const transport = nodemailer.createTransport({
        host: MAILTRAP_HOST.trim(),
        port: Number(MAILTRAP_PORT),
        secure: false,
        auth: {
            user: MAILTRAP_USER.trim(),
            pass: MAILTRAP_PASSWORD.trim(),
        },
    });

    console.log("Connecting to Mailtrap...");

    try {
        await transport.verify();

        console.log("Mailtrap SMTP connection successful");

        const verificationUrl =
            `${DOMAIN.replace(/\/$/, "")}/api/users/verify?id=${userId}`;

        const subject =
            emailType === "verify"
                ? "Verify Your Email"
                : "Reset Your Password";

        const html =
            emailType === "verify"
                ? `
                    <h2>Welcome!</h2>
                    <p>Thank you for creating an account.</p>
                    <p>Please click below to verify your email.</p>
                    <a href="${verificationUrl}">Verify Email</a>
                  `
                : `
                    <h2>Password Reset</h2>
                    <p>Please follow the password reset instructions.</p>
                  `;

        const mailResponse = await transport.sendMail({
            from: EMAIL_FROM,
            to: email,
            subject,
            html,
        });

        console.log("Email sent:", mailResponse.messageId);

        return mailResponse;

    } catch (error) {
        console.error("Mailtrap error:", error);
        throw error;
    } finally {
        transport.close();
    }
};
