import { analyzeSymptoms } from "../services/aiService.js";

export const symptomAnalysis = async (req, res) => {

    try {

        const { symptoms } = req.body;

        const response = await analyzeSymptoms(symptoms);

        res.json({
            success: true,
            response,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};