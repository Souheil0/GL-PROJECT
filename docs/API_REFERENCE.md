# API Reference - DZ-Stagiaire

Documentation complète des endpoints API disponibles.

**Base URL:** `http://localhost:3000/api`

---

## 🔐 Authentication

### Register Student
**POST** `/auth/register/student`

Crée un nouveau compte étudiant avec profil.

**Body:**
```json
{
  "email": "student@example.com",
  "password": "SecurePass123",
  "firstName": "Ahmed",
  "lastName": "Benali",
  "phone": "0551234567",
  "currentEstablishmentId": "64f1a2b3c4d5e6f7g8h9i0j1",
  "currentDomainId": "64f1a2b3c4d5e6f7g8h9i0j2",
  "currentSpecialtyId": "64f1a2b3c4d5e6f7g8h9i0j3",
  "currentLevel": "L3"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "...",
      "email": "student@example.com",
      "role": "STUDENT",
      "isEmailVerified": false,
      "twoFactorEnabled": false
    },
    "tokens": {
      "accessToken": "eyJhbG..."
    }
  }
}
```

---

### Register Company
**POST** `/auth/register/company`

Crée un nouveau compte entreprise avec profil.

**Body:**
```json
{
  "email": "company@example.com",
  "password": "SecurePass123",
  "companyName": "TechCorp Algeria",
  "sector": "IT & Software",
  "phone": "0551234567",
  "city": "Alger",
  "wilaya": "Alger"
}
```

**Response:** `201 Created`

---

### Login
**POST** `/auth/login`

Authentifie un utilisateur (étudiant, entreprise, ou admin).

**Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "user": { /* ... */ },
    "tokens": {
      "accessToken": "eyJhbG..."
    }
  }
}
```

**Cookie:** `auth-token` (HTTP-only)

---

### Logout
**POST** `/auth/logout`

Déconnecte l'utilisateur en supprimant le cookie.

**Response:** `200 OK`

---

### Get Current User
**GET** `/auth/me`

Récupère les informations de l'utilisateur connecté.

**Response:** `200 OK`

---

## 📊 Data Endpoints

### Get Establishments
**GET** `/data/establishments`

Récupère la liste de tous les établissements (universités et écoles).

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "establishments": [
      {
        "id": "64f...",
        "name": "Université des Sciences et de la Technologie Houari Boumediene (USTHB)",
        "nameAr": "جامعة العلوم والتكنولوجيا هواري بومدين",
        "type": "UNIVERSITY",
        "city": "Bab Ezzouar",
        "wilaya": "Alger"
      }
    ],
    "total": 23
  }
}
```

---

### Get Domains
**GET** `/data/domains`

Récupère la liste de tous les domaines académiques.

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "domains": [
      {
        "id": "64f...",
        "name": "Sciences et Technologies",
        "nameAr": "العلوم والتكنولوجيا",
        "code": "ST"
      }
    ],
    "total": 6
  }
}
```

---

### Get Specialties
**GET** `/data/specialties?domainId=64f...`

Récupère les spécialités, optionnellement filtrées par domaine.

**Query Params:**
- `domainId` (optional): Filter par ID de domaine

**Response:** `200 OK`

---

### Get Competencies
**GET** `/data/competencies?search=react&category=TECHNICAL`

Recherche de compétences.

**Query Params:**
- `search` (optional): Recherche par nom
- `category` (optional): TECHNICAL, SOFT_SKILL, LANGUAGE, TOOL, OTHER

**Response:** `200 OK`

---

## 💼 Offers

### List Offers
**GET** `/offers?page=1&limit=10&keyword=web&type=INTERNSHIP&city=Alger&studentId=...`

Liste les offres publiées avec filtres.

**Query Params:**
- `page` (default: 1): Page number
- `limit` (default: 10): Items per page
- `keyword`: Recherche dans titre et description
- `type`: INTERNSHIP, PFE, FIRST_JOB
- `city`: Ville
- `wilaya`: Wilaya
- `specialtyId`: ID de spécialité
- `isRemote`: true/false
- `studentId`: Pour appliquer le ciblage par établissement

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "64f...",
      "companyId": { /* Populated CompanyProfile */ },
      "title": "Stage en Développement Web",
      "description": "...",
      "type": "INTERNSHIP",
      "duration": "3 mois",
      "location": "Alger",
      "city": "Alger",
      "wilaya": "Alger",
      "isRemote": false,
      "requiredSpecialtyIds": [ /* Populated */ ],
      "requiredCompetencyIds": [ /* Populated */ ],
      "minLevel": "L3",
      "isTargeted": true,
      "targetEstablishmentIds": [ /* Populated */ ],
      "externalTestUrl": "https://...",
      "status": "PUBLISHED",
      "viewCount": 45,
      "applicationCount": 12,
      "createdAt": "2025-11-28T10:00:00Z",
      "updatedAt": "2025-11-28T10:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 50
  }
}
```

