import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const analyzeSymptoms = async (symptoms) => {

    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
    });

    const prompt = `
You are an AI healthcare assistant.

A patient reports these symptoms:

${symptoms}

Respond exactly in this format:

## Possible Condition
(Brief explanation)

## Recommended Specialist
(Name of specialist)

## Urgency
(Low / Medium / High)

## General Advice
(General wellness advice)

Important:
- Do NOT provide a definitive diagnosis.
- Always recommend consulting a licensed medical professional.
- Keep the response under 200 words.
`;

    const result = await model.generateContent(prompt);

    return result.response.text();

};