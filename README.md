# Evently — Mini SaaS de gestion d’événements

## 📌 Description

Evently est une application React développée dans le cadre d’un TP.
Elle permet de consulter des événements, s’inscrire/désinscrire et créer de nouveaux événements.

Les événements proviennent :

* d’une API publique (jours fériés)
* d’une base locale (fakeDb)
* des événements créés par l’utilisateur

---

## 🚀 Lancer le projet

### 1. Installer les dépendances

```bash
npm install
```

### 2. Lancer le serveur

```bash
npm run dev
```

Puis ouvrir :
👉 http://localhost:5173

---

## 🛠️ Choix techniques

* **React + TypeScript**
* **Vite** pour le build
* **React Router** pour la navigation
* **useState / useEffect** pour la gestion d’état
* **fetch API** pour consommer une API externe
* **localStorage** pour persister :

  * les inscriptions aux événements
  * les filtres utilisateur
  * les évenements créés par l'utilisateur

---

## 📦 Fonctionnalités

* Liste des événements (API + local)
* Recherche et filtre par tag
* Page détail d’un événement
* Inscription / désinscription
* Gestion des places restantes
* Création d’événements
* Persistance des inscriptions après refresh

---

## ⚠️ Limites

* Pas de backend réel (tout est en local sans base de données)
* `getEvent` recharge toute la liste (non optimisé)
* Pas de gestion multi-utilisateurs (utilisateur simulé)
* UI simple (non designée)

---

## 📈 Améliorations possibles

* Ajouter un backend (Node / API REST)
* Ajouter une base de données pour mieux gérer la persistance
* Authentification utilisateur (multi-user)
* Meilleur design UI (Tailwind / UI kit)

---

## 👤 Auteur

FORTUNATO Axel
