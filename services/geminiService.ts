import { GoogleGenAI, Modality } from "@google/genai";
import { AIAnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64data = reader.result as string;
      if (base64data && base64data.includes(',')) {
        const base64Content = base64data.split(',')[1];
        resolve(base64Content);
      } else {
        reject(new Error("Invalid base64 data"));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const playPronunciation = async (text: string): Promise<void> => {
  try {
    let retries = 2;
    let base64Audio = undefined;

    while (retries > 0 && !base64Audio) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash-preview-tts",
          contents: [{ parts: [{ text: text }] }],
          config: {
            responseModalities: [Modality.AUDIO],
          },
        });
        base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      } catch (e) {
        console.warn("TTS attempt failed", e);
      }
      retries--;
    }

    if (!base64Audio) return;

    const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
    const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContext, 24000, 1);
    const source = outputAudioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(outputAudioContext.destination);
    source.start();
  } catch (error) {
    console.error("TTS failed", error);
  }
};

export const analyzeAudio = async (
  audioBlob: Blob,
  targetText: string,
  instruction: string
): Promise<AIAnalysisResult> => {
  try {
    const base64Audio = await blobToBase64(audioBlob);
    const model = "gemini-2.5-flash"; 
    
    const prompt = `
      You are a strict Tajweed (Arabic pronunciation) teacher.
      Student input: Audio of them reading "${targetText}".
      Specific Instruction: "${instruction}" (Bangla).
      
      Task: Analyze the pronunciation accuracy (Makhraj), timing, and clarity.
      
      Output ONLY a JSON object with:
      - "score": number (0-100)
      - "feedback": string (In Bangla, encouraging and specific about how to improve)
      - "isCorrect": boolean (true if score > 70)
      - "metrics": object containing:
        - "clarity": number (0-100, how clear the voice is)
        - "timing": number (0-100, following long/short vowels)
        - "makhraj": number (0-100, correct origin point of the letter)
      
      Example:
      {"score": 85, "feedback": "সুন্দর হয়েছে, তবে অক্ষরটি আরও একটু স্পষ্টভাবে উচ্চারণ করুন।", "isCorrect": true, "metrics": {"clarity": 80, "timing": 90, "makhraj": 85}}
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "audio/webm",
                data: base64Audio,
              },
            },
          ],
        },
      ],
    });

    const textResponse = response.text || "";
    const jsonMatch = textResponse.match(/\{[\s\S]*\}/);
    
    if (jsonMatch) {
      const result = JSON.parse(jsonMatch[0]) as AIAnalysisResult;
      return {
        score: result.score,
        feedback: result.feedback,
        isCorrect: result.isCorrect,
        metrics: result.metrics || { clarity: 70, timing: 70, makhraj: 70 }
      };
    }
    
    throw new Error("Invalid response format");

  } catch (error) {
    console.error("AI Analysis failed", error);
    return {
      score: 0,
      feedback: "সার্ভারে সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।",
      isCorrect: false,
      metrics: { clarity: 0, timing: 0, makhraj: 0 }
    };
  }
};