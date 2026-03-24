import nodemailer from 'nodemailer';

const createTransporter = async () => {
    const host = process.env.SMTP_HOST;
    const port = process.env.SMTP_PORT;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (host && port && user && pass) {
        return nodemailer.createTransport({
            host,
            port: Number(port),
            secure: Number(port) === 465, // true for 465, false for other ports
            auth: { user, pass }
        });
    }

    // If no SMTP config provided, return a dummy transporter that logs
    const testAccount = await nodemailer.createTestAccount();
    return nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
            user: testAccount.user,
            pass: testAccount.pass
        }
    });
};

export const sendEmail = async ({ to, subject, text, html }) => {
    try {
        const transporter = await createTransporter();
        const info = await transporter.sendMail({
            from: process.env.EMAIL_FROM || 'no-reply@example.com',
            to,
            subject,
            text,
            html
        });

        // If using Ethereal, provide preview URL in logs
        if (nodemailer.getTestMessageUrl && info) {
            const preview = nodemailer.getTestMessageUrl(info);
            if (preview) console.log('Preview URL: %s', preview);
        }

        return info;
    } catch (err) {
        console.error('sendEmail error:', err);
        throw err;
    }
};

export default sendEmail;
