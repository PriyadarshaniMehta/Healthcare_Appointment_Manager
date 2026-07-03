import {
  bookAppointment,
  getAppointments,
} from "../services/appointmentService.js";
export const createAppointment = async (req, res) => {
  try {
    const appointment = await bookAppointment(
      req.body,
      req.user.id
    );

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      data: appointment,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await getAppointments();

    res.json({
      success: true,
      data: appointments,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};