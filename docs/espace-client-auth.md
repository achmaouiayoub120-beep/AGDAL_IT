# Espace Client — authentification réelle

Connexion email + mot de passe, sans base de données. Les comptes vivent
uniquement dans les variables d'environnement serveur de Vercel ; aucun mot
de passe en clair n'existe dans le code, le repo ou le chat.

## Variables à ajouter dans Vercel

Project `agdal-it` → Settings → Environment Variables (Production + Preview) :

| Variable | Valeur |
| --- | --- |
| `AUTH_SECRET` | Chaîne aléatoire de 32 caractères minimum (ex. générée par un gestionnaire de mots de passe). Signe les sessions JWT HS256. |
| `PORTAL_ADMIN_EMAIL` | Email du compte admin simple. |
| `PORTAL_ADMIN_PASSWORD` | Mot de passe admin (12 caractères minimum), variable **sensitive**. Jamais dans le code, le repo ou le chat. |
| `PORTAL_ADMIN_NAME` | Optionnel : nom affiché de l'admin. |

Ces 3 variables (+ nom optionnel) suffisent pour ouvrir l'accès admin.
Alternative multi-comptes (clients) : `PORTAL_USERS_JSON`, tableau JSON
de comptes à hash scrypt, voir ci-dessous. Les deux voies coexistent ;
l'admin env prime en cas de doublon d'email.

```json
[
  {"email":"admin@agdal-it.ma","passwordHash":"scrypt$32768$8$1$...$...","name":"Ayoub Achmaoui","role":"admin"},
  {"email":"client@entreprise.ma","passwordHash":"scrypt$32768$8$1$...$...","name":"Nom du client","role":"client"}
]
```

- `role: "admin"` : voit les tickets de tous les comptes et la liste des
  comptes configurés (jamais les hash).
- `role: "client"` : ne voit que ses propres données (ownership par email,
  vérifiée côté serveur).

Sans `AUTH_SECRET` + au moins un compte (admin env ou JSON), la page de connexion affiche honnêtement
« en cours de configuration » et aucun accès n'est possible.

## Générer un hash de mot de passe

En local, dans le repo (le mot de passe est lu sur stdin, jamais affiché,
seul le hash sort) :

```bash
printf '%s' 'MotDePasseChoisiParLeCompte' | node scripts/hash-portal-password.mjs
```

Copier le hash `scrypt$...` dans `PORTAL_USERS_JSON`, puis redéployer.
12 caractères minimum imposés par le script.

## Sécurité en place

- Hash scrypt (N=32768, r=8, p=1, sel aléatoire 16 octets), vérification
  timing-safe, hash factice pour les emails inconnus (anti-énumération).
- Erreurs génériques « Email ou mot de passe incorrect. »
- Rate-limit : 8 tentatives / 5 minutes par IP + email.
- Session JWT HS256 signée `AUTH_SECRET`, expiration 24 h, cookie
  `httpOnly` + `secure` (production) + `sameSite=lax`. Logout efface le cookie.
- Données scopées par propriétaire côté serveur ; un client ne peut ni lire
  ni répondre au ticket d'un autre (404 générique).
- Aucune donnée de démonstration : services/factures/contrats/rapports sont
  des états vides honnêtes tant qu'aucun contrat réel n'existe.

## Limites assumées (pré-création)

- Pas de base de données : les tickets créés vivent en mémoire serveur et
  sont perdus au redémarrage/redéploiement. À brancher sur une vraie DB
  avant les premiers contrats.
- Pas d'inscription publique : les comptes sont créés par l'admin via l'env.
- Pas de réinitialisation par email (aucun fournisseur transactionnel
  branché pour le portail) : l'admin régénère un hash et met à jour l'env.
- Changer le mot de passe admin = nouvelle valeur `PORTAL_ADMIN_PASSWORD` + redéploiement ; compte JSON = nouveau hash + redéploiement.
- Changer `AUTH_SECRET` invalide toutes les sessions en cours.
