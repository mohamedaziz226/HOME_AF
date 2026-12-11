# Home Furniture - E-commerce Angular + JSON Server

Projet éducatif de site e-commerce de meubles réalisé avec **Angular (TypeScript)** et **JSON Server** comme seul backend (REST API).

## Prérequis

- Node.js (v18+ recommandé) et npm
- Angular CLI (optionnel) : `npm install -g @angular/cli`

## Installation

À la racine du projet (`furniture-store/`) :

```bash
npm install
```

## Lancement (2 terminaux nécessaires)

**Terminal 1 - API (JSON Server) sur le port 3000 :**

```bash
npm run server
```

**Terminal 2 - Application Angular sur le port 4200 :**

```bash
ng serve
```

Puis ouvrez http://localhost:4200/

## Scripts npm

| Script | Rôle |
|--------|------|
| `ng serve` | Lance le serveur de développement Angular |
| `npm run server` | Lance JSON Server (`db.json` sur le port 3000) |
| `ng build` | Construit l'application pour la production |

## Fonctionnalités

### Visiteur / Client
- Accueil : section hero, produits vedettes, catégories
- Catalogue : recherche par nom, filtre par catégorie
- Détail d'un produit
- Inscription et connexion (formulaires validés)
- Panier : ajouter, augmenter/diminuer la quantité, supprimer, voir le total (pipe `currency`)
- Persistance du panier dans `localStorage` (survit au rechargement)
- Profil utilisateur

### Administrateur (uniquement le compte `admin@furniture.com`)
- Tableau de bord protégé
- Gestion des produits : ajouter, modifier, supprimer (CRUD via JSON Server)
- Liste des utilisateurs enregistrés (nom, e-mail, rôle, date d'inscription)

## Sécurité et limites (important)

Ce projet est **pédagogique** et n'est pas destiné à un usage en production :

- L'authentification et les rôles sont gérés côté frontend et dans `localStorage` : ils ne sont pas sécurisés.
- JSON Server est un faux REST API pour l'apprentissage ; il n'offre aucune sécurité réelle (pas de hashage de mot de passe, pas de HTTPS, pas de jeton JWT).
- Ne stockez jamais de mots de passe réels ou de données sensibles dans ce type de projet.

## Concepts Angular démontrés

1. Composants et communication (services partagés)
2. Services et injection de dépendance (`providedIn: 'root'`)
3. HttpClient et CRUD vers JSON Server (tous les appels API passent par des services, jamais dans les composants)
4. Routing et paramètres de route (`products/:id`, queryParams pour le filtre catégorie)
5. Formulaires pilotés par template (`ngForm`) avec validation (`required`, `email`, `minLength`)
6. Pipes intégrés : `currency`, `date`, `titlecase` + pipe personnalisé `truncate`
7. Directives structurelles : `*ngIf`, `*ngFor`
8. Guards de route : `authGuard` (connecté) et `adminGuard` (rôle admin)
9. `localStorage` : session de connexion et panier d'achat

## Structure du projet

```
src/
  app/
    components/   navbar, home, products, product-details, register, login,
                  cart, profile, admin-dashboard, admin-products, admin-users,
                  admin-sidebar
    services/     auth.service, product.service, cart.service, user.service
    models/       user.ts, product.ts
    guards/       auth.guard.ts, admin.guard.ts
    pipes/        truncate.pipe.ts
    app.config.ts, app.routes.ts, app.component.ts
db.json           Base de données JSON Server
```

## Auteur

Projet réalisé pour l'apprentissage d'Angular. Conçu pour rester simple, lisible et sans dépendances UI superflues (CSS pur, pas de NgRx, pas de bibliothèques lourdes).
