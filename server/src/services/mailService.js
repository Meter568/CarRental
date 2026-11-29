const nodemailer = require('nodemailer');

class MailService {
    constructor() {
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            secure: false,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD,
            },
        });
    }

    async sendCode(to, code) {
        await this.transporter.sendMail({
            from: process.env.SMTP_USER,
            to,
            subject: 'CarRental email confirmation',
            text: `Your confirmation code: ${code}. It expires in 10 minutes.`,
            html: `
                <div style="font-family: Arial, sans-serif">
                    <h2>Confirm your email</h2>
                    <p>Use this code to complete registration:</p>
                    <div style="font-size: 28px; font-weight: bold; letter-spacing: 6px">${code}</div>
                    <p>The code expires in 10 minutes.</p>
                </div>
            `,
        });
    }
}

module.exports = new MailService();
