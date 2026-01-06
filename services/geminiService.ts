
import { GoogleGenAI, Type } from "@google/genai";
import { Registration } from "../types";
import { CONTACT_EMAIL, PAYMENT_NUMBERS, ACADEMY_NAME } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateConfirmationMessage = async (reg: Registration): Promise<string> => {
  const prompt = `Générer un message de confirmation chaleureux et professionnel pour une inscription à ${ACADEMY_NAME}.
  Détails de l'étudiant: ${reg.firstName} ${reg.lastName}
  Langue: ${reg.language}
  Type de formation: ${reg.trainingType} ($${reg.price})
  Mode de paiement: ${reg.paymentMode}
  Numéro de paiement: ${PAYMENT_NUMBERS[reg.paymentMode]}
  Email de contact: ${CONTACT_EMAIL}
  
  Instructions spécifiques à inclure:
  1. Féliciter pour le choix de la langue ${reg.language}.
  2. Rappeler le montant de $${reg.price}.
  3. Donner l'instruction d'envoyer l'argent au numéro ${PAYMENT_NUMBERS[reg.paymentMode]} via ${reg.paymentMode}.
  4. Demander d'envoyer une capture d'écran de confirmation à ${CONTACT_EMAIL}.
  5. Si formation individuelle, mentionner que les jours (${reg.selectedDays?.join(', ')}) seront confirmés par un conseiller.
  
  Le message doit être structuré en HTML léger ou texte clair avec des emojis.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.7,
      },
    });
    return response.text || "Merci pour votre inscription ! Veuillez procéder au paiement.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return `Merci pour votre inscription ! Veuillez envoyer $${reg.price} via ${reg.paymentMode} au ${PAYMENT_NUMBERS[reg.paymentMode]}. Envoyez votre preuve à ${CONTACT_EMAIL}.`;
  }
};
