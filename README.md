# MIDK WORLD Pro

Projet React + Vite + TypeScript + Tailwind + Firebase.

## Lancer le projet

```bash
npm install
npm run dev
```

## Build production

```bash
npm run build
npm run preview
```

## Structure

```text
src/
  components/   Composants réutilisables
  views/        Pages principales
  context/      FirebaseContext et logique Firebase
  data/         Données statiques
  lib/          Utilitaires et animations
  hooks/        Hooks React
  types/        Types TypeScript
```

## Important

La configuration Firebase existante est conservée dans `src/context/FirebaseContext.tsx`.
Le fichier `index.html` a été nettoyé pour supprimer les scripts injectés externes inutiles.


## MIDK AI Assistant

Cette version ajoute une page `MIDK AI` avec un chatbot IA.

### Configuration Netlify

Dans Netlify, ajoute les variables d'environnement :

```text
GROQ_API_KEY=ta_cle_groq
GROQ_MODEL=llama-3.1-8b-instant
```

La page IA réutilise la même authentification Firebase et sauvegarde les messages dans :

```text
users/{uid}/aiMessages
```


## MIDK AI - Gemini

Le chatbot utilise une Netlify Function :

```text
netlify/functions/chat.js
```

La clé Gemini ne doit jamais être placée dans le frontend React.
Sur Netlify, ajoute les variables :

```text
GEMINI_API_KEY=ta_cle_gemini
GEMINI_MODEL=gemini-2.5-flash
```

Rôle du chatbot : assistant pour étudiants étrangers en France, démarches administratives, emails, CVEC, préfecture, CAF/CROUS, mathématiques, informatique et programmation simple.


## Modifications MIDK AI ChatGPT-like

- Après connexion Firebase, l’utilisateur arrive directement sur MIDK AI.
- Interface plein écran inspirée de ChatGPT avec sidebar, zone de chat, champ de message en bas.
- Message d’accueil personnalisé : “Bonjour [nom], je suis MIDK AI. Je suis votre intelligence artificielle. Je peux vous aider pour quoi ?”.
- Assistant spécialisé pour étudiants étrangers en France : préfecture, titre de séjour, CVEC, CAF, CROUS, emails administratifs, mathématiques, informatique et programmation simple.
- Ajout du lien Instagram officiel : https://www.instagram.com/moh_end_267
- Ajout d’une notification “Abonnez-vous” vers Instagram.
- La clé Gemini reste côté Netlify Environment Variables : GEMINI_API_KEY. Elle ne doit jamais être mise dans src/, React, HTML ou GitHub.
