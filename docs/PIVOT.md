# Rapport de Changement de Cap (Pivot)

Ce document recense les fonctionnalités initialement prévues qui ont été modifiées, simplifiées ou abandonnées en cours de route pour des raisons de complexité, de temps ou de pertinence (MVP).

## 1. Tests Techniques Intégrés

### Vision Initiale
Nous voulions initialement permettre aux entreprises de créer des tests techniques (QCM, exercices de code) directement sur la plateforme DZ-Stagiaire. L'idée était que l'étudiant passe le test avant de pouvoir postuler, et que l'entreprise reçoive une note automatique.

### Problème Rencontré
Après analyse lors du Sprint 1, nous avons réalisé que développer un moteur de tests techniques fiable et sécurisé (anti-triche, compilation de code, gestion du temps) est un projet complexe à part entière. Cela aurait consommé 40% de nos ressources de développement, mettant en péril les fonctionnalités "Cœur" (Matching, Gestion des candidatures).

### Pivot (La Solution Retenue)
**Intégration de liens externes.**
Nous avons remplacé cette fonctionnalité complexe par un simple champ optionnel **"Lien vers un test technique"** dans le formulaire de création d'offre.
*   L'entreprise peut coller un lien vers une plateforme spécialisée (HackerRank, Google Forms, CodingGame).
*   L'étudiant voit ce lien et est invité à passer le test.
*   C'est une solution "Low-Code" qui répond à 80% du besoin (filtrer les candidats) pour 5% de l'effort de développement.

---

## 2. Système de Chat en Temps Réel

### Vision Initiale
Un système de messagerie instantanée intégré pour permettre aux étudiants et recruteurs de discuter en direct une fois une candidature acceptée.

### Problème Rencontré
La gestion des WebSockets, de l'état de présence (en ligne/hors ligne), et de l'historique des messages ajoutait une complexité technique significative (nécessité d'un serveur WebSocket dédié ou service tiers). De plus, les recruteurs préfèrent souvent basculer rapidement sur leurs outils professionnels (Email, Téléphone, LinkedIn).

### Pivot
**Système de Notification et Email.**
Au lieu d'un chat, nous nous concentrons sur :
1.  L'échange des coordonnées (Email/Téléphone) dès qu'une candidature passe au statut "Entretien Planifié".
2.  Un système de notifications in-app pour les changements de statut.
Cela simplifie l'architecture (pas de temps réel complexe) tout en facilitant la mise en relation, qui est le but ultime.

---

## 3. Upload de CV (PDF) et Parsing

### Vision Initiale
Permettre l'upload de fichiers PDF et extraire automatiquement les compétences et expériences (Parsing de CV).

### Problème Rencontré
Le parsing de PDF est notoirement peu fiable et complexe à implémenter correctement avec les multiples formats de CV.

### Pivot
**Profil Structuré Numérique.**
Nous obligeons l'étudiant à remplir son profil sur la plateforme (Formulaires structurés).
*   Avantage : Données normalisées, recherchables et filtrables instantanément.
*   L'upload de PDF reste possible mais uniquement comme "pièce jointe" statique pour l'archivage, sans traitement automatique.