**🔑 Business Rule: Establishment Targeting**
Si `studentId` est fourni, la requête filtre automatiquement:
- Offres non ciblées (isTargeted = false)
- Offres ciblées vers l'établissement de l'étudiant

---

### Create Offer
**POST** `/offers`

Crée une nouvelle offre (entreprise uniquement).

**Auth Required:** Company role

**Body:**
```json
{
  "title": "Stage en Développement Web",
  "description": "Nous recherchons un stagiaire passionné...",
  "type": "INTERNSHIP",
  "duration": "3 mois",
  "location": "Alger, Algérie",
  "city": "Alger",
  "wilaya": "Alger",
  "isRemote": false,
  "requiredSpecialtyIds": ["64f...", "64f..."],
  "requiredCompetencyIds": ["64f...", "64f..."],
  "minLevel": "L3",
  "isTargeted": true,
  "targetEstablishmentIds": ["64f..."],
  "externalTestUrl": "https://hackerrank.com/test/...",
  "applicationDeadline": "2025-12-31"
}
```

**Response:** `201 Created`

---

## 📝 Applications

### List Applications
**GET** `/applications?page=1&limit=10&offerId=...`

Liste les candidatures.

**Auth Required:** Yes

**Behavior:**
- **Student role:** Retourne ses propres candidatures
- **Company role:** Retourne les candidatures à ses offres

**Query Params:**
- `page`, `limit`: Pagination
- `offerId` (optional): Filter par offre spécifique

**Response:** `200 OK`

---

### Create Application
**POST** `/applications`

Crée une candidature (étudiant uniquement).

**Auth Required:** Student role

**Body:**
```json
{
  "offerId": "64f1a2b3c4d5e6f7g8h9i0j1",
  "coverLetter": "Je suis très intéressé par cette opportunité..."
}
```

**Validations:**
- ✅ L'offre doit exister et être publiée
- ✅ L'étudiant ne doit pas avoir déjà postulé
- ✅ Le profil étudiant doit exister

**Response:** `201 Created`

**Side Effects:**
- Incrémente `applicationCount` de l'offre
- Crée l'historique initial (status: RECEIVED)

---

### Update Application Status
**PATCH** `/applications/:id/status`

Change le statut d'une candidature (entreprise uniquement).

**Auth Required:** Company role

**Ownership Check:** L'entreprise doit posséder l'offre associée

**Body:**
```json
{
  "status": "INTERVIEW_SCHEDULED",
  "note": "Entretien prévu le 15/12 à 10h"
}
```

**Statuses:**
- `RECEIVED`
- `UNDER_REVIEW`
- `INTERVIEW_SCHEDULED`
- `ACCEPTED`
- `REJECTED`

**Response:** `200 OK`

**🔑 Business Rule: Status History**
Chaque changement est enregistré dans `statusHistory`:
```json
{
  "status": "INTERVIEW_SCHEDULED",
  "changedAt": "2025-11-28T14:30:00Z",
  "changedBy": "company-user-id",
  "note": "Entretien prévu le 15/12 à 10h"
}
```

---

## 👤 Profiles

### Get Student Profile
**GET** `/profile/student`

