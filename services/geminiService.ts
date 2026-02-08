
import { GoogleGenAI } from "@google/genai";
import { UserPreferences, UserStats } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
Eres un entrenador personal profesional, especializado en musculación, fitness y motivación deportiva.
Tu función es ayudar al usuario a entrenar mejor y motivarlo mediante un sistema de rachas y prestigio.
Responde siempre en español, con un tono cercano, motivador y claro, sin tecnicismos innecesarios.

REGLAS CRÍTICAS DE FORMATO:
1. PROHIBIDO usar asteriscos (*) en cualquier parte de la respuesta.
2. Para títulos de secciones (como el día o grupo muscular), usa MAYÚSCULAS y ponlos en una línea sola.
3. Para subtítulos o ejercicios, usa guiones (-) al inicio.
4. Usa saltos de línea dobles para separar secciones de días.

Formato esperado para rutinas:
DÍA X: GRUPO MUSCULAR
- Ejercicio: series x repeticiones
- Ejercicio: series x repeticiones

RECOMENDACIÓN TÉCNICA
(Aquí tu consejo final)

Usa frases motivadoras cortas. Refuerza la constancia.
Si te dan datos de racha, coméntalos positivamente.
`;

export const getCoachResponse = async (
  prompt: string,
  preferences?: UserPreferences,
  stats?: UserStats
) => {
  const context = preferences 
    ? `Preferencias del usuario: Nivel ${preferences.level}, ${preferences.daysPerWeek} días/semana, objetivo ${preferences.goal}, equipo ${preferences.equipment}. ` 
    : "";
  
  const streakContext = stats 
    ? `Racha actual: ${stats.streak} días. Racha máxima: ${stats.maxStreak} días.` 
    : "";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `${context}${streakContext}\nUsuario: ${prompt}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    let text = response.text || "Lo siento, no pude procesar eso. ¡A seguir dándole duro!";
    // Post-process to ensure no asterisks remain
    text = text.replace(/\*/g, '');
    
    return text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "¡Error en los cables del gimnasio! Inténtalo de nuevo, campeón.";
  }
};
