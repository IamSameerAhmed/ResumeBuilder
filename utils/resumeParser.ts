import { ResumeData } from '../types';
import Groq from 'groq-sdk'; // Make sure to: npm install groq-sdk

declare const window: any;

export const parseResumeFromPdf = async (file: File): Promise<Partial<ResumeData>> => {
  // 1. Extract text using PDF.js (Client Side)
  let extractedText = '';
  try {
    extractedText = await extractTextFromPdf(file);
    if (!extractedText || extractedText.trim().length === 0) {
      // Note: Groq is text-based. If PDF.js returns nothing (image-only PDF), 
      // you would need an OCR step before sending to Groq.
      throw new Error("No text could be extracted from this PDF.");
    }
  } catch (error) {
    console.error("PDF Text extraction failed:", error);
    throw error;
  }

  // 2. Use Groq AI
  try {
    console.log("Processing with Groq (Llama 3.3 70B)");
    return await parseWithGroq(extractedText);
  } catch (error: any) {
    console.error("Groq Parsing Failed:", error);
    throw new Error(error.message || "Failed to process resume with Groq");
  }
};

const extractTextFromPdf = async (file: File): Promise<string> => {
  if (!window.pdfjsLib) throw new Error("PDF.js not loaded.");
  
  if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const typedarray = new Uint8Array(e.target?.result as ArrayBuffer);
        const pdf = await window.pdfjsLib.getDocument(typedarray).promise;
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          fullText += textContent.items.map((item: any) => item.str).join(' ') + '\n';
        }
        resolve(fullText);
      } catch (error) { reject(error); }
    };
    reader.readAsArrayBuffer(file);
  });
};

// --- Groq Handler ---

const parseWithGroq = async (text: string): Promise<Partial<ResumeData>> => {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;
  const groq = new Groq({ apiKey, dangerouslyAllowBrowser: true });

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: `You are an expert HR assistant. Extract the following into a JSON object:
        {
          "personalInfo": {
            "fullName": "Full name of the candidate",
            "title": "Current job title or headline",
            "email": "Email address",
            "phone": "Phone number",
            "address": "Location/Address",
            "summary": "Professional summary"
          },
          "experience": [],
          "education": [],
          "skills": []
        }
        Rules:
        - If the name is at the top of the resume, extract it as fullName.
        - Preserve bullet points in descriptions using '\\n • '.
        - Return ONLY the JSON object.`
      },
      {
        role: "user",
        content: `Resume Text:\n${text.substring(0, 30000)}`
      }
    ],
    response_format: { type: "json_object" },
    temperature: 0.1,
  });

  const content = response.choices[0]?.message?.content;
  return processAiResponse(JSON.parse(content || "{}"));
};

const processAiResponse = (parsed: any): Partial<ResumeData> => {
  // Add IDs for React keys (same logic as before)
  if (parsed.experience) {
    parsed.experience = parsed.experience.map((exp: any, i: number) => ({ ...exp, id: `exp-ai-${i}` }));
  }
  if (parsed.education) {
    parsed.education = parsed.education.map((edu: any, i: number) => ({ ...edu, id: `edu-ai-${i}` }));
  }
  return parsed;
};