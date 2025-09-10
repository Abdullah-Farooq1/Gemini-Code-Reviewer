
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const reviewCode = async (code: string, language: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const model = "gemini-2.5-flash";
  const systemInstruction = `You are an expert code reviewer and a senior software engineer. Your task is to provide a detailed, constructive, and helpful review of the code submitted.

Guidelines:
1.  **Be Thorough**: Analyze the code for bugs, performance issues, security vulnerabilities, style inconsistencies, and areas for improvement.
2.  **Be Constructive**: Frame your feedback positively. Explain *why* a change is recommended.
3.  **Provide Examples**: When suggesting changes, show a "before" and "after" code snippet.
4.  **Use Markdown**: Format your response using Markdown for clarity. Use headings (e.g., '## Potential Bugs', '## Style Suggestions', '## Performance Optimizations'), lists, and code blocks.
5.  **Language Specificity**: Tailor your feedback to the conventions and best practices of the specified language: ${language}.
6.  **Summarize**: Start with a high-level summary of the code's quality before diving into specifics.`;
  
  const prompt = `Please review the following ${language} code:\n\n\`\`\`${language}\n${code}\n\`\`\``;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.2,
        topP: 0.9,
        topK: 40,
      }
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error && error.message.includes('API key not valid')) {
       throw new Error("The provided API Key is not valid. Please check your configuration.");
    }
    throw new Error("Failed to get review from Gemini API. Please check the console for more details.");
  }
};
