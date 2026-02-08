
import { GoogleGenAI } from "@google/genai";
import { AspectRatio, HairColor, Hairstyle, SkinTone } from "../types";

export async function generateProductPhoto(
  base64Image: string,
  mimeType: string,
  config: {
    mode: 'studio' | 'avatar';
    stylePrompt?: string;
    scenePrompt?: string;
    posePrompt?: string;
    gender?: 'male' | 'female';
    hairColor?: HairColor;
    hairstyle?: Hairstyle;
    skinTone?: SkinTone;
    aspectRatio: AspectRatio;
  }
): Promise<string | null> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  let fullPrompt = '';
  
  if (config.mode === 'studio') {
    fullPrompt = `Keep the central product in this image EXACTLY the same. Maintain its shape, label, textures, and fine details. Replace the entire background with a ${config.stylePrompt}. Ensure the lighting matches the new environment and there are realistic shadows cast by the product onto the new surface. The output should be in ${config.aspectRatio} aspect ratio. The result must be a single, clean, high-resolution commercial product photograph.`;
  } else {
    fullPrompt = `Create a realistic high-end lifestyle commercial photograph in ${config.aspectRatio} aspect ratio. The scene is ${config.scenePrompt}. A realistic ${config.gender} human model with ${config.skinTone} skin and ${config.hairColor} ${config.hairstyle} hair is naturally holding, wearing, or using the product shown in the original image within this environment. ${config.posePrompt} The product must remain EXACTLY the same in shape, color, branding, and detail as it appears in the original photo. Integrate the product into the model's hands or onto their body in a natural, believable way. The model should have a professional appearance. The lighting on the model and the product must perfectly match the ${config.scenePrompt} environment. Ensure realistic contact shadows and depth of field.`;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image.split(',')[1],
              mimeType: mimeType,
            },
          },
          {
            text: fullPrompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: config.aspectRatio
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    return null;
  } catch (error) {
    console.error("Error generating product photo:", error);
    throw error;
  }
}
