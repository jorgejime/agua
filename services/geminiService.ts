
import { GoogleGenAI, Type, Part } from '@google/genai';
import { Report, ReportType, ClassifiedReport } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

// Helper to convert file to a Gemini-compatible Part
const fileToGenerativePart = async (file: File): Promise<Part> => {
  const base64EncodedData = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  return {
    inlineData: {
      mimeType: file.type,
      data: base64EncodedData,
    },
  };
};

export const classifyReport = async (description: string, file?: File): Promise<ClassifiedReport> => {
  try {
    const parts: Part[] = [{ text: `Clasifica el siguiente reporte ciudadano sobre un problema de agua. Descripción: "${description}"` }];

    if (file) {
      const filePart = await fileToGenerativePart(file);
      parts.unshift(filePart);
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: parts },
      config: {
        systemInstruction: `Eres un asistente experto en la clasificación de problemas de agua. Tu tarea es analizar la descripción y/o el archivo adjunto (imagen o audio) y clasificar el reporte en una de las siguientes categorías: Fuga, Corte, Contaminación, Desperdicio, u Otro. Debes responder únicamente con un objeto JSON.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            type: {
              type: Type.STRING,
              description: 'La categoría del reporte.',
              enum: [ReportType.Fuga, ReportType.Corte, ReportType.Contaminacion, ReportType.Desperdicio, ReportType.Otro],
            },
            summary: {
              type: Type.STRING,
              description: 'Un resumen conciso del problema en español, basado en la descripción y el archivo, en menos de 25 palabras.'
            },
          },
          required: ['type', 'summary'],
        },
      },
    });
    
    const parsedResponse = JSON.parse(response.text);

    // Validate if the type exists in our enum
    if (Object.values(ReportType).includes(parsedResponse.type as ReportType)) {
        return {
            type: parsedResponse.type as ReportType,
            summary: parsedResponse.summary,
        };
    } else {
        // Fallback if AI returns an invalid type
        return {
            type: ReportType.Otro,
            summary: parsedResponse.summary || 'No se pudo determinar el tipo de reporte.',
        };
    }
  } catch (error) {
    console.error("Error classifying report:", error);
    // Fallback in case of API error
    return {
      type: ReportType.Otro,
      summary: 'Error al procesar el reporte con IA. Clasificado como "Otro".',
    };
  }
};

export const generateWeeklySummary = async (reports: Report[]): Promise<string> => {
  if (reports.length === 0) {
    return "No hay reportes esta semana para generar un resumen.";
  }

  const reportDescriptions = reports.map(r => `- ${r.type} en ${r.community}: ${r.description}`).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analiza la siguiente lista de reportes de agua de esta semana y genera un resumen en texto de una o dos frases sobre las tendencias más importantes. Por ejemplo: "Esta semana aumentaron los cortes en un 20% respecto a la anterior" o "La mayoría de los reportes se concentran en la comunidad de San Pedro, principalmente por fugas."\n\nReportes:\n${reportDescriptions}`,
      config: {
        systemInstruction: "Eres un analista de datos especializado en gestión de recursos hídricos. Tu tarea es generar resúmenes claros y concisos para el público general.",
        temperature: 0.5,
      }
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating summary:", error);
    return "No se pudo generar el resumen debido a un error.";
  }
};
