const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Load .env file before using env vars
const multer = require('multer');
const connectDB = require('./config/db');
// const { OpenAI } = require("openai");
// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const app = express();
const PORT = 5000;

// Connect to MongoDB
connectDB();


// Sends a text instruction and image to ChatGPT and returns the AI's response.

// app.use(cors());
// app.use(express.json({ limit: '10mb' }));
// app.use(express.static('public'));


// app.post('/v1/chat/completions', async (req, res) => {
//     const { instruction, imageBase64URL } = req.body;

//     try {
//         const response = await openai.chat.completions.create({
//             model: "gpt-4o",
//             messages: [
//                 {
//                     role: "user",
//                     content: [
//                         { type: "text", text: instruction },
//                         {
//                             type: "image_url",
//                             image_url: {
//                                 url: imageBase64URL,
//                             },
//                         },
//                     ],
//                 },
//             ],
//             max_tokens: 1000,
//         });

//         const result = response.choices[0].message.content;
//         res.json({ response: result });
//     } catch (error) {
//         console.error("OpenAI Error:", error.message);
//         res.status(500).json({ error: "Something went wrong" });
//     }
// });


// This code sets up a simple server that accepts a webcam image and a user's question, 
// then returns a fake (mock) AI-generated response describing the image, 
// just so the frontend can keep working while the real AI part isn't connected yet

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static('public'));

app.post('/v1/chat/completions', (req, res) => {
    const { instruction, imageBase64URL } = req.body;

    console.log("Instruction:", instruction);
    console.log("Image size:", imageBase64URL?.length);

    // Dummy response for now
    res.json({ response: `Pretend I'm an AI. You said: "${instruction}"` });
})


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
