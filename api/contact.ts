export default async function handler(req: any, res: any) {
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }

  try {
    const { name, email, subject, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Veuillez remplir tous les champs obligatoires (nom, email, message).' });
    }

    console.log(`[CONTACT RECEIVED IN SERVERLESS] Nom: ${name} | Email: ${email} | Sujet: ${subject || 'Aucun'} | Message: ${message}`);

    return res.status(200).json({
      success: true,
      message: `Merci ${name}, votre message a bien été envoyé ! Yao Dominique vous répondra dans les plus brefs délais à l'adresse ${email}.`
    });
  } catch (error: any) {
    console.error('Contact error in Serverless handler:', error);
    return res.status(500).json({ error: "Une erreur est survenue lors de l'envoi du message." });
  }
}
