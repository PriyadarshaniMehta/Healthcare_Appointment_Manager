import prisma from "../config/prisma.js";
import { sendAppointmentEmail } from "./emailService.js";

export const bookAppointment = async (appointmentData, patientId) => {
    const { doctorId, date, time } = appointmentData;

    // Check if doctor exists
    const doctor = await prisma.doctor.findUnique({
        where: {
            id: doctorId,
        },
    });

    if (!doctor) {
        throw new Error("Doctor not found");
    }

    if (!doctor.available) {
        throw new Error("Doctor is not available");
    }

    const appointment = await prisma.appointment.create({
        data: {
            patientId,
            doctorId,
            date: new Date(date),
            time,
            status: "PENDING",
        },
    });

    const patient = await prisma.user.findUnique({
        where: {
            id: patientId,
        },
    });

    await sendAppointmentEmail(
        patient.email,
        doctor.name,
        date,
        time
    );

    return appointment;
};

export const getAppointments = async () => {
    return await prisma.appointment.findMany();
};