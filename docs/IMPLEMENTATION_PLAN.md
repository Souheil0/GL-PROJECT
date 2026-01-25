# Plan d'Implémentation Complet - DZ-Stagiaire

## 📋 État Actuel du Projet

### ✅ Déjà Implémenté
1. **Architecture de Base**
   - Structure Next.js 16 avec App Router
   - TypeScript strict configuré
   - Tailwind CSS 4
   - Mongoose models complets (User, StudentProfile, CompanyProfile, Offer, Application, etc.)
   - Types TypeScript exhaustifs

2. **API Routes de Base**
   - `/api/auth/login` - Connexion
   - `/api/auth/logout` - Déconnexion
   - `/api/auth/me` - Récupération user actuel
   - `/api/auth/register/student` - Inscription étudiant
   - `/api/auth/register/company` - Inscription entreprise
   - `/api/dashboard` - Dashboard général
   - `/api/dashboard/admin` - Dashboard admin
   - `/api/offers` - Gestion des offres (partiel)

3. **Pages Frontend**
   - `/login` - Page de connexion
   - `/register` - Sélection du type d'inscription
   - `/register/student` - Formulaire inscription étudiant
   - `/register/company` - Formulaire inscription entreprise
   - `/dashboard/student` - Dashboard étudiant
   - `/dashboard/company` - Dashboard entreprise
   - `/dashboard/admin` - Dashboard admin

4. **Infrastructure**
   - Middleware d'authentification (`withAuth`, `withApiAuth`)
   - AuthContext pour gestion état global
   - Utilitaires de validation Zod
   - Helpers API response
   - Connexion MongoDB

### ❌ À Implémenter

#### Phase 1: Finalisation du Core MVP (Priorité Haute)

1. **Complétion des API Routes**
   - [ ] `/api/offers` - GET avec filtres avancés
   - [ ] `/api/offers` - POST pour créer une offre
   - [ ] `/api/offers/[id]` - GET, PATCH, DELETE
   - [ ] `/api/applications` - POST (postuler)
   - [ ] `/api/applications` - GET (liste des candidatures)
   - [ ] `/api/applications/[id]/status` - PATCH (changer statut)
   - [ ] `/api/profile/student` - GET, PATCH
   - [ ] `/api/profile/company` - GET, PATCH
   - [ ] `/api/data/establishments` - GET liste établissements
   - [ ] `/api/data/domains` - GET liste domaines
   - [ ] `/api/data/specialties` - GET liste spécialités
   - [ ] `/api/data/competencies` - GET liste compétences

2. **Pages Frontend Manquantes**
   - [ ] Page d'accueil (`/`) - Landing page avec recherche
   - [ ] `/offers` - Liste complète des offres avec filtres
   - [ ] `/offers/[id]` - Détail d'une offre
   - [ ] `/dashboard/student/applications` - Mes candidatures
   - [ ] `/dashboard/student/profile` - Mon profil/CV
   - [ ] `/dashboard/company/offers` - Mes offres
   - [ ] `/dashboard/company/offers/new` - Créer une offre
   - [ ] `/dashboard/company/offers/[id]` - Détail offre avec candidats
   - [ ] `/dashboard/company/profile` - Profil entreprise

3. **Logique Métier Critique**
   - [ ] Hashing des mots de passe avec bcrypt (actuellement en clair!)
   - [ ] Validation JWT dans les API routes
   - [ ] Vérification de propriété des ressources (Resource Ownership)
   - [ ] Implémentation du ciblage par établissement
   - [ ] Logique de visibilité des offres
   - [ ] Cycle de vie des statuts de candidature

#### Phase 2: Intégration des Données Externes (Priorité Haute)

4. **Import des Données Normalisées**
   - [ ] Script d'import Excel pour domaines/spécialités
   - [ ] Seed data pour établissements algériens
   - [ ] Seed data pour compétences techniques courantes
   - [ ] Script de seeding global

#### Phase 3: Features Avancées (Priorité Moyenne)

5. **Système de Recherche**
   - [ ] Recherche par mot-clé avec indexation
   - [ ] Filtres multiples (type, ville, spécialité, etc.)
   - [ ] Tri (date, pertinence, deadline)
   - [ ] Pagination efficace

6. **Matching Algorithm**
   - [ ] Calcul de score de pertinence
   - [ ] Recommandations sur dashboard étudiant
   - [ ] Mise en avant offres correspondant au profil

7. **Système de Notifications**
   - [ ] Structure de données pour notifications
   - [ ] API endpoints pour notifications
   - [ ] Affichage dans l'UI
   - [ ] Notifications pour changements de statut

#### Phase 4: UX et Polish (Priorité Moyenne)

8. **Interface Utilisateur**
   - [ ] Design moderne et responsive
   - [ ] Composants réutilisables (Card, Button, Form, etc.)
   - [ ] Feedback utilisateur (loading, errors, success)
   - [ ] Animations et transitions
   - [ ] Dark mode (bonus)

9. **Expérience Utilisateur**
   - [ ] Formulaires avec validation en temps réel
   - [ ] Autocomplétion pour compétences
   - [ ] Prévisualisation CV étudiant
   - [ ] Upload de logo entreprise
   - [ ] Upload de CV PDF (attachement)

#### Phase 5: Sécurité et Qualité (Priorité Moyenne)

