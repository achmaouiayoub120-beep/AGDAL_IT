# Espace Client — authentification réelle

Connexion email + mot de passe, sans base de données. Les comptes vivent
uniquement dans les variables d'environnement serveur de Vercel ; aucun mot
de passe en clair n'existe dans le code, le repo ou le chat.

## Variables à ajouter dans Vercel

Project `agdal-it` → Settings → Environment Variables (Production + Preview) :

| Variable | Valeur |
| --- | --- |
| `AUTH_SECRET` | Chaîne aléatoire de 32 caractères minimum (ex. générée par un gestionnaire de mots de passe). Signe les sessions JWT HS256. |
| `PORTAL_USERS_JSON` | Tableau JSON des comptes, voir ci-dessous. |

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

Sans ces deux variables, la page de connexion affiche honnêtement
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
- Changer un mot de passe = nouveau hash dans `PORTAL_USERS_JSON` + redéploiement.
- Changer `AUTH_SECRET` invalide toutes les sessions en cours.
