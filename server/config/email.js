import nodemailer from 'nodemailer';

/**
 * OTP / auth emails must use a real SMTP account (e.g. Gmail with an App Password).
 * A previous Ethereal fallback made sendMail "succeed" while no email reached the user's inbox.
 */
const createTransporter = () => {
    const host = process.env.SMTP_HOST;
    const port = process.env.SMTP_PORT;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!host || !port || !user || !pass) {
        throw new Error(
            'SMTP is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS in server/.env. ' +
                'For Gmail, create an App Password (Google Account → Security → 2-Step Verification → App passwords) and use smtp.gmail.com port 587.'
        );
    }

    return nodemailer.createTransport({
        host,
        port: Number(port),
        secure: Number(port) === 465,
        auth: { user, pass },
    });
};

export const sendEmail = async ({ to, subject, text, html }) => {
    try {
        const transporter = createTransporter();
        const from = process.env.EMAIL_FROM || process.env.SMTP_USER;
        const info = await transporter.sendMail({
            from,
            to,
            subject,
            text,
            html,
        });
        return info;
    } catch (err) {
        console.error('sendEmail error:', err);
        throw err;
    }
};

export default sendEmail;