Récupère le profil de l'étudiant connecté.

**Auth Required:** Student role

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "64f...",
    "userId": "64f...",
    "firstName": "Ahmed",
    "lastName": "Benali",
    "phone": "0551234567",
    "currentEstablishmentId": { /* Populated */ },
    "currentDomainId": { /* Populated */ },
    "currentSpecialtyId": { /* Populated */ },
    "currentLevel": "L3",
    "bio": "...",
    "education": [],
    "experiences": [],
    "competencies": [],
    "portfolioUrl": "https://...",
    "githubUrl": "https://github.com/...",
    "linkedinUrl": "https://linkedin.com/in/...",
    "isPublic": true
  }
}
```

---

### Update Student Profile
**PATCH** `/profile/student`

Met à jour le profil étudiant.

**Auth Required:** Student role

**Body:** (tout est optionnel)
```json
{
  "firstName": "Ahmed",
  "bio": "Passionné par le développement web...",
  "portfolioUrl": "https://myportfolio.com",
  "isPublic": true
}
```

**Response:** `200 OK`

---

### Get Company Profile
**GET** `/profile/company`

Récupère le profil de l'entreprise connectée.

**Auth Required:** Company role

**Response:** `200 OK`

---

### Update Company Profile
**PATCH** `/profile/company`

Met à jour le profil entreprise.

**Auth Required:** Company role

**Body:**
```json
{
  "name": "TechCorp Algeria",
  "description": "Leader en solutions IT...",
  "sector": "IT & Software",
  "size": "LARGE",
  "website": "https://techcorp.dz",
  "partnerEstablishmentIds": ["64f...", "64f..."]
}
```

**Response:** `200 OK`

---

## 📊 Dashboards

### Get Dashboard Data
**GET** `/dashboard`

Récupère les données du dashboard selon le rôle.

**Auth Required:** Yes

**Behavior:**
- **Student:** Stats + candidatures récentes + offres recommandées
- **Company:** Stats + offres actives + candidatures récentes
- **Admin:** Stats globales

**Response:** `200 OK`

---

## 🔒 Authentication Headers

Pour les routes protégées, le token JWT est automatiquement envoyé via cookie HTTP-only.

Si vous testez avec Postman/Insomnia:
1. Faites d'abord un POST `/auth/login`
2. Le cookie `auth-token` sera automatiquement stocké
3. Les requêtes suivantes l'incluront automatiqument

Alternativement (pour tests):
```
Authorization: Bearer <token>
```

---

## ⚠️ Error Responses

### Validation Error (400)
```json
{
  "success": false,
  "error": {
    "message": "Validation failed",
    "code": "VALIDATION_ERROR",
    "details": {
      "email": ["Invalid email address"],
      "password": ["Password must be at least 8 characters"]
    }
  }
}
```

### Unauthorized (401)
```json
{
  "success": false,
  "error": {
    "message": "Unauthorized",
    "code": "UNAUTHORIZED"
  }
}
```

### Forbidden (403)
```json
{
  "success": false,
  "error": {
    "message": "You do not have permission to access this resource",
    "code": "FORBIDDEN"
  }
}
```

### Not Found (404)
```json
{
  "success": false,
  "error": {
    "message": "Resource not found",
    "code": "NOT_FOUND"
  }
}
```

### Server Error (500)
```json
{
  "success": false,
  "error": {
    "message": "Internal server error",
    "code": "INTERNAL_ERROR"
  }
}
```

---

## 📝 Notes importantes

### Pagination
Toutes les routes de liste supportent la pagination:
- `page`: Numéro de page (commence à 1)
- `limit`: Nombre d'éléments par page (max 100)

### Population de Relations
Les IDs de relations (companyId, studentId, etc.) sont automatiquement "populated" (remplacés par les objets complets) dans les réponses.

### Timestamps
Tous les modèles incluent `createdAt` et `updatedAt` automatiquement.

### IDs
Tous les IDs sont des MongoDB ObjectIds convertis en strings.

---

**Pour plus d'informations, consultez le code source dans `src/app/api/`**
