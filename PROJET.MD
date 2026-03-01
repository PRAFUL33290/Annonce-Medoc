Voici **le contexte complet du projet** structuré comme un **dossier de lancement de projet** pour ton site **annonces-medoc.fr**.

---

# Projet : annonces-medoc.fr

## Vision du projet

Créer une plateforme de **petites annonces gratuites ultra-locales** dédiée au **Médoc proche**, permettant aux habitants d’acheter, vendre et échanger facilement entre voisins.

Le site doit être **simple, rapide et local**, avec un modèle proche de Leboncoin mais concentré uniquement sur le **Médoc proche de Parempuyre**.

L’objectif est de devenir **le site de référence des annonces dans le Médoc**.

---

# Zone géographique ciblée

Le site ne couvre **pas Bordeaux** afin de garder une identité locale forte.

Communes principales :

* Parempuyre
* Le Pian-Médoc
* Blanquefort
* Ludon-Médoc
* Le Taillan-Médoc
* Macau
* Arsac
* Margaux-Cantenac
* Soussans
* Labarde

Objectif : favoriser les **échanges de proximité**.

---

# Nom du site

Nom de domaine :

**annonces-medoc.fr**

Avantages :

* mot clé SEO direct
* facile à retenir
* positionnement local immédiat
* crédible

---

# Concept du site

Plateforme d'annonces gratuites pour :

* vendre
* acheter
* proposer des services
* trouver un emploi
* louer
* échanger

Les annonces sont **gratuites**.

La monétisation se fait uniquement via :

**options de mise en avant des annonces**.

---

# Fonctionnalités principales

## Page d'accueil

Contient :

* barre de recherche
* catégories principales
* dernières annonces
* annonces boostées
* accès rapide au dépôt d’annonce

---

# Catégories d’annonces

Exemples :

* Immobilier
* Véhicules
* Emploi
* Services
* Maison & jardin
* Multimédia
* Loisirs
* Mode
* Enfants
* Animaux

---

# Compte utilisateur

Création de compte obligatoire pour publier.

Informations :

* email
* mot de passe sécurisé
* pseudo
* ville

Fonctions utilisateur :

* publier une annonce
* modifier une annonce
* supprimer une annonce
* voir ses annonces
* ajouter des favoris
* messagerie interne

---

# Dépôt d'annonce

Formulaire comprenant :

* titre
* description
* prix
* catégorie
* photos (jusqu'à 10)
* localisation
* type vendeur (particulier ou pro)
* état du produit

---

# Localisation

Les annonces doivent être géolocalisées.

Technologie possible :

* **Google Maps**
* ou OpenStreetMap

Fonctionnalités :

* carte des annonces
* recherche autour de soi
* filtrage par distance

---

# Modèle économique

Le dépôt d’annonce reste **100 % gratuit**.

Paiement uniquement pour **booster la visibilité**.

## Tarifs recommandés

Moins chers que ceux de Leboncoin.

| Option                | Prix   |
| --------------------- | ------ |
| Remonter en tête      | 1,50 € |
| Annonce urgente       | 2 €    |
| Annonce mise en avant | 3 €    |
| Booster 7 jours       | 5 €    |
| Booster 30 jours      | 9 €    |

Pack visibilité :

* 7 €

(remonter + urgent + mise en avant)

---

# Paiement sécurisé

Paiement par carte bancaire via :

Stripe

Avantages :

* sécurisé
* simple à intégrer
* conforme aux normes européennes
* gestion automatique des paiements

Alternative possible :

PayPal

---

# Architecture technique recommandée

## Front-end

* HTML
* CSS
* JavaScript

Framework possible :

* Vue.js
  ou
* React

---

## Back-end

Recommandé :

* PHP
* framework Laravel

Pourquoi :

* robuste
* sécurisé
* très adapté aux marketplaces.

---

# Base de données

Système :

MySQL

Tables principales :

### users

* id
* email
* password
* pseudo
* ville
* date inscription

### annonces

* id
* user_id
* titre
* description
* prix
* categorie
* localisation
* date
* statut

### images

* id
* annonce_id
* url

### paiements

* id
* user_id
* annonce_id
* type_boost
* montant
* statut

---

# Sécurité

Indispensable car gestion de comptes et paiement.

Mesures :

* HTTPS obligatoire
* hash des mots de passe (bcrypt)
* protection contre injection SQL
* protection XSS
* protection CSRF
* captcha anti-spam
* validation des images uploadées

Stripe gère la sécurité carte bancaire.

---

# Charte graphique

Interface inspirée de **Leboncoin**.

Principes :

couleurs :

* orange
* blanc
* gris clair

Design :

* minimaliste
* rapide
* annonces sous forme de cartes

---

# Modération

Pour éviter les arnaques.

Fonctions :

* signaler une annonce
* suppression par admin
* bannir utilisateur
* filtrage mots interdits

Back office administrateur :

* gestion utilisateurs
* gestion annonces
* gestion paiements
* statistiques

---

# SEO

Objectif principal :

être **premier sur Google pour**

"annonce médoc"

Stratégie :

pages SEO locales :

* annonces-parempuyre
* annonces-le-pian-medoc
* annonces-blanquefort
* annonces-ludon-medoc
* annonces-macau
* annonces-arsac

Chaque annonce devient aussi une page indexée.

---

# SEO homepage

La page d’accueil cible :

* annonces Médoc
* petites annonces Médoc
* annonces Parempuyre
* annonces Pian Médoc

---

# CGV et mentions légales

Obligatoires :

* conditions d’utilisation
* responsabilité des utilisateurs
* paiement des options
* politique de remboursement
* modération
* RGPD
* mentions légales

---

# Évolutions futures

Phase 2 du projet :

paiement sécurisé entre particuliers comme sur
Leboncoin.

Fonctionnalités futures :

* paiement sécurisé
* protection acheteur
* livraison

Transporteurs possibles :

* La Poste
* Chronopost
* Mondial Relay

---

# Stratégie de lancement

Le vrai défi d’un site d’annonces est :

**avoir des annonces au départ.**

Actions recommandées :

* groupes Facebook locaux
* flyers commerces
* bouche à oreille
* partenariats associations
* vide-greniers
* marchés locaux

---

# Positionnement du site

Message principal :

**Les petites annonces entre voisins du Médoc**

Avantages :

* local
* confiance
* transactions proches
* gratuit

---

💡 Mon avis stratégique :

Ce projet peut vraiment fonctionner car :

* la concurrence SEO est faible
* les habitants aiment les services locaux
* Leboncoin n’est pas spécialisé sur le Médoc

Si le projet est bien exécuté, **annonces-medoc.fr peut devenir la référence locale**.

---

Si tu veux, je peux aussi te préparer :

* **l’architecture complète du site (toutes les pages)**
* **le schéma complet de la base SQL**
* **le design du site**
* **la stratégie pour atteindre 5000 annonces rapidement**
* **le plan pour dépasser Leboncoin dans le Médoc**.
