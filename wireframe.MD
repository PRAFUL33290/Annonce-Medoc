Voici le **wireframe UI complet** pour **annonces-medoc.fr**. L’objectif est d’avoir une interface **simple, rapide et familière**, inspirée de Leboncoin mais avec un positionnement **ultra-local Médoc**.

Je te présente les **écrans principaux et leur structure visuelle** (comme le ferait un designer UX avant le design final).

---

# 1. Wireframe – Page d’accueil

Objectif :
permettre de **trouver rapidement une annonce ou en publier une**.

Structure :

```
--------------------------------------------------
LOGO annonces-medoc.fr         Connexion | Publier
--------------------------------------------------

[ BARRE DE RECHERCHE ]
Que recherchez-vous ? [__________]
Ville : Parempuyre ▼
[ Rechercher ]

--------------------------------------------------

CATÉGORIES

[Immobilier] [Véhicules] [Maison] [Multimédia]
[Emploi] [Services] [Loisirs] [Animaux]

--------------------------------------------------

ANNONCES À LA UNE

[photo]  Vélo électrique - 600€  Parempuyre
[photo]  Canapé cuir - 150€  Blanquefort
[photo]  BMW Série 1 - 8900€  Le Pian Médoc

--------------------------------------------------

DERNIÈRES ANNONCES

[photo] titre
prix
ville
date

[photo] titre
prix
ville
date

--------------------------------------------------

ANNONCES PAR VILLE

Parempuyre
Le Pian Médoc
Blanquefort
Ludon Médoc
Macau
Arsac

--------------------------------------------------

BLOC SEO

Petites annonces dans le Médoc :
Achetez et vendez près de chez vous.

--------------------------------------------------

FOOTER

Aide
Contact
CGV
Mentions légales
Politique confidentialité
```

---

# 2. Wireframe – Page recherche d’annonces

URL :

```
/annonces
```

Structure :

```
--------------------------------------------------
FILTRES
--------------------------------------------------

Mot clé
[________________]

Catégorie
▼

Ville
▼

Distance
5km 10km 20km

Prix
min [ ] max [ ]

Type vendeur
Particulier
Professionnel

[ FILTRER ]

--------------------------------------------------
LISTE DES ANNONCES
--------------------------------------------------

[PHOTO]  Vélo électrique
600 €
Parempuyre

[PHOTO]  Table bois massif
120 €
Ludon Médoc

[PHOTO]  Tondeuse
90 €
Macau

--------------------------------------------------

Pagination
1 2 3 4
```

Affichage possible :

* grille
* liste
* carte

---

# 3. Wireframe – Page annonce individuelle

URL :

```
/annonce/titre-annonce
```

Structure :

```
--------------------------------------------------
GALERIE PHOTOS

[ grande photo ]

[miniature] [miniature] [miniature]

--------------------------------------------------

TITRE ANNONCE

Vélo électrique Nakamura

Prix : 600 €

Ville : Parempuyre

Date : aujourd'hui

--------------------------------------------------

DESCRIPTION

Vélo électrique en très bon état.
Batterie neuve.
Peu utilisé.

--------------------------------------------------

LOCALISATION

[ Carte ]

--------------------------------------------------

VENDEUR

Pseudo : Jean33
Ville : Parempuyre

[Voir ses annonces]

--------------------------------------------------

CONTACTER

[Envoyer message]

--------------------------------------------------

ANNONCES SIMILAIRES

[photo] vélo
[photo] trottinette
[photo] VTT
```

---

# 4. Wireframe – Déposer une annonce

Processus en **4 étapes**.

### étape 1

Choix catégorie

```
Choisissez une catégorie

○ Immobilier
○ Véhicules
○ Maison
○ Multimédia
○ Emploi
○ Services

[ Continuer ]
```

---

### étape 2

Formulaire annonce

```
Titre
[________________]

Description
[________________________]

Prix
[____]

Ville
▼ Parempuyre

Photos
[ uploader ]

Etat
○ Neuf
○ Occasion

Type vendeur
○ Particulier
○ Pro

[ Continuer ]
```

---

### étape 3

Options boost

```
BOOSTEZ VOTRE ANNONCE

Remonter en tête
1,50€

Annonce urgente
2€

Annonce mise en avant
3€

Pack visibilité
7€

○ choisir option

[ Continuer ]
```

Paiement via
Stripe.

---

### étape 4

Confirmation

```
Votre annonce est publiée !

Voir mon annonce
Retour accueil
```

---

# 5. Wireframe – Compte utilisateur

URL :

```
/compte
```

Structure :

```
--------------------------------------------------
MENU UTILISATEUR
--------------------------------------------------

Mes annonces
Messages
Favoris
Profil
Paiements
Paramètres

--------------------------------------------------

TABLEAU DE BORD

Annonces actives : 3
Messages : 2
Favoris : 5
```

---

# 6. Wireframe – Mes annonces

```
--------------------------------------------------

MES ANNONCES

[photo] Vélo électrique
600 €
Parempuyre

[modifier]
[supprimer]
[booster]

--------------------------------------------------

[photo] Table bois
120 €
Blanquefort

[modifier]
[supprimer]
[booster]
```

---

# 7. Wireframe – Messagerie

```
--------------------------------------------------

CONVERSATIONS

Jean33
"Bonjour votre vélo est-il dispo ?"

MarieBlanquefort
"Je suis intéressé par la table"

--------------------------------------------------

MESSAGE

[ zone message ]

[ envoyer ]
```

---

# 8. Wireframe – Profil utilisateur

```
--------------------------------------------------

PHOTO

Pseudo : Jean33
Ville : Parempuyre
Membre depuis : 2026

--------------------------------------------------

ANNONCES

[photo] vélo
[photo] canapé
[photo] VTT
```

---

# 9. Wireframe – Page ville SEO

Exemple :

```
/annonces-parempuyre
```

Structure :

```
--------------------------------------------------

H1

Petites annonces à Parempuyre

--------------------------------------------------

DESCRIPTION SEO

Découvrez toutes les annonces à Parempuyre
et dans les communes proches.

--------------------------------------------------

ANNONCES

[photo] canapé
[photo] vélo
[photo] voiture

--------------------------------------------------

VILLES PROCHES

Blanquefort
Ludon Médoc
Le Pian Médoc
```

---

# 10. Wireframe – Footer

```
--------------------------------------------------

ANNONCES MEDOC

Publier une annonce
Rechercher

AIDE

Comment ça marche
Sécurité

LEGAL

CGV
Mentions légales
Confidentialité

CONTACT

contact@annonces-medoc.fr
```

---

# Interface mobile (très important)

60 à 70 % du trafic sera mobile.

Menu mobile :

```
☰

Accueil
Catégories
Publier
Messages
Compte
```

Bouton flottant :

```
+ Publier une annonce
```

---

💡 Mon avis UX :

Pour que le site marche vraiment il faut :

* **publier une annonce en moins de 60 secondes**
* **navigation ultra simple**
* **design très proche des habitudes Leboncoin**

car les utilisateurs doivent se sentir **immédiatement à l’aise**.

---

Si tu veux, je peux aussi te montrer **3 éléments extrêmement importants pour que ton site marche vraiment** :

1️⃣ **le design UI complet (couleurs, typographie, style)**
2️⃣ **la base de données SQL complète du projet**
3️⃣ **la stratégie pour atteindre 1000 annonces rapidement dans le Médoc** (le point le plus critique).
