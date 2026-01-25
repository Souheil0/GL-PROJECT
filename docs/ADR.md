# Journal des Décisions d'Architecture (ADR)

Ce document retrace les décisions techniques et architecturales structurantes prises au cours du développement de la plateforme DZ-Stagiaire.

## 1. Modélisation des Compétences

### Contexte
La plateforme doit gérer les compétences des étudiants (ex: "React", "Python") et les compétences requises par les offres de stage. Une correspondance efficace entre les deux est cruciale pour la fonctionnalité de matching.

### Options Considérées
1.  **Option A : Champ Texte Libre**
    *   *Description* : Un simple champ texte où l'utilisateur saisit ses compétences séparées par des virgules (ex: "Java, Spring Boot, SQL").
    *   *Avantages* : Très simple à implémenter, flexibilité totale pour l'utilisateur.
    *   *Inconvénients* : Données non structurées, fautes de frappe ("Javva"), impossible de faire des recherches précises ou des statistiques, matching algorithmique très difficile.

2.  **Option B : Système de Tags Normalisés (Table `Competences`)**
    *   *Description* : Une table dédiée `Competences` contenant des compétences uniques et validées. Relations Many-to-Many avec les `Etudiants` et les `Offres`.
    *   *Avantages* : Qualité des données garantie (pas de doublons/fautes), recherche performante (indexation), matching précis, autocomplétion possible dans l'UI.
    *   *Inconvénients* : Implémentation plus complexe (tables de jointure), nécessité de gérer l'ajout de nouvelles compétences.

### Décision
**Nous avons choisi l'Option B (Système de Tags Normalisés).**

### Justification
La qualité du matching est le cœur de valeur de DZ-Stagiaire. L'Option A rendrait le matching quasi-impossible à grande échelle à cause de l'hétérogénéité des saisies. L'Option B, bien que plus coûteuse en développement initial, permet :
*   Un **matching précis** (ID vs ID).
*   Une **expérience utilisateur améliorée** (autocomplétion).
*   Une **évolutivité** (ajout de catégories de compétences, niveaux, etc.).

---

## 2. Gestion des Rôles et des Permissions (RBAC)

### Contexte
L'application comporte trois types d'utilisateurs distincts (Étudiant, Entreprise, Admin) avec des droits d'accès très différents sur les pages et les données. Il est critique d'empêcher, par exemple, qu'un étudiant voie les candidats d'une autre offre ou qu'une entreprise modifie l'offre d'une autre.

### Options Considérées
1.  **Vérification ad-hoc dans chaque composant/route**
    *   *Description* : Ajouter des `if (user.role !== 'COMPANY') return error` au début de chaque fonction.
    *   *Risque* : Oubli facile, code dupliqué, maintenance cauchemardesque.

2.  **Middleware Centralisé et Higher-Order Components (HOC)**
    *   *Description* : Créer des wrappers réutilisables qui encapsulent la logique de vérification.

### Décision
**Nous avons adopté une approche hybride basée sur des Middlewares et Wrappers :**

1.  **Côté Client (Pages)** : Utilisation de **Higher-Order Components (HOC)** (`withAuth`, `withStudentAuth`, `withCompanyAuth`).
    *   *Fonctionnement* : Le composant de page est enveloppé par le HOC qui vérifie le rôle dans le contexte d'authentification avant même le rendu. Si l'utilisateur n'a pas le bon rôle, il est redirigé automatiquement.

2.  **Côté Serveur (API Routes)** : Utilisation de **Wrappers de Fonctions** (`withApiAuth`, `withApiRole`).
    *   *Fonctionnement* : Les handlers d'API sont enveloppés. Le wrapper vérifie le token JWT, décode le rôle, et rejette la requête (403 Forbidden) si les critères ne sont pas remplis avant d'appeler la logique métier.

3.  **Vérification de Propriété (Resource Ownership)** : Fonctions utilitaires (`verifyOwnership`, `verifyOfferOwnership`).
    *   *Fonctionnement* : Pour les opérations d'écriture (UPDATE, DELETE), nous vérifions systématiquement que `user.id === resource.ownerId`.

### Justification
Cette architecture "Défense en Profondeur" assure que :
*   L'UI est réactive et guide l'utilisateur (Client-side).
*   L'API est sécurisée même si attaquée directement (Server-side).
*   La logique de sécurité est centralisée et auditables (DRY - Don't Repeat Yourself).

---

## 3. Architecture Modulaire

### Décision
Adoption d'une structure **Feature-First** (`src/modules/`) plutôt que Layer-First (`src/controllers`, `src/views`).

### Justification
Regrouper le code par fonctionnalité (Auth, Offres, Candidatures) plutôt que par type technique facilite la maintenance. Tout ce qui concerne "Les Offres" (UI, Hooks, Types, API) se trouve au même endroit ou est clairement référencé, ce qui réduit la charge cognitive lors du développement d'une feature spécifique.
