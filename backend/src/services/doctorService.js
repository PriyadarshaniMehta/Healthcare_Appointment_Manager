import prisma from "../config/prisma.js";

export const createDoctor = async (doctorData) => {
  const {
    name,
    specialization,
    email,
    phone,
    experience,
    available,
  } = doctorData;

  // Check if doctor already exists
  const existingDoctor = await prisma.doctor.findUnique({
    where: {
      email,
    },
  });

  if (existingDoctor) {
    throw new Error("Doctor already exists");
  }

  const doctor = await prisma.doctor.create({
    data: {
      name,
      specialization,
      email,
      phone,
      experience,
      available,
    },
  });

  return doctor;
};

export const getAllDoctors = async () => {
  return await prisma.doctor.findMany();
};