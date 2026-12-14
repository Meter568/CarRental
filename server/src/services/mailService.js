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

    async sendConfirmRental(to, rentalDetails) {
        const {
            rentalId,
            carName,
            carYear,
            pickupDate,
            returnDate,
            location,
            totalAmount,
            paymentMethod = 'Cash',
        } = rentalDetails;

        const formatDate = (value) => {
            const date = new Date(value);

            if (Number.isNaN(date.getTime())) {
                return String(value);
            }

            return new Intl.DateTimeFormat('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            }).format(date);
        };

        const text = [
            'Your CarRental booking is confirmed.',
            `Booking #${rentalId}`,
            `Car: ${carName}${carYear ? ` (${carYear})` : ''}`,
            `Rental period: ${formatDate(pickupDate)} - ${formatDate(returnDate)}`,
            `Pick-up location: ${location}`,
            `Total: $${Number(totalAmount).toFixed(2)}`,
            `Payment method: ${paymentMethod}`,
            'If you received this email unexpectedly, you can safely ignore it.',
        ].join('\n');

        await this.transporter.sendMail({
            from: process.env.SMTP_USER,
            to,
            subject: `CarRental booking confirmed — #${rentalId}`,
            text,
            html: `
                <div style="margin:0; padding:32px 16px; background:#f4f7f6; font-family:Arial,sans-serif; color:#17202a">
                    <div style="max-width:620px; margin:0 auto; background:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 10px 30px rgba(8,22,39,0.08)">
                        <div style="padding:28px 32px; background:#081627; color:#ffffff">
                            <div style="font-size:12px; letter-spacing:2px; text-transform:uppercase; color:#35ad55; font-weight:bold">CarRental</div>
                            <h1 style="margin:10px 0 0; font-size:28px; line-height:1.2">Booking confirmed</h1>
                        </div>

                        <div style="padding:32px">
                            <p style="margin:0 0 24px; font-size:16px; line-height:1.6">
                                Thank you! Your rental is reserved. Show this booking details at the pickup location.
                            </p>
                            <p style="margin:0 0 24px; font-size:14px; line-height:1.6; color:#56705d">
                                If you received this email unexpectedly, you can safely ignore it.
                            </p>

                            <div style="border:1px solid #dfe6e3; border-radius:12px; padding:20px">
                                <div style="margin-bottom:18px">
                                    <div style="font-size:12px; color:#748079; text-transform:uppercase; letter-spacing:1px">Booking</div>
                                    <div style="margin-top:4px; font-size:20px; font-weight:bold">#${rentalId}</div>
                                </div>

                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
                                    <tr>
                                        <td style="padding:14px 12px 14px 0; border-top:1px solid #edf1ef; width:50%">
                                            <div style="font-size:12px; color:#748079">Vehicle</div>
                                            <div style="margin-top:5px; font-size:15px; font-weight:bold">${carName}${carYear ? ` · ${carYear}` : ''}</div>
                                        </td>
                                        <td style="padding:14px 0 14px 12px; border-top:1px solid #edf1ef">
                                            <div style="font-size:12px; color:#748079">Payment</div>
                                            <div style="margin-top:5px; font-size:15px; font-weight:bold">${paymentMethod}</div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding:14px 12px 14px 0; border-top:1px solid #edf1ef">
                                            <div style="font-size:12px; color:#748079">Pickup</div>
                                            <div style="margin-top:5px; font-size:15px; font-weight:bold">${formatDate(pickupDate)}</div>
                                        </td>
                                        <td style="padding:14px 0 14px 12px; border-top:1px solid #edf1ef">
                                            <div style="font-size:12px; color:#748079">Return</div>
                                            <div style="margin-top:5px; font-size:15px; font-weight:bold">${formatDate(returnDate)}</div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td colspan="2" style="padding:14px 0; border-top:1px solid #edf1ef">
                                            <div style="font-size:12px; color:#748079">Pick-up location</div>
                                            <div style="margin-top:5px; font-size:15px; font-weight:bold">${location}</div>
                                        </td>
                                    </tr>
                                </table>
                            </div>

                            <div style="margin-top:20px; display:flex; padding:18px 20px; background:#edf8ef; border-radius:12px">
                                <div style="width:100%">
                                    <div style="font-size:12px; color:#56705d; text-transform:uppercase">Total amount</div>
                                    <div style="margin-top:4px; font-size:24px; color:#1f7a3a; font-weight:bold">$${Number(totalAmount).toFixed(2)}</div>
                                </div>
                            </div>
                        </div>

                        <div style="padding:20px 32px; background:#f8faf9; border-top:1px solid #edf1ef; font-size:12px; color:#748079">
                            CarRental · This message confirms your booking request.
                        </div>
                    </div>
                </div>
            `,
        });
    }

    async sendCodeForgetPassword(to, code) {
        await this.transporter.sendMail({
            from: process.env.SMTP_USER,
            to,
            subject: 'CarRental password reset',
            text: `Your password reset code is ${code}. It expires in 10 minutes.`,
            html: `
                <div style="font-family: Arial, sans-serif">
                    <h2>Reset your password</h2>
                    <p>Use this code to reset your password:</p>
                    <div style="font-size: 28px; font-weight: bold; letter-spacing: 6px">${code}</div>
                    <p>The code expires in 10 minutes.</p>
                </div>
            `,
        });
    }

    async sendCodeChangeEmail(to, code) {
        await this.transporter.sendMail({
            from: process.env.SMTP_USER,
            to,
            subject: 'CarRental change email',
            text: `Your change email code is ${code}. It expires in 10 minutes`,
            html: `
                <div style="font-family: Arial, sans-serif">
                    <h2>Change your email</h2>
                    <p>Use this code to change your email:</p>
                    <div style="font-size: 28px; font-weight: bold; letter-spacing: 6px">${code}</div>
                    <p>The code expires in 10 minutes.</p>
                </div>
            `,
        });
    }
}

module.exports = new MailService();
