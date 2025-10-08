
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const transcribeAudio = async (base64Audio: string, mimeType: string): Promise<string> => {
  try {
    const audioPart = {
      inlineData: {
        mimeType: mimeType,
        data: base64Audio,
      },
    };
    
    const textPart = {
      text: "请将此音频转录为中文字幕，并以标准的 SRT 文件格式提供。确保包含准确的序号、时间戳 (格式为 HH:MM:SS,ms --> HH:MM:SS,ms) 和对应的文本。如果音频中有静音部分，请不要为这些部分生成字幕。",
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [audioPart, textPart] },
      config: {
        systemInstruction: "你是一个专业的转录员，专门从音视频中生成字幕文件。你的任务是准确地将所提供的音频转录成中文，并将其严格格式化为 SubRip 文本（.srt）文件格式。请确保时间戳准确无误，并为每个字幕条目正确编号。",
      }
    });

    const srtResult = response.text.trim();
    
    // Basic validation to check if the output looks like SRT
    if (!srtResult.includes('-->') || !srtResult.match(/^\d+\s*$/m)) {
      // Clean up potential markdown code blocks
      const cleanedResult = srtResult.replace(/```(srt)?/g, '').trim();
      if (cleanedResult.includes('-->')) {
        return cleanedResult;
      }
      console.warn("AI response doesn't look like a valid SRT format.", srtResult);
      throw new Error("AI未能生成有效的SRT格式。请尝试不同的文件或稍后重试。");
    }

    return srtResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to transcribe audio with Gemini API.");
  }
};
