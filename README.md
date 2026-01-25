# DZ-Stagiaire - Portail des Stages et PFE en Algérie

Une plateforme moderne et modulaire construite avec **Next.js 16**, **TypeScript**, et **Tailwind CSS** pour connecter les étudiants algériens avec les opportunités de stages, PFE, et premiers emplois.

## 📋 Table des Matières

- [Vue d'ensemble](#vue-densemble)
- [Architecture](#architecture)
- [Installation](#installation)
- [Structure du Projet](#structure-du-projet)
- [Fonctionnalités](#fonctionnalités)
- [API Routes](#api-routes)
- [Authentication & Authorization](#authentication--authorization)
- [Base de Données](#base-de-données)
- [Développement](#développement)
- [Déploiement](#déploiement)

## 🎯 Vue d'ensemble

DZ-Stagiaire est une plateforme spécialisée qui centralise les offres de stages, PFE et premiers emplois en Algérie. Elle permet aux étudiants de trouver des opportunités pertinentes et aux entreprises de recruter facilement les jeunes talents.

### MVP Features (Minimum Viable Product)

✅ **Profils Doubles**: Inscription/connexion distinctes pour Étudiants et Entreprises  
✅ **Profil Étudiant**: CV en ligne structuré (formation, compétences, expériences)  
✅ **Gestion des Offres**: Création, publication, modification et archivage d'offres  
✅ **Recherche d'Offres**: Liste et recherche par mot-clé  
✅ **Système de Candidature**: Postulation en un clic avec suivi de statut  
✅ **Tableau de Bord**: Visualisation des candidatures et statistiques

### Contraintes Métier Implémentées

🔄 **Processus de Candidature Structuré**: Cycle de vie avec statuts (Reçue → En cours → Entretien → Acceptée/Refusée)  
🎯 **Ciblage par Établissement**: Offres ciblées vers des universités/écoles spécifiques  
📊 **Données Normalisées**: Domaines et spécialités basés sur des données officielles

## 🏗️ Architecture

### Principes de Conception

- **Modularité**: Code organisé par fonctionnalité (feature-based modules)
- **Séparation des Préoccupations**: UI, logique métier, et données séparées
- **Type Safety**: TypeScript strict pour éviter les erreurs
- **Scalabilité**: Architecture prête pour la croissance
- **Sécurité**: Auth/authz intégrés dès le départ

### Stack Technique

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Database**: MongoDB avec Mongoose (ORM)
- **Authentication**: JWT avec cookies HTTP-only
- **Validation**: Zod schemas
- **State Management**: React Context API

## 🚀 Installation

### Prérequis

- Node.js 18+ et npm
- MongoDB (local ou Atlas)
- Git

### Étapes d'Installation

```bash
# 1. Cloner le projet
cd dz-stagiaire

# 2. Installer les dépendances
npm install

# 3. Installer les dépendances supplémentaires
npm install mongoose jsonwebtoken zod bcryptjs
npm install -D @types/jsonwebtoken @types/bcryptjs

# 4. Configurer les variables d'environnement
# Copier .env.example vers .env.local et remplir les valeurs
cp .env.example .env.local

# 5. Démarrer MongoDB (si local)
# mongod --dbpath /path/to/data

# 6. Lancer le serveur de développement
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📁 Structure du Projet

```
dz-stagiaire/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── api/                  # API Routes (Backend)
│   │   │   ├── auth/             # Authentication endpoints
│   │   │   │   ├── login/
│   │   │   │   ├── logout/
│   │   │   │   ├── register/
│   │   │   │   │   ├── student/
│   │   │   │   │   └── company/
│   │   │   │   └── me/
│   │   │   ├── offers/           # Offers CRUD
│   │   │   ├── applications/     # Applications management
│   │   │   ├── dashboard/        # Dashboard data
│   │   │   └── profile/          # Profile management
│   │   ├── dashboard/            # Protected dashboard pages
│   │   │   ├── student/
│   │   │   └── company/
│   │   ├── layout.tsx            # Root layout with AuthProvider
│   │   └── page.tsx              # Home page
│   │
│   ├── components/               # Reusable UI components
│   │   ├── ui/                   # Generic UI components
│   │   ├── forms/                # Form components
│   │   └── layout/               # Layout components
│   │
│   ├── modules/                  # Feature-based modules
│   │   ├── auth/                 # Auth module (UI + logic)
│   │   ├── offers/               # Offers module
│   │   ├── applications/         # Applications module
│   │   └── profile/              # Profile module
│   │
│   ├── lib/                      # Shared utilities & helpers
│   │   ├── db.ts                 # Database connection
│   │   ├── auth.ts               # JWT & password utilities
│   │   ├── validation.ts         # Zod schemas
│   │   └── api-response.ts       # API response helpers
│   │
│   ├── contexts/                 # React Context providers
│   │   └── AuthContext.tsx       # Global auth state
│   │
│   ├── middleware/               # Auth & protection middleware
│   │   ├── withAuth.tsx          # Page protection HOC
│   │   └── withApiAuth.ts        # API route protection
│   │
│   ├── types/                    # TypeScript type definitions
│   │   └── index.ts              # All interfaces & types
│   │
│   └── hooks/                    # Custom React hooks
│       └── useAuth.ts            # Auth hook (from context)
│
├── public/                       # Static assets
├── .env.example                  # Environment variables template
├── .env.local                    # Local environment (gitignored)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

### Explication des Dossiers

#### `/src/app/api` - Backend API Routes
Tous les endpoints backend sont ici. Next.js les expose automatiquement.

#### `/src/lib` - Bibliothèques Partagées
Fonctions utilitaires réutilisables (DB, auth, validation, etc.)

#### `/src/middleware` - Protection & Autorisation
- `withAuth.tsx`: Protège les pages (client-side)
- `withApiAuth.ts`: Protège les API routes (server-side)

#### `/src/contexts` - État Global
React Context pour l'authentification partagée dans toute l'app

#### `/src/types` - Définitions TypeScript
Tous les types, interfaces, et enums centralisés

#### `/src/modules` - Modules Fonctionnels
Chaque feature a son propre dossier avec UI, hooks, et services

## ✨ Fonctionnalités

### 1. Authentification & Autorisation

#### Inscription
- **Étudiants**: `/api/auth/register/student`
- **Entreprises**: `/api/auth/register/company`

#### Connexion
- **Endpoint**: `/api/auth/login`
- **Méthode**: JWT stocké dans cookie HTTP-only

#### Protection des Pages
```typescript
// Protéger une page étudiant
import { withStudentAuth } from '@/middleware/withAuth';

function StudentPage() {
  return <div>Protected Content</div>;
}

export default withStudentAuth(StudentPage);
```

#### Protection des API Routes
```typescript
// Protéger un endpoint pour les entreprises
import { withCompanyRole } from '@/middleware/withApiAuth';

export const POST = withCompanyRole(async (request, { user }) => {
  // user.userId, user.role sont garantis
  return successResponse({ data: 'Protected data' });
});
```

### 2. Gestion des Offres

#### Créer une Offre (Entreprise uniquement)
```typescript
POST /api/offers
{
  "title": "Stage en Développement Web",
  "description": "...",
  "type": "INTERNSHIP",
  "duration": "3 mois",
  "location": "Alger",
  "city": "Alger",
  "wilaya": "Alger",
  "isRemote": false,
  "requiredSpecialtyIds": ["spec-id-1"],
  "requiredCompetencyIds": ["comp-id-1"],
  "isTargeted": true,
  "targetEstablishmentIds": ["est-id-1"]
}
```

#### Lister les Offres (Public)
```typescript
GET /api/offers?page=1&limit=10&keyword=web&type=INTERNSHIP&city=Alger
```

### 3. Système de Candidature

#### Postuler à une Offre (Étudiant uniquement)
```typescript
POST /api/applications
{
  "offerId": "offer-id",
  "coverLetter": "Je suis très intéressé..."
}
```

#### Changer le Statut (Entreprise uniquement)
```typescript
PATCH /api/applications/:id/status
{
  "status": "INTERVIEW_SCHEDULED",
  "note": "Entretien prévu le 15/12"
}
```

**Statuts disponibles**:
- `RECEIVED` - Candidature reçue
- `UNDER_REVIEW` - En cours d'étude
- `INTERVIEW_SCHEDULED` - Entretien planifié
- `ACCEPTED` - Acceptée
- `REJECTED` - Refusée

### 4. Tableau de Bord

#### Dashboard Étudiant
```typescript
GET /api/dashboard
// Retourne: stats, candidatures récentes, offres recommandées
```

#### Dashboard Entreprise
```typescript
GET /api/dashboard
// Retourne: stats, offres actives, candidatures reçues
```

## 🔐 Authentication & Authorization

### Architecture de Sécurité

1. **JWT Tokens**: Stockés dans cookies HTTP-only (protection XSS)
2. **Password Hashing**: bcrypt avec salt (à implémenter)
3. **Role-Based Access Control (RBAC)**: 3 rôles (STUDENT, COMPANY, ADMIN)
4. **Resource Ownership**: Vérification que l'utilisateur possède la ressource

### Middleware de Protection

#### Pages (Client-Side)
```typescript
// Protéger n'importe quelle page
export default withAuth(MyPage, {
  requiredRole: UserRole.STUDENT,
  redirectTo: '/login'
});

// Raccourcis
export default withStudentAuth(StudentPage);
export default withCompanyAuth(CompanyPage);
```

#### API Routes (Server-Side)
```typescript
// Authentification simple
export const GET = withApiAuth(async (request, { user }) => {
  // user est garanti d'exister
});

// Avec vérification de rôle
export const POST = withCompanyRole(async (request, { user }) => {
  // user.role === UserRole.COMPANY garanti
});

// Vérification de propriété
export const DELETE = withApiAuth(async (request, { user, params }) => {
  const offer = await getOffer(params.id);
  
  if (!verifyOfferOwnership(user, offer)) {
    return forbiddenResponse();
  }
  
  // Suppression autorisée
});
```

### Helpers de Vérification

```typescript
// Vérifier la propriété d'une ressource
verifyOwnership(user, resourceOwnerId);

// Vérifier qu'une entreprise possède une offre
verifyOfferOwnership(user, offer);

// Vérifier qu'un étudiant possède un profil/candidature
verifyStudentOwnership(user, resource);
```

## 🗄️ Base de Données

### Modèles Principaux

#### User
```typescript
{
  id: string;
  email: string;
  password: string; // hashed
  role: 'STUDENT' | 'COMPANY' | 'ADMIN';
  isEmailVerified: boolean;
  twoFactorEnabled: boolean;
}
```

#### StudentProfile
```typescript
{
  userId: string;
  firstName: string;
  lastName: string;
  phone: string;
  currentEstablishmentId: string;
  currentSpecialtyId: string;
  education: IEducation[];
  experiences: IExperience[];
  competencies: IStudentCompetency[];
  isPublic: boolean;
}
```

#### CompanyProfile
```typescript
{
  userId: string;
  name: string;
  description: string;
  sector: string;
  logoUrl?: string;
  partnerEstablishmentIds: string[];
  isVerified: boolean;
}
```

#### Offer
```typescript
{
  companyId: string;
  title: string;
  description: string;
  type: 'INTERNSHIP' | 'PFE' | 'FIRST_JOB';
  requiredSpecialtyIds: string[];
  isTargeted: boolean;
  targetEstablishmentIds: string[];
  status: 'DRAFT' | 'PUBLISHED' | 'CLOSED' | 'ARCHIVED';
}
```

#### Application
```typescript
{
  offerId: string;
  studentId: string;
  coverLetter?: string;
  status: ApplicationStatus;
  statusHistory: IStatusChange[];
}
```

### Schémas Mongoose (À Implémenter)

Les modèles Mongoose doivent être créés dans `/src/lib/models/`:

```typescript
// Exemple: /src/lib/models/User.ts
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['STUDENT', 'COMPANY', 'ADMIN'], required: true },
  isEmailVerified: { type: Boolean, default: false },
  twoFactorEnabled: { type: Boolean, default: false },
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model('User', UserSchema);
```

## 🛠️ Développement

### Scripts Disponibles

```bash
# Développement
npm run dev

# Build production
npm run build

# Démarrer en production
npm start

# Linting
npm run lint
```

### Ajouter une Nouvelle Feature

1. **Créer le module** dans `/src/modules/my-feature/`
2. **Définir les types** dans `/src/types/index.ts`
3. **Créer les API routes** dans `/src/app/api/my-feature/`
4. **Ajouter la validation** dans `/src/lib/validation.ts`
5. **Créer les pages** dans `/src/app/my-feature/`
6. **Protéger avec middleware** si nécessaire

### Exemple: Ajouter un Endpoint

```typescript
// /src/app/api/my-endpoint/route.ts
import { withApiAuth } from '@/middleware/withApiAuth';
import { successResponse, errorResponse } from '@/lib/api-response';
import { connectDB } from '@/lib/db';

export const GET = withApiAuth(async (request, { user }) => {
  try {
    await connectDB();
    
    // Votre logique ici
    const data = { message: 'Hello from protected endpoint!' };
    
    return successResponse(data);
  } catch (error) {
    return errorResponse('Something went wrong', 500);
  }
});
```

### Validation avec Zod

```typescript
// Définir le schema
const mySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
});

// Valider dans l'API route
const validation = validateData(mySchema, body);
if (!validation.success) {
  return validationErrorResponse(validation.errors);
}

const { name, email } = validation.data; // Type-safe!
```

## 📝 Tâches à Compléter

### Priorité Haute

- [ ] Implémenter les modèles Mongoose
- [ ] Installer et configurer bcryptjs pour le hashing
- [ ] Créer les pages de login/register
- [ ] Implémenter la logique réelle de DB dans les API routes
- [ ] Créer le dashboard entreprise
- [ ] Implémenter la page de liste des offres
- [ ] Créer le formulaire de création d'offre

### Priorité Moyenne

- [ ] Système de recherche avancée (filtres multiples)
- [ ] Upload de logo entreprise
- [ ] Upload de CV étudiant (PDF)
- [ ] Système de notifications
- [ ] Emails de confirmation
- [ ] Matching algorithm (offres recommandées)

### Priorité Basse

- [ ] 2FA implementation
- [ ] Admin dashboard
- [ ] Analytics & statistics
- [ ] Export de données
- [ ] API rate limiting
- [ ] Tests unitaires et d'intégration

## 🚢 Déploiement

### Vercel (Recommandé)

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel

# Production
vercel --prod
```

### Variables d'Environnement

Configurer sur Vercel:
- `DATABASE_URL`: MongoDB connection string
- `JWT_SECRET`: Secret key pour JWT
- `NEXT_PUBLIC_APP_URL`: URL de l'application

### MongoDB Atlas

1. Créer un cluster sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Obtenir la connection string
3. Ajouter à `DATABASE_URL` dans `.env.local` et Vercel

## 📚 Ressources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [Zod Documentation](https://zod.dev/)

## 👥 Contribution

Ce projet est conçu pour être facilement extensible. Suivez les principes:

1. **Code modulaire**: Une fonctionnalité = un module
2. **Type safety**: Toujours typer avec TypeScript
3. **Validation**: Valider toutes les entrées utilisateur
4. **Sécurité**: Protéger les routes sensibles
5. **Documentation**: Commenter le code complexe

## 📄 License

MIT License - Libre d'utilisation pour vos projets académiques et commerciaux.

---

**Développé avec ❤️ pour les étudiants algériens**
