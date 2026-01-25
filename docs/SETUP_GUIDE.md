# Guide d'Installation et de Configuration - DZ-Stagiaire

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé:

- **Node.js** version 18 ou supérieure ([télécharger](https://nodejs.org/))
- **MongoDB** (local ou compte MongoDB Atlas)
  - Option 1: Installation locale ([guide](https://www.mongodb.com/docs/manual/installation/))
  - Option 2: Compte gratuit sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** ([télécharger](https://git-scm.com/))
- Un éditeur de code (VS Code recommandé)

## 🚀 Installation Étape par Étape

### 1. Cloner le Repository (si applicable)

```bash
cd j:/GL-PROJECT/dz-stagiaire
```

### 2. Installer les Dépendances

```bash
npm install
```

Cette commande installera toutes les dépendances listées dans `package.json`, notamment:
- Next.js 16
- React 19
- Mongoose (ODM MongoDB)
- bcryptjs (hashing de mots de passe)
- jsonwebtoken (authentification JWT)
- Zod (validation)
- TypeScript
- Tailwind CSS 4

### 3. Configurer les Variables d'Environnement

Créez un fichier `.env.local` à la racine du projet:

```bash
# Windows PowerShell
New-Item .env.local

# Ou créez-le manuellement
```

Ajoutez le contenu suivant dans `.env.local`:

```env
# ============================================================================
# DATABASE CONFIGURATION
# ============================================================================

# MongoDB Connection String
# - Local: mongodb://localhost:27017/dz-stagiaire
# - Atlas: mongodb+srv://username:password@cluster.mongodb.net/dz-stagiaire
DATABASE_URL=mongodb://localhost:27017/dz-stagiaire

# ============================================================================
# AUTHENTICATION & SECURITY
# ============================================================================

# JWT Secret Key (CHANGE THIS IN PRODUCTION!)
# Generate with: openssl rand -base64 32
JWT_SECRET=your-super-secret-jwt-key-change-me-in-production

# JWT Expiration Time
JWT_EXPIRES_IN=7d

# ============================================================================
# APPLICATION
# ============================================================================

# App URL (pour les redirections, emails, etc.)
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Node Environment
NODE_ENV=development
```

**IMPORTANT:** 
- Pour la production, générez un `JWT_SECRET` fort avec: `openssl rand -base64 32`
- Ne commitez JAMAIS le fichier `.env.local` (il est déjà dans `.gitignore`)

### 4. Démarrer MongoDB (si installation locale)

#### Windows:
```powershell
# Si MongoDB est installé comme service
net start MongoDB

# Sinon, lancez mongod manuellement
mongod --dbpath "C:\data\db"
```

#### Linux/Mac:
```bash
# Si MongoDB est un service
sudo systemctl start mongod

# Sinon
mongod --dbpath /data/db
```

#### MongoDB Atlas (Cloud):
Si vous utilisez MongoDB Atlas, assurez-vous que:
1. Votre cluster est créé
2. Vous avez copié la connection string dans `DATABASE_URL`
3. Vous avez whitelist votre IP dans les Network Access settings

### 5. Peupler la Base de Données (Seed Data)

Le projet inclut un script de seeding complet pour peupler la base avec:
- 20+ établissements algériens (USTHB, ESI, ENP, etc.)
- 6 domaines académiques
- 25+ spécialités
- 60+ compétences techniques

**Exécution:**

```bash
npm run seed
```

Vous devriez voir:
```
🌱 Starting database seeding...
📡 Connecting to MongoDB: mongodb://localhost:27017/dz-stagiaire
✅ Connected to MongoDB

🗑️  Clearing existing data...
✅ Existing data cleared

🏫 Seeding Establishments...
✅ Inserted 23 establishments

📚 Seeding Domains and Specialties...
✅ Inserted 6 domains
✅ Inserted 25 specialties

💡 Seeding Competencies...
✅ Inserted 64 competencies

═══════════════════════════════════════
🎉 Database seeding completed successfully!
═══════════════════════════════════════
```

### 6. Lancer le Serveur de Développement

```bash
npm run dev
```

L'application sera accessible sur: [http://localhost:3000](http://localhost:3000)

Vous devriez voir dans la console:
```
▲ Next.js 16.0.5
- Local:        http://localhost:3000
- Environments: .env.local

✓ Ready in 2.5s
```

## 🧪 Vérification de l'Installation

### 1. Tester les API Routes

Utilisez Postman, curl, ou votre navigateur pour tester:

#### Health Check (Optionnel - à créer)
```bash
curl http://localhost:3000/api/health
```

#### Liste des Établissements
```bash
curl http://localhost:3000/api/data/establishments
```

Réponse attendue:
```json
{
  "success": true,
  "data": {
    "establishments": [...],
    "total": 23
  }
}
```

#### Liste des Domaines
```bash
curl http://localhost:3000/api/data/domains
```

### 2. Tester l'Inscription

#### Inscription Étudiant
```bash
curl -X POST http://localhost:3000/api/auth/register/student \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "password": "Test1234",
    "firstName": "Ahmed",
    "lastName": "Benali",
    "phone": "0551234567",
    "currentEstablishmentId": "64f...",  # ID d'un établissement (récupéré via /api/data/establishments)
    "currentDomainId": "64f...",          # ID d'un domaine
    "currentSpecialtyId": "64f...",       # ID d'une spécialité
    "currentLevel": "L3"
  }'
```

#### Inscription Entreprise
```bash
curl -X POST http://localhost:3000/api/auth/register/company \
  -H "Content-Type: application/json" \
  -d '{
    "email": "company@test.com",
    "password": "Test1234",
    "companyName": "TechCorp Algeria",
    "sector": "IT",
    "phone": "0551234567",
    "city": "Alger",
    "wilaya": "Alger"
  }'
```

### 3. Tester la Connexion

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "password": "Test1234"
  }'
```

Réponse attendue:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "...",
      "email": "student@test.com",
      "role": "STUDENT",
      ...
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1..."
    }
  }
}
```

## 📁 Structure du Projet

```
dz-stagiaire/
├── src/
│   ├── app/
│   │   ├── api/             # API Routes (Backend)
│   │   │   ├── auth/        # Authentification
│   │   │   ├── applications/# Candidatures
│   │   │   ├── data/        # Données normalisées
│   │   │   ├── offers/      # Offres
│   │   │   ├── profile/     # Profils
│   │   │   └── dashboard/   # Dashboards
│   │   ├── dashboard/       # Pages protégées
│   │   ├── login/           # Page de connexion
│   │   ├── register/        # Pages d'inscription
│   │   └── offers/          # Pages offres publiques
│   ├── components/          # Composants React réutilisables
│   ├── lib/                 # Utilitaires et helpers
│   │   ├── auth.ts          # Fonctions JWT et bcrypt
│   │   ├── db.ts            # Connexion MongoDB
│   │   ├── validation.ts    # Schémas Zod
│   │   └── api-response.ts  # Helpers de réponse API
│   ├── middleware/          # Middleware d'auth
│   ├── models/              # Modèles Mongoose
│   ├── contexts/            # React Context
│   └── types/               # Types TypeScript
├── scripts/
│   └── seed-data.ts         # Script de seeding
├── docs/
│   ├── ADR.md               # Architecture Decision Record
│   ├── PIVOT.md             # Changements de cap
│   ├── IMPLEMENTATION_PLAN.md
│   ├── FINAL_REPORT.md
│   └── SETUP_GUIDE.md       # Ce fichier
└── public/                  # Assets statiques
```

## 🛠️ Scripts Disponibles

```bash
# Développement
npm run dev              # Lance le serveur de développement

# Production
npm run build            # Build l'application pour production
npm start                # Lance l'application en mode production

# Base de données
npm run seed             # Peuple la base avec les données initiales
npm run db:seed          # Alias pour seed

# Code Quality
npm run lint             # Vérifie le code avec ESLint
```

## 🐛 Résolution de Problèmes

### Erreur: Cannot connect to MongoDB

**Solution:**
1. Vérifiez que MongoDB est démarré
2. Vérifiez votre `DATABASE_URL` dans `.env.local`
3. Si vous utilisez MongoDB Atlas, vérifiez votre whitelist IP

### Erreur: JWT_SECRET not found

**Solution:**
Assurez-vous d'avoir créé le fichier `.env.local` avec `JWT_SECRET` défini.

### Erreur: Port 3000 already in use

**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

Ou changez le port:
```bash
PORT=3001 npm run dev
```

### Erreur de dépendances manquantes

**Solution:**
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

## 📚 Ressources Utiles

- [Documentation Next.js](https://nextjs.org/docs)
- [Documentation Mongoose](https://mongoosejs.com/docs/)
- [Documentation Zod](https://zod.dev/)
- [Documentation TypeScript](https://www.typescriptlang.org/docs/)
- [MongoDB Atlas Guide](https://www.mongodb.com/docs/atlas/)

## 🎓 Pour la Soutenance

### Données de Test

Après le seeding, vous pouvez créer des utilisateurs de test:

**Étudiant 1 (USTHB):**
- Email: `ahmed.usthb@test.com`
- Password: `Test1234`
- Établissement: USTHB
- Spécialité: Génie Logiciel

**Étudiant 2 (ESI):**
- Email: `fatima.esi@test.com`
- Password: `Test1234`
- Établissement: ESI
- Spécialité: Intelligence Artificielle

**Entreprise:**
- Email: `recruteur@techcorp.dz`
- Password: `Test1234`
- Nom: TechCorp Algeria
- Secteur: IT

### Scénarios de Démonstration

Consultez `docs/FINAL_REPORT.md` pour les scénarios de test complets.

## ✅ Checklist d'Installation

- [ ] Node.js installé (version 18+)
- [ ] MongoDB installé/configuré
- [ ] Dépendances npm installées
- [ ] Fichier `.env.local` créé
- [ ] Script de seed exécuté avec succès
- [ ] Serveur de développement lancé
- [ ] APIs testées (au moins /api/data/establishments)
- [ ] Un compte étudiant créé
- [ ] Un compte entreprise créé
- [ ] Connexion testée

---

**Prêt pour le développement! 🚀**

Pour toute question, consultez la documentation complète dans le dossier `docs/`.
