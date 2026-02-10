const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const { getFibonacci, getPrimes, getHCF, getLCM } = require("./utils");

const app = express();
app.use(cors());
app.use(express.json());

const EMAIL = process.env.OFFICIAL_EMAIL;

// Health api
app.get("/health", (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: EMAIL
    });
});


app.post("/bfhl", async (req, res) => {
    try {
        const keys = Object.keys(req.body);

        if (keys.length !== 1) {
            return res.status(400).json({
                is_success: false,
                error: "Send only one key"
            });
        }

        const key = keys[0];
        const value = req.body[key];
        let result;

        if (key === "fibonacci") {
            if (!Number.isInteger(value) || value < 1)
                return res.status(400).json({ is_success: false, error: "Invalid number" });

            result = getFibonacci(value);
        }

       
        else if (key === "prime") {
            if (!Array.isArray(value))
                return res.status(400).json({ is_success: false, error: "Array required" });

            result = getPrimes(value);
        }

        
        else if (key === "hcf") {
            if (!Array.isArray(value))
                return res.status(400).json({ is_success: false, error: "Array required" });

            result = getHCF(value);
        }

       
        else if (key === "lcm") {
            if (!Array.isArray(value))
                return res.status(400).json({ is_success: false, error: "Array required" });

            result = getLCM(value);
        }

        // gemini
        else if (key === "AI") {
            if (typeof value !== "string")
                return res.status(400).json({ is_success: false, error: "Question must be string" });

            const response = await axios.post(
               
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${process.env.GEMINI_API_KEY}`,
                {
                    contents: [
                        {
                            parts: [{ text: `Answer in ONE word only: ${value}` }]
                        }
                    ]
                },
                {
                    headers: { "Content-Type": "application/json" }
                }
            );

            const candidate = response.data.candidates?.[0];
            if (candidate && candidate.content?.parts?.[0]?.text) {
                result = candidate.content.parts[0].text.trim();
            } else {
                result = "No answer generated.";
            }
        }

        else {
            return res.status(400).json({
                is_success: false,
                error: "Invalid key"
            });
        }

        res.status(200).json({
            is_success: true,
            official_email: EMAIL,
            data: result
        });

    } catch (err) {
  
        const errorData = err.response?.data?.error || err.message;
        console.error("Gemini/API Error Details:", errorData);

        res.status(500).json({
            is_success: false,
            error: "AI service error",
            details: errorData.message || "Unknown error"
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));