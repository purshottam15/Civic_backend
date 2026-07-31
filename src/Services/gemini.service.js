const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const fs = require("fs");
// const ai = require("./gemini.service");

exports.verifyComplaintImage = async (
  imagePath,
  complaint
) => {
  const image = fs.readFileSync(imagePath);

  const imagePart = {
    inlineData: {
      data: image.toString("base64"),
      mimeType: "image/jpeg",
    },
  };

  const prompt = `
You are an AI that validates civic complaints.

Complaint:
"${complaint}"

Determine whether the uploaded image supports the complaint.

Return ONLY a valid JSON object.

Do not use markdown.
Do not wrap the JSON inside json.
Do not include any explanation before or after the JSON.

{
  "is_valid": true,
  "confidence": 0.94,
  "reason": "Image clearly matches the complaint."
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-flash-latest",
    contents: [
      {
        parts: [
          {
            text: prompt,
          },
          imagePart,
        ],
      },
    ],
  });

  return JSON.parse(response.text);
};



// module.exports = ai;