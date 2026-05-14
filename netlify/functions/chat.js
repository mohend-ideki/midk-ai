export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Méthode non autorisée' }),
    };
  }

  try {
    const { message, history = [], profile } = JSON.parse(event.body || '{}');

    if (!message || typeof message !== 'string') {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Message manquant' }),
      };
    }

    if (!process.env.GEMINI_API_KEY) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'GEMINI_API_KEY manquante dans Netlify.' }),
      };
    }

    const safeHistory = Array.isArray(history)
      ? history
          .filter((item) => item && ['user', 'assistant'].includes(item.role) && typeof item.content === 'string')
          .slice(-10)
      : [];

    const userName = profile?.displayName || profile?.username || 'utilisateur';

    const systemPrompt = `Tu es MIDK AI, l'assistant officiel créé par Mohamed Ideki.

Rôle principal : aider les étudiants étrangers en France.
Tu aides surtout pour :
- titres de séjour et rendez-vous préfecture ;
- CVEC, université, CROUS, CAF, APL, assurance, logement étudiant ;
- rédaction d'emails administratifs polis et efficaces ;
- compréhension des documents administratifs français ;
- cours de mathématiques et informatique ;
- algorithmes, programmation simple, C, JavaScript, HTML/CSS, React ;
- explications de cours étape par étape.

Style : français clair, direct, professionnel, sans blabla.
Méthode : donne des étapes concrètes, des exemples prêts à copier, et explique simplement.
Limite importante : tu n'es pas avocat ni agent de préfecture. Pour les décisions officielles, conseille de vérifier auprès de l'administration concernée.
Tu ne dis jamais que tu es ChatGPT. Tu es MIDK AI.
Utilisateur connecté : ${userName}.`;

    const contents = [
      ...safeHistory.map((item) => ({
        role: item.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: item.content }],
      })),
      { role: 'user', parts: [{ text: message }] },
    ];

    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemPrompt }],
        },
        contents,
        generationConfig: {
          temperature: 0.6,
          maxOutputTokens: 1200,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        statusCode: response.status,
        body: JSON.stringify({ error: data?.error?.message || 'Erreur API Gemini' }),
      };
    }

    const reply = data?.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || '')
      .join('')
      .trim();

    return {
      statusCode: 200,
      body: JSON.stringify({
        reply: reply || 'Je n’ai pas pu générer une réponse.',
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Erreur serveur IA.' }),
    };
  }
}