10. **Sécurité Renforcée**
    - [ ] Rate limiting sur API routes
    - [ ] CSRF protection
    - [ ] XSS prevention
    - [ ] SQL injection prevention (via Mongoose)
    - [ ] Input sanitization

11. **Tests et Validation**
    - [ ] Tests unitaires (Jest)
    - [ ] Tests d'intégration API
    - [ ] Tests E2E (Playwright)
    - [ ] Validation des flows critiques

#### Phase 6: Livrables Académiques (Priorité Haute)

12. **Documentation**
    - [x] README.md complet ✅
    - [x] Journal ADR (Architecture Decision Record) ✅
    - [x] Document PIVOT ✅
    - [ ] Guide d'utilisation
    - [ ] Documentation API (Swagger/OpenAPI)
    - [ ] Rapports de Sprint

13. **Préparation Soutenance**
    - [ ] Scénarios de démonstration
    - [ ] Scripts de debugging en live
    - [ ] Dataset de test réaliste
    - [ ] Slides de présentation

---

## 🎯 Plan d'Exécution - Session Actuelle

### Objectif: Livrer un MVP Fonctionnel et Complet

#### Étape 1: Sécuriser l'Authentication (30 min)
- Implémenter bcrypt pour hashing
- Mettre à jour les routes register/login
- Tester le flow complet

#### Étape 2: Finaliser les API Routes Core (1h)
- Offres (CRUD complet)
- Applications (Create, List, Update Status)
- Profiles (Get, Update)
- Data endpoints (establishments, domains, etc.)

#### Étape 3: Créer les Pages Frontend Critiques (1.5h)
- Landing page avec recherche
- Liste des offres
- Dashboard étudiant fonctionnel
- Dashboard entreprise fonctionnel
- Formulaire création d'offre

#### Étape 4: Seed Data et Import (30 min)
- Script pour importer établissements
- Script pour importer domaines/spécialités
- Données de test réalistes

#### Étape 5: Implémentation Business Rules (1h)
- Ciblage par établissement
- Visibilité des offres
- Workflow des statuts
- Vérifications de propriété

#### Étape 6: Matching Simple (30 min)
- Algorithme basé sur spécialité
- Affichage offres recommandées

#### Étape 7: Polish et Tests (1h)
- Design amélioré
- Tests manuels de tous les flows
- Corrections de bugs
- Documentation finale

---

## 🚀 Ordre d'Implémentation pour Aujourd'hui

1. **[CRITIQUE] Password Hashing** - Sécurité de base
2. **[CRITIQUE] API Offers CRUD** - Fonctionnalité centrale
3. **[CRITIQUE] API Applications** - Workflow principal
4. **[CRITIQUE] Seed Data Scripts** - Données normalisées
5. **[MVP] Landing Page** - Point d'entrée utilisateur
6. **[MVP] Liste Offres + Recherche** - Feature principale étudiants
7. **[MVP] Dashboard Entreprise Complet** - Gestion offres/candidats
8. **[MVP] Dashboard Étudiant Complet** - Suivi candidatures
9. **[MVP] Formulaire Création Offre** - Feature principale entreprises
10. **[BUSINESS] Ciblage Établissements** - Contrainte métier obligatoire
11. **[BUSINESS] Workflow Statuts** - Contrainte métier obligatoire
12. **[BONUS] Matching Algorithm** - Feature différenciante
13. **[POLISH] UI/UX Improvements** - Expérience utilisateur
14. **[DOCS] Documentation Finale** - Livrables académiques

---

## ✅ Critères de Validation MVP

### Fonctionnel
- [ ] Un étudiant peut s'inscrire et créer son profil CV
- [ ] Une entreprise peut s'inscrire et créer son profil
- [ ] Une entreprise peut créer et publier une offre
- [ ] Un étudiant peut voir la liste des offres
- [ ] Un étudiant peut rechercher par mot-clé
- [ ] Un étudiant peut postuler à une offre en un clic
- [ ] Une entreprise peut voir les candidatures à ses offres
- [ ] Une entreprise peut changer le statut d'une candidature
- [ ] Un étudiant peut voir le statut de ses candidatures
- [ ] Les offres ciblées ne sont visibles que par les bons étudiants

### Technique
- [ ] Mots de passe hashés avec bcrypt
- [ ] JWT sécurisés (HTTP-only cookies)
- [ ] RBAC fonctionnel (Student, Company, Admin)
- [ ] Protection des routes API
- [ ] Protection des pages frontend
- [ ] Validation des inputs (Zod)
- [ ] Gestion d'erreurs robuste

### Business Rules
- [ ] Statuts de candidature : RECEIVED → UNDER_REVIEW → INTERVIEW → ACCEPTED/REJECTED
- [ ] Établissements normalisés (liste fixe)
- [ ] Domaines/Spécialités normalisés (import Excel)
- [ ] Ciblage d'offres par établissement
- [ ] Visibilité conditionnelle des offres

### Livrables
- [ ] Code source complet et commenté
- [ ] README.md avec instructions
- [ ] ADR.md avec décisions architecturales
- [ ] PIVOT.md avec changements de cap
- [ ] Données de seed pour démo

---

## 📊 Estimation Temps Total: 6-7 heures

Ce plan permet de livrer un MVP complet, fonctionnel, et prêt pour la soutenance.
