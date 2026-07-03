import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const sendAppointmentEmail = async (
    to,
    doctorName,
    date,
    time
) => {

    await transporter.sendMail({

        from: process.env.EMAIL_USER,

        to,

        subject: "Appointment Confirmation",

        html: `
            <h2>Healthcare Appointment Manager</h2>

            <p>Your appointment has been booked successfully.</p>

            <hr>

            <p><strong>Doctor:</strong> ${doctorName}</p>

            <p><strong>Date:</strong> ${date}</p>

            <p><strong>Time:</strong> ${time}</p>

            <p><strong>Status:</strong> Pending</p>

            <hr>

            <p>Thank you for using our Healthcare Appointment Management System.</p>
        `,
    });

};