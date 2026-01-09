const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
    }
});

const sendEmail = async (to, subject, text, html) => {
    try {

        if(!to || !subject) {
            throw new Error("MISSING_REQUIRED_FIELDS");
        }

        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to,
            subject,
            text,
            html
        });
        

    } catch (err) {
        console.log(err);
        throw new Error("EMAIL_SENDING_FAILED", { cause: err.message });
    }
}
module.exports = { sendEmail };