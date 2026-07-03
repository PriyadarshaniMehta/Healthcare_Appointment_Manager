import { createDoctor, getAllDoctors } from "../services/doctorService.js";

export const addDoctor = async (req, res) => {
  try {
    const doctor = await createDoctor(req.body);

    res.status(201).json({
      success: true,
      message: "Doctor added successfully",
      data: doctor,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


export const getDoctors = async (req, res) => {
  try {
    const doctors = await getAllDoctors();

    res.json({
      success: true,
      data: doctors,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};