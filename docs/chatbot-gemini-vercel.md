# Chatbot AGDAL AI — configuration Gemini sur Vercel

Le chatbot appelle l'API Gemini uniquement côté serveur
(`src/app/api/chat/route.ts`). La clé n'est jamais dans le code,
le repo, le navigateur ni les logs. Sans clé, le site affiche un
message de fallback avec les contacts — rien ne casse.

## 1. Créer la clé
1. Ouvrir Google AI Studio : https://aistudio.google.com/apikey
2. Se connecter avec le compte Google du projet.
3. « Create API key », choisir ou créer un projet Google Cloud.
4. Copier la clé une seule fois, la garder hors du repo.

## 2. Ajouter la clé dans Vercel
1. Vercel > le projet AGDAL IT > Settings > Environment Variables.
2. Ajouter `GEMINI_API_KEY` = la clé, environnements
   **Production** et **Preview** (et Development si besoin).
3. Optionnel : `GEMINI_MODEL` pour changer de modèle
   (défaut dans le code : `gemini-3.5-flash-lite`, endpoint
   `POST https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`,
   en-tête `x-goog-api-key`, selon la documentation officielle
   https://ai.google.dev/api).
4. Redéployer (Deployments > Redeploy, ou nouveau push) :
   les variables ne s'appliquent qu'aux déploiements suivants.

## 3. Tester
1. Ouvrir le site déployé, bouton « AGDAL AI » en bas à droite.
2. Poser : « Le BabScan est-il gratuit ? » — réponse attendue :
   oui, 60 minutes, synthèse sous 48 h ouvrées.
3. Poser une question hors périmètre : l'assistant redirige.
4. Sans clé configurée : message de fallback avec téléphone et e-mail.

## 4. Protéger la clé
- Ne jamais la coller dans le code, un commit, une capture ou un chat.
- Dans Google Cloud Console, restreindre la clé à l'API
  « Generative Language API » si l'option est proposée.
- Surveiller les quotas dans AI Studio ; le rate-limit du site
  (12 messages/minute/IP, en mémoire) est du best effort serverless.
- En cas de fuite : révoquer la clé dans AI Studio, en créer une
  nouvelle, la remplacer dans Vercel, redéployer.
