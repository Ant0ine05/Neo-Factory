# 🏭 Neo-Factory

> Projet fil rouge pour le titre CDA (Concepteur Développeur d'Applications).  
> Jeu de gestion et de construction de ville en vue isométrique.

## 📋 Description

**Neo-Factory** est un "City Builder" où le joueur doit gérer l'équilibre entre la **population** (Main-d'œuvre), l'**industrie** (Argent) et l'**énergie**. Le but est de construire une ville prospère sans tomber en panne d'énergie ni causer trop de pollution.

---

## 🛠️ Stack Technique

**Architecture :** Monorepo (Client + Serveur)

* **Client (Frontend) :**
    * Vue.js 3 (Composition API)
    * TypeScript
    * Vite

* **Serveur (Backend) :**
    * Node.js (Express)
    * JavaScript
    * PostgreSQL (Base de données)
    * pg (Driver SQL natif)

---

## 🚀 Installation et Initialisation

Ce projet est divisé en deux parties. Il faut installer les dépendances pour le **Client** et pour le **Serveur** séparément.

### 1. Prérequis
* [Node.js](https://nodejs.org/) (v18 ou supérieur)
* [PostgreSQL](https://www.postgresql.org/) installé et lancé
* Git

### 2. Récupérer le projet
```bash
git clone https://github.com/ton-pseudo/neo-factory.git
cd neo-factory
```

### 3. Initialiser le Serveur (Backend)
C'est ici qu'on recrée le dossier `node_modules` du serveur.

```bash
cd serveur
npm install
```

### 4. Initialiser le Client (Frontend)
C'est ici qu'on recrée le dossier `node_modules` de Vue.js.

```bash
cd ../client
npm install
```

---

## ⚙️ Configuration de la Base de Données

1. Assurez-vous que **PostgreSQL** est lancé.

2. Créez une base de données nommée `neo_factory`.

3. Configurez les variables d'environnement :

   Créez un fichier **`.env`** dans le dossier `serveur/` et ajoutez-y vos identifiants :

   ```env
   PORT=3000
   # Remplacez 'root' par votre mot de passe PostgreSQL
   DATABASE_URL="postgresql://postgres:root@localhost:5432/neo_factory"
   ```

4. Lancez le script SQL d'initialisation :

   Exécutez le fichier **`serveur/database.sql`** via pgAdmin, DBeaver ou psql pour créer les tables (`users`, `buildings_catalog`, etc.).

---

## ▶️ Lancer le projet

Il faut ouvrir **deux terminaux différents** pour faire tourner l'application.

### Terminal 1 : Lancer le Serveur (API)

```bash
cd serveur
npm run dev
```

Le serveur démarrera sur **http://localhost:3000**.

### Terminal 2 : Lancer le Client (Vue.js)

```bash
cd client
npm run dev
```

Le jeu sera accessible sur **http://localhost:5173**.

---

## 📂 Structure du projet

```
NEO-FACTORY/
├── client/          # Interface Utilisateur (Vue.js)
│   ├── src/
│   ├── public/
│   └── ...
│
├── serveur/         # API & Logique (Node.js)
│   ├── index.js     # Point d'entrée serveur
│   ├── db.js        # Connexion BDD
│   ├── database.sql # Script d'initialisation BDD
│   └── .env         # Variables secrètes (Non commité)
│
└── README.md        # Documentation
```

---

## 📝 Auteur

**Antoine Dalstein** - Étudiant CDA


