# 🚀 Hackathon 24H - Web Services Avancés
## Collège de Maisonneuve

**Durée :** 24 heures  
**Format :** Équipes de 2-3 personnes  
**Technologies obligatoires :** Node.js, Express, React, TypeScript, Prisma, Neon PostgreSQL, JWT

---

## 📋 Informations Générales

### Objectifs Pédagogiques

Ce hackathon vise à évaluer votre capacité à :

- Concevoir une architecture de base de données relationnelle complexe
- Implémenter une API RESTful complète et sécurisée
- Développer une interface utilisateur réactive et intuitive
- Gérer l'authentification et les autorisations de manière professionnelle
- Prendre des décisions techniques et les justifier
- Travailler en équipe sous contrainte de temps

### Stack Technique Obligatoire

| Couche | Technologie |
|--------|-------------|
| Backend | Node.js + Express + TypeScript |
| Frontend | React + TypeScript |
| Base de données | Prisma ORM + Neon PostgreSQL |
| Authentification | JWT |

Vous êtes libres d'ajouter toute librairie complémentaire que vous jugez pertinente (validation, UI, état, etc.).

### Livrables Attendus

1. **Code source** sur un repository Git avec historique de commits
2. **README.md** documentant :
   - Instructions d'installation et de lancement
   - Description de l'architecture choisie
   - Diagramme ou description du schéma de base de données
   - Liste des endpoints API avec leur description
   - Choix techniques et justifications
3. **Base de données** avec données de démonstration (seed)
4. **Présentation orale** de 10 minutes (5 min démo + 5 min questions)

### Grille d'Évaluation Globale (200 points)

| Catégorie | Points | Détails |
|-----------|--------|---------|
| **Conception BDD** | 30 | Pertinence du schéma, relations, normalisation, indexes |
| **API Backend** | 50 | Complétude, RESTful, sécurité, gestion d'erreurs, validation |
| **Authentification** | 25 | Robustesse, gestion des rôles, sécurité des tokens |
| **Interface Frontend** | 40 | Fonctionnalités, UX/UI, réactivité, gestion d'état |
| **Qualité du Code** | 25 | TypeScript strict, organisation, lisibilité, DRY |
| **Documentation** | 15 | Clarté du README, justifications techniques |
| **Présentation** | 15 | Démo fluide, réponses aux questions, maîtrise du projet |

---

## 🔐 Exigences Communes aux 3 Sujets

### Système d'Authentification

Chaque projet doit implémenter un système d'authentification complet incluant :

**Inscription**
- Validation des données (email valide, mot de passe fort)
- Hashage sécurisé du mot de passe
- Gestion des doublons d'email

**Connexion**
- Vérification des credentials
- Génération de tokens JWT
- Gestion des refresh tokens pour renouvellement automatique

**Gestion de Session**
- Protection des routes sensibles
- Déconnexion avec invalidation des tokens
- Expiration automatique des sessions

**Profil Utilisateur**
- Consultation et modification des informations personnelles
- Changement de mot de passe sécurisé

### Système de Rôles et Permissions

Minimum deux niveaux d'accès :
- **Utilisateur standard** : accès aux fonctionnalités de base
- **Administrateur** : accès à un tableau de bord de gestion et modération

Les permissions doivent être vérifiées côté serveur, pas uniquement côté client.

### Pagination et Recherche

Toutes les listes doivent supporter :
- Pagination (limite + offset ou curseur)
- Au moins un critère de tri
- Au moins un filtre de recherche pertinent

### Gestion d'Erreurs

L'API doit retourner des erreurs cohérentes avec :
- Code HTTP approprié
- Message d'erreur clair
- Détails des champs en erreur pour les validations

---

# 🌍 Sujet 1 : GreenCommute — Plateforme de Covoiturage Écologique

## Contexte et Problématique

Le transport routier représente près de 30% des émissions de gaz à effet de serre au Québec. Le covoiturage est une solution concrète pour réduire cette empreinte : un trajet partagé entre 4 personnes divise par 4 les émissions par passager.

Votre client, une coopérative environnementale, souhaite lancer **GreenCommute**, une plateforme de covoiturage qui se distingue par son focus sur l'impact écologique. Au-delà de la simple mise en relation, la plateforme doit sensibiliser les utilisateurs en leur montrant concrètement le CO2 qu'ils économisent.

## Objectif

Concevoir et développer une plateforme web complète de covoiturage permettant aux conducteurs de proposer des trajets et aux passagers de les réserver, tout en calculant et valorisant l'impact environnemental positif de chaque trajet partagé.

---

## 👥 Acteurs du Système

### Visiteur (non connecté)
- Peut consulter la page d'accueil et les statistiques globales d'impact
- Peut rechercher des trajets (aperçu limité)
- Peut s'inscrire ou se connecter

### Utilisateur Inscrit
Peut agir en tant que **conducteur** ET **passager** selon le contexte :

**En tant que Conducteur :**
- Gère son profil et ses véhicules
- Publie des offres de trajet
- Gère les demandes de réservation (accepter/refuser)
- Communique avec les passagers
- Consulte l'historique de ses trajets

**En tant que Passager :**
- Recherche des trajets selon ses critères
- Envoie des demandes de réservation
- Communique avec les conducteurs
- Consulte ses réservations et son historique
- Laisse des avis après un trajet

### Administrateur
- Accède à un tableau de bord global
- Modère les utilisateurs et les contenus
- Consulte les statistiques de la plateforme
- Peut suspendre des comptes ou supprimer des contenus inappropriés

---

## 📱 Fonctionnalités Détaillées

### 1. Gestion des Véhicules

Un conducteur doit pouvoir enregistrer un ou plusieurs véhicules. Pour chaque véhicule, le système doit collecter suffisamment d'informations pour :
- Identifier le véhicule (marque, modèle, couleur, plaque)
- Connaître sa capacité (nombre de places passagers)
- Calculer l'empreinte carbone (consommation, type de carburant)

**Comportement attendu :**
> Marie souhaite proposer des trajets. Elle ajoute sa Toyota Corolla 2020 essence qui consomme 7L/100km et peut accueillir 4 passagers. Plus tard, elle ajoute aussi sa Tesla Model 3 électrique avec 4 places.

### 2. Publication de Trajets

Un conducteur peut publier un trajet en spécifiant :
- Point de départ et d'arrivée (ville + adresse précise)
- Date et heure de départ
- Nombre de places disponibles
- Prix par place
- Description optionnelle (bagages acceptés, détours possibles, etc.)
- Véhicule utilisé

Le système doit automatiquement :
- Estimer la distance du trajet
- Calculer le CO2 économisé par passager par rapport à un trajet individuel
- Estimer la durée du trajet

**Comportement attendu :**
> Jean publie un trajet Montréal → Québec pour le 15 mars à 8h00. Il propose 3 places à 25$ chacune dans sa Honda Civic. Le système calcule ~250km, ~2h45 de trajet, et estime que chaque passager économisera environ 40kg de CO2 par rapport à un trajet solo.

**Trajets récurrents (optionnel mais valorisé) :**
> Sophie fait le trajet Longueuil → Downtown tous les jours de semaine. Elle peut créer un trajet récurrent qui se répète automatiquement du lundi au vendredi.

### 3. Recherche de Trajets

Les passagers doivent pouvoir rechercher des trajets selon plusieurs critères :
- Ville de départ et d'arrivée
- Date (exacte ou plage de dates)
- Heure de départ (plage horaire)
- Prix maximum
- Nombre de places nécessaires

Les résultats doivent afficher clairement :
- Les informations essentielles du trajet
- Le profil du conducteur (nom, note moyenne, nombre de trajets)
- Le véhicule utilisé
- L'impact CO2 du trajet

**Comportement attendu :**
> Ahmed cherche un trajet Montréal → Sherbrooke pour samedi entre 9h et 14h. Il voit 4 résultats triés par heure de départ. Chaque résultat montre le conducteur, son rating (4.8/5, 45 trajets), le prix (20$), et l'économie CO2 (35kg).

### 4. Système de Réservation

Le processus de réservation doit suivre un workflow clair :

1. **Demande** : Le passager envoie une demande pour X places
2. **Notification** : Le conducteur est notifié de la demande
3. **Décision** : Le conducteur accepte ou refuse
4. **Confirmation** : Le passager est notifié de la décision

Le système doit gérer :
- Les places disponibles (décrémenter à chaque réservation confirmée)
- Les annulations (par le passager ou le conducteur)
- Le statut du trajet (actif → complet quand plus de places → terminé après la date)

**Comportement attendu :**
> Léa demande 2 places sur le trajet de Jean. Jean reçoit la demande, voit le profil de Léa (4.5/5, membre depuis 2023), et accepte. Il reste maintenant 1 place disponible. Plus tard, Léa annule une de ses places (48h avant), la place redevient disponible.

### 5. Messagerie

Les utilisateurs doivent pouvoir communiquer :
- Entre conducteur et passager pour un trajet spécifique
- Historique des conversations conservé
- Indication des messages non lus

**Comportement attendu :**
> Après sa réservation confirmée, Ahmed envoie un message à Marie : "Bonjour, est-ce que je peux mettre une valise dans le coffre ?". Marie voit une notification, lit le message et répond : "Oui pas de problème, j'ai de la place !"

### 6. Système d'Avis et Notes

Après un trajet terminé, les participants peuvent s'évaluer mutuellement :
- Note de 1 à 5 étoiles
- Commentaire optionnel
- Un seul avis par personne par trajet

Les notes affectent :
- Le score moyen affiché sur le profil
- La confiance des futurs utilisateurs

**Comportement attendu :**
> Le trajet Montréal → Québec est terminé. Jean peut noter ses 3 passagers, et chacun des 3 passagers peut noter Jean. Léa donne 5/5 avec le commentaire "Ponctuel et agréable, je recommande !". Cette note s'ajoute à la moyenne de Jean.

### 7. Tableau de Bord Personnel

Chaque utilisateur doit avoir accès à un espace personnel affichant :
- Ses statistiques personnelles (trajets effectués, CO2 économisé, argent économisé/gagné)
- Ses trajets à venir (en tant que conducteur et passager)
- Ses trajets passés
- Ses véhicules
- Ses conversations récentes

**Comportement attendu :**
> Marie consulte son tableau de bord. Elle voit qu'elle a effectué 23 trajets comme conductrice, économisé 456kg de CO2 collectivement, et gagné 890$. Elle a 2 trajets à venir cette semaine et 3 demandes de réservation en attente.

### 8. Impact Écologique Global

La plateforme doit mettre en avant l'impact collectif :
- Total de CO2 économisé par la communauté
- Nombre de trajets partagés
- Équivalents concrets (arbres plantés, km en avion, etc.)

**Comportement attendu :**
> La page d'accueil affiche fièrement : "Notre communauté a économisé 12.5 tonnes de CO2, soit l'équivalent de 625 arbres plantés ou 50,000 km évités en voiture solo."

### 9. Administration

Le panneau d'administration doit permettre :
- Visualiser les statistiques globales (utilisateurs actifs, trajets/jour, tendances)
- Lister et rechercher les utilisateurs
- Modérer les contenus signalés
- Suspendre ou supprimer des comptes problématiques

---

## 📐 Règles Métier Importantes

### Calcul du CO2

Le calcul de l'économie de CO2 doit prendre en compte :
- La consommation du véhicule (L/100km ou kWh/100km)
- Le type de carburant (essence ~2.3kg CO2/L, diesel ~2.7kg CO2/L, électrique ~0)
- La distance du trajet
- Le nombre de passagers (répartition de l'empreinte)

**Formule suggérée :**
```
CO2 économisé par passager = (consommation × distance × facteur_carburant / 100) - (même calcul divisé par nombre_total_occupants)
```

### Gestion des Annulations

- Annulation passager > 24h avant : remboursement complet, place libérée
- Annulation passager < 24h : selon votre politique (à définir)
- Annulation conducteur : tous les passagers notifiés, réservations annulées

### Trajets Récurrents (si implémenté)

- Un trajet récurrent génère des instances individuelles
- Chaque instance peut être modifiée ou annulée indépendamment
- Le conducteur peut modifier la récurrence ou l'arrêter

---

## 🎨 Exigences d'Interface

### Pages Minimum Attendues

1. **Accueil** — Présentation, statistiques globales, recherche rapide
2. **Inscription / Connexion** — Formulaires avec validation
3. **Recherche de trajets** — Filtres, liste de résultats, carte (bonus)
4. **Détail d'un trajet** — Toutes les infos, profil conducteur, bouton réserver
5. **Publication de trajet** — Formulaire complet avec prévisualisation
6. **Tableau de bord** — Stats perso, trajets à venir, accès rapide
7. **Mes trajets** — Liste avec filtres (conducteur/passager, à venir/passés)
8. **Profil public** — Infos, note, avis reçus, trajets proposés
9. **Messagerie** — Liste des conversations, fil de discussion
10. **Administration** — Stats, liste utilisateurs, modération

### Expérience Utilisateur

- Navigation intuitive et cohérente
- Feedback visuel sur les actions (loading, succès, erreur)
- Formulaires avec validation en temps réel
- Design responsive (mobile-friendly)

---

## ⭐ Fonctionnalités Bonus

Les fonctionnalités suivantes ne sont pas obligatoires mais apportent des points supplémentaires :

| Bonus | Points | Description |
|-------|--------|-------------|
| Carte interactive | +10 | Affichage des trajets sur une carte (Leaflet, Mapbox) |
| Notifications temps réel | +15 | WebSocket pour messages et réservations |
| Trajets récurrents | +10 | Gestion complète des récurrences |
| Routes favorites | +5 | Sauvegarder des recherches fréquentes |
| Vérification d'identité | +5 | Upload de pièce d'identité pour badge "vérifié" |
| Mode sombre | +3 | Thème alternatif |
| PWA | +5 | Application installable |
| Export données | +3 | Export de l'historique en CSV/PDF |

---

## 📝 Exemples de Scénarios de Test

### Scénario 1 : Premier trajet comme conducteur
> Alice s'inscrit, ajoute sa voiture (Mazda 3, essence, 6.5L/100km, 4 places), publie un trajet Laval → Trois-Rivières pour demain 14h, 3 places à 30$. Elle voit son trajet dans "Mes trajets" avec le CO2 estimé.

### Scénario 2 : Réservation complète
> Bob cherche Laval → Trois-Rivières pour demain. Il trouve le trajet d'Alice, consulte son profil (nouveau membre), envoie une demande pour 1 place. Alice accepte. Bob voit sa réservation confirmée et peut maintenant envoyer un message à Alice.

### Scénario 3 : Après le trajet
> Le lendemain soir, le trajet est marqué comme terminé. Bob et Alice peuvent se noter mutuellement. Les statistiques de CO2 sont mises à jour pour les deux utilisateurs et pour le compteur global.

### Scénario 4 : Administration
> L'admin consulte le dashboard : 150 utilisateurs actifs, 45 trajets cette semaine, 2.3 tonnes de CO2 économisées. Il voit un signalement sur un commentaire inapproprié, le supprime, et envoie un avertissement à l'utilisateur concerné.

---
---

# 🧠 Sujet 2 : MindHarbor — Plateforme de Soutien en Santé Mentale

## Contexte et Problématique

La santé mentale est devenue un enjeu majeur de société. Selon Statistique Canada, 1 Canadien sur 5 vivra un problème de santé mentale au cours de sa vie. Pourtant, l'accès aux ressources reste difficile : listes d'attente, coûts élevés, stigmatisation.

Une association de professionnels en santé mentale souhaite créer **MindHarbor**, une plateforme qui combine le suivi personnel du bien-être avec l'accès à une communauté de soutien et à des ressources professionnelles. L'objectif n'est pas de remplacer les professionnels, mais de démocratiser les outils de suivi et de créer des ponts vers l'aide appropriée.

## Objectif

Concevoir et développer une plateforme web permettant aux utilisateurs de suivre leur bien-être mental au quotidien, d'accéder à des ressources adaptées, de participer à des groupes de soutien thématiques, et de trouver des professionnels si nécessaire.

---

## 👥 Acteurs du Système

### Visiteur (non connecté)
- Peut consulter les ressources publiques (articles, guides)
- Peut voir la liste des groupes de soutien (sans accéder au contenu)
- Peut s'inscrire ou se connecter

### Utilisateur Standard
- Gère son profil et ses préférences de confidentialité
- Tient un journal de bien-être quotidien
- Suit l'évolution de son humeur et identifie des patterns
- Accède aux ressources et exercices guidés
- Rejoint des groupes de soutien et participe aux discussions
- Peut contacter d'autres membres (si autorisé par leurs paramètres)

### Modérateur de Groupe
- Utilisateur avec responsabilités supplémentaires sur un groupe
- Gère les membres du groupe
- Modère les discussions
- Organise des événements de groupe

### Professionnel Vérifié (optionnel mais valorisé)
- Profil distinct avec qualifications affichées
- Peut créer et animer des groupes officiels
- Peut publier des ressources validées
- Badge de vérification visible

### Administrateur
- Gère la plateforme globalement
- Valide les comptes professionnels
- Modère les contenus signalés
- Accède aux statistiques d'utilisation (anonymisées)

---

## 📱 Fonctionnalités Détaillées

### 1. Journal de Bien-être

L'utilisateur peut enregistrer quotidiennement son état avec plusieurs dimensions :

**Entrée quotidienne comprenant :**
- Humeur générale (échelle ou sélection visuelle)
- Niveau d'énergie
- Qualité du sommeil de la nuit précédente
- Niveau d'anxiété/stress
- Activités réalisées (exercice, social, travail, loisirs...)
- Événements marquants (texte libre)
- Gratitudes du jour (optionnel)

**Comportement attendu :**
> Chaque soir, Thomas ouvre MindHarbor et remplit son journal : humeur 3/5 (neutre), énergie 2/5 (fatigué), sommeil 4/5 (bien dormi), anxiété 4/5 (journée stressante au travail). Il note qu'il a fait 30 min de marche et ajoute dans les événements : "Conflit avec un collègue". En gratitude, il écrit : "Bon repas avec ma sœur ce midi".

### 2. Analyse et Tendances

Le système doit analyser les données du journal pour révéler des patterns :

**Visualisations attendues :**
- Graphique d'évolution de l'humeur (semaine, mois, année)
- Corrélations entre facteurs (ex: jours avec exercice vs humeur)
- Identification des jours difficiles récurrents (ex: lundis)
- Moyenne et tendance générale

**Insights automatiques :**
Le système devrait pouvoir identifier et suggérer des observations comme :
- "Votre humeur est en moyenne 20% meilleure les jours où vous faites de l'exercice"
- "Vos lundis sont généralement plus difficiles que les autres jours"
- "Votre niveau d'anxiété a diminué de 15% ce mois-ci"

**Comportement attendu :**
> Après 3 semaines d'utilisation, Sophie consulte ses tendances. Elle découvre un graphique montrant son humeur au fil du temps, avec une légère tendance à la hausse. Un encadré lui indique : "Les jours où vous notez 'méditation' dans vos activités, votre anxiété est 30% plus basse en moyenne."

### 3. Ressources et Exercices

La plateforme doit offrir une bibliothèque de ressources organisées par catégories :

**Types de contenus :**
- Articles éducatifs (comprendre l'anxiété, le sommeil, etc.)
- Exercices guidés (respiration, méditation, journaling)
- Fiches pratiques (techniques de gestion du stress)
- Vidéos ou audio (si vous intégrez des liens externes)

**Organisation :**
- Catégories thématiques (anxiété, sommeil, relations, travail, deuil...)
- Niveaux de difficulté ou durée
- Système de favoris pour sauvegarder des ressources
- Ressources suggérées basées sur le journal (si anxiété élevée → exercices de respiration)

**Comportement attendu :**
> Marc ressent de l'anxiété. Il va dans "Ressources" et filtre par "Anxiété". Il trouve un exercice de respiration 4-7-8 de 5 minutes, le fait, et le marque comme favori. Le lendemain, comme son journal indique une anxiété élevée, la plateforme lui suggère cet exercice en page d'accueil.

### 4. Groupes de Soutien

Les utilisateurs peuvent rejoindre des groupes thématiques pour échanger avec d'autres personnes vivant des situations similaires :

**Caractéristiques des groupes :**
- Thématique définie (anxiété sociale, deuil, burnout, parentalité, TDAH...)
- Public ou privé (sur invitation/validation)
- Règles de communauté affichées
- Modérateur(s) désigné(s)

**Fonctionnalités de groupe :**
- Fil de discussion (posts + commentaires)
- Événements de groupe (rencontres virtuelles, défis collectifs)
- Liste des membres (selon paramètres de confidentialité)
- Système de signalement de contenu

**Comportement attendu :**
> Julie souffre d'anxiété sociale. Elle trouve le groupe "Apprivoiser l'anxiété sociale" (45 membres, modéré par un psychologue vérifié). Elle demande à rejoindre. Une fois acceptée, elle peut lire les discussions, poste son premier message "Bonjour, nouvelle ici...", et voit qu'un événement "Café virtuel" est prévu samedi.

### 5. Messagerie Privée

Les utilisateurs peuvent communiquer de manière privée selon leurs paramètres :

**Options de confidentialité :**
- Personne ne peut me contacter
- Seuls les membres de mes groupes peuvent me contacter
- Tout le monde peut me contacter

**Fonctionnalités :**
- Conversations privées
- Indicateur de lecture
- Possibilité de bloquer un utilisateur

**Comportement attendu :**
> Dans le groupe anxiété sociale, Julie lit un témoignage de Marc qui lui parle. Elle clique sur son profil, voit qu'il accepte les messages des membres de groupe, et lui envoie : "Merci pour ton partage, ça m'a touché". Marc répond le lendemain.

### 6. Événements et Défis

**Événements de groupe :**
- Créés par les modérateurs ou professionnels
- Date, heure, description, lien visio (optionnel)
- Liste des participants inscrits
- Rappels avant l'événement

**Défis collectifs :**
- Objectifs sur une durée définie (7 jours de méditation, 30 jours de gratitude)
- Suivi de progression individuel
- Classement ou statistiques de groupe (anonymisées)

**Comportement attendu :**
> Le groupe "Pleine conscience" lance un défi "21 jours de méditation". Sophie s'inscrit. Chaque jour, elle peut cocher sa méditation faite. Elle voit que 78% du groupe a médité aujourd'hui. À la fin, elle reçoit un badge "21 jours de pleine conscience".

### 7. Profils et Confidentialité

Chaque utilisateur contrôle ce qui est visible :

**Paramètres de profil :**
- Pseudonyme ou vrai nom
- Avatar
- Bio courte
- Groupes visibles ou non
- Statistiques de participation (optionnel)

**Niveaux de visibilité :**
- Profil public (visible par tous les membres)
- Profil groupe (visible seulement dans les groupes partagés)
- Profil privé (invisible, participation anonyme aux groupes)

**Comportement attendu :**
> Thomas utilise un pseudonyme "Tom_mtl" et garde son profil en mode "groupe seulement". Quand il poste dans le groupe burnout, les autres voient son pseudo et avatar, mais ne peuvent pas voir ses autres groupes ni le contacter directement (il a désactivé la messagerie).

### 8. Système de Badges et Gamification Bienveillante

Pour encourager les bonnes habitudes sans créer de pression :

**Types de badges :**
- Régularité du journal (7 jours, 30 jours, 100 jours)
- Participation aux groupes (premier post, soutien apporté)
- Exercices complétés (première méditation, 10 exercices)
- Défis réussis

**Comportement attendu :**
> Après 7 jours consécutifs de journal, Sophie reçoit le badge "Une semaine de conscience". Le badge s'affiche discrètement sur son profil. Elle peut choisir de le masquer si elle préfère.

### 9. Tableau de Bord Personnel

Vue centralisée de l'activité :
- Résumé de la semaine (humeur moyenne, tendance)
- Suggestion du jour (ressource ou exercice personnalisé)
- Prochains événements des groupes
- Notifications récentes
- Accès rapide au journal

### 10. Annuaire de Professionnels (si implémenté)

Liste de professionnels vérifiés avec :
- Spécialité (psychologue, travailleur social, etc.)
- Approches (TCC, pleine conscience, etc.)
- Disponibilités et coordonnées
- Avis des utilisateurs (optionnel)

### 11. Administration

**Dashboard admin :**
- Statistiques d'utilisation (anonymisées)
- Validation des comptes professionnels
- Gestion des signalements
- Création de ressources officielles

---

## 🔒 Considérations de Confidentialité

Ce sujet implique des données sensibles. Votre conception doit refléter cette réalité :

- Les données du journal sont strictement privées (jamais partagées)
- Les statistiques globales doivent être anonymisées
- L'utilisateur doit pouvoir exporter ou supprimer ses données
- Les communications sur la santé mentale doivent être traitées avec respect

---

## 📐 Règles Métier Importantes

### Entrées de Journal
- Une seule entrée par jour (modifiable jusqu'à minuit)
- Les données passées ne peuvent plus être modifiées (intégrité du suivi)
- Option de noter plusieurs fois par jour → moyenne de la journée

### Groupes
- Un utilisateur peut rejoindre plusieurs groupes
- Un groupe privé nécessite l'approbation d'un modérateur
- Le créateur d'un groupe en devient automatiquement modérateur
- Un groupe doit avoir au moins un modérateur actif

### Contenu Sensible
- Système de signalement avec catégories (inapproprié, spam, inquiétant)
- Les contenus signalés comme "inquiétants" (risque suicidaire) déclenchent une alerte admin
- Ressources d'aide d'urgence toujours visibles (numéro de crise, etc.)

---

## 🎨 Exigences d'Interface

### Pages Minimum Attendues

1. **Accueil** — Présentation, aperçu des groupes publics, accès ressources
2. **Inscription / Connexion** — Formulaires sécurisés
3. **Tableau de bord** — Hub personnel avec résumé et suggestions
4. **Journal** — Formulaire d'entrée + historique + graphiques
5. **Mes tendances** — Analyses et visualisations détaillées
6. **Ressources** — Bibliothèque avec filtres et recherche
7. **Groupes** — Liste, recherche, mes groupes
8. **Détail groupe** — Fil de discussion, membres, événements
9. **Profil** — Mon profil + paramètres de confidentialité
10. **Messagerie** — Conversations privées
11. **Administration** — Stats, validation, modération

### Expérience Utilisateur

- Ton bienveillant et non-jugeant dans tous les textes
- Interface apaisante (couleurs douces, espaces aérés)
- Ressources d'aide d'urgence accessibles depuis toute page
- Messages d'encouragement contextuels

---

## ⭐ Fonctionnalités Bonus

| Bonus | Points | Description |
|-------|--------|-------------|
| Rappels personnalisables | +5 | Notifications pour le journal quotidien |
| Mode hors-ligne | +10 | Journal accessible sans connexion |
| Profils professionnels | +15 | Annuaire avec vérification |
| Méditations guidées | +10 | Lecteur audio intégré |
| Export des données | +5 | PDF/CSV du journal et statistiques |
| Thème adaptatif | +5 | Couleurs selon l'heure ou l'humeur |
| Défis gamifiés | +10 | Système complet de défis collectifs |
| Chat temps réel | +15 | Messages instantanés avec WebSocket |

---

## 📝 Exemples de Scénarios de Test

### Scénario 1 : Première semaine d'utilisation
> Léa s'inscrit avec un pseudonyme. Elle configure son profil en mode privé. Pendant 7 jours, elle remplit son journal chaque soir. Le 8ème jour, elle consulte ses tendances et découvre que son humeur est meilleure le week-end. Elle reçoit le badge "7 jours de conscience".

### Scénario 2 : Rejoindre un groupe et participer
> Marc cherche des groupes sur le burnout. Il trouve "Rebondir après un burnout" (groupe privé, 30 membres). Il demande à rejoindre en écrivant une courte présentation. Le modérateur accepte. Marc lit les discussions récentes, puis poste son témoignage. Deux membres répondent avec du soutien.

### Scénario 3 : Trouver une ressource pertinente
> Après une nuit difficile, Thomas note un sommeil 1/5 dans son journal. En page d'accueil, la plateforme lui suggère l'article "Hygiène du sommeil : les bases" et l'exercice "Body scan pour s'endormir". Il lit l'article et le met en favoris.

### Scénario 4 : Administration et modération
> Un utilisateur signale un message comme "inquiétant" dans un groupe. L'admin voit l'alerte en priorité, lit le message (pensées sombres), contacte l'auteur en privé avec les ressources d'aide d'urgence, et informe le modérateur du groupe.

---
---

# 📚 Sujet 3 : LearnHub — Plateforme d'Apprentissage Collaboratif

## Contexte et Problématique

L'apprentissage en ligne a explosé, mais la plupart des plateformes restent centrées sur la consommation passive de contenu. Les études montrent que l'apprentissage actif (enseigner, discuter, pratiquer) est 6 fois plus efficace que la simple lecture ou visionnage.

Une startup EdTech vous mandate pour créer **LearnHub**, une plateforme où les utilisateurs sont à la fois apprenants et enseignants. Chacun peut créer des parcours d'apprentissage, suivre ceux des autres, et progresser ensemble grâce à un système de mentorat et de groupes d'étude.

## Objectif

Concevoir et développer une plateforme web d'apprentissage collaboratif permettant de créer et suivre des parcours structurés, de progresser avec des exercices et quiz, d'obtenir de l'aide de la communauté, et de mentorer d'autres apprenants.

---

## 👥 Acteurs du Système

### Visiteur (non connecté)
- Peut explorer le catalogue de parcours (aperçu)
- Peut voir les profils publics des créateurs populaires
- Peut s'inscrire ou se connecter

### Apprenant
- S'inscrit à des parcours et progresse
- Complète des modules, exercices et quiz
- Pose des questions et participe aux discussions
- Rejoint des groupes d'étude
- Peut devenir mentor après avoir complété un parcours

### Créateur
- Tout apprenant peut créer des parcours
- Structure son contenu en modules et leçons
- Crée des exercices et quiz d'évaluation
- Suit les statistiques de son parcours
- Répond aux questions des apprenants

### Mentor
- Utilisateur ayant complété un parcours avec succès
- Peut être assigné à des apprenants pour du soutien
- Répond aux questions dans son domaine d'expertise
- Gagne des points de réputation

### Administrateur
- Valide les parcours avant publication (optionnel)
- Modère les contenus signalés
- Gère les catégories et tags
- Accède aux statistiques de la plateforme

---

## 📱 Fonctionnalités Détaillées

### 1. Création de Parcours

Un créateur peut concevoir un parcours d'apprentissage complet :

**Structure d'un parcours :**
- Titre, description, image de couverture
- Catégorie principale et tags
- Niveau de difficulté (débutant, intermédiaire, avancé)
- Durée estimée
- Prérequis (autres parcours recommandés)
- Public cible

**Organisation du contenu :**
- Parcours → Modules → Leçons
- Chaque module représente un chapitre ou thème
- Chaque leçon est une unité d'apprentissage

**Types de contenus dans une leçon :**
- Texte riche (markdown ou éditeur)
- Liens vers des ressources externes
- Exercices pratiques
- Quiz d'évaluation

**Comportement attendu :**
> Marie, développeuse senior, crée le parcours "JavaScript de zéro à héros". Elle le structure en 5 modules : Fondamentaux, DOM, Async, ES6+, Projet Final. Le module "Fondamentaux" contient 8 leçons (Variables, Types, Conditions, Boucles...). Chaque leçon a du contenu texte, 2-3 exercices pratiques, et un mini-quiz de 5 questions.

### 2. Exercices et Quiz

**Types d'exercices :**
- Questions à choix multiples (une ou plusieurs réponses)
- Questions vrai/faux
- Questions à réponse courte (vérification automatique ou manuelle)
- Exercices de code (si vous implémentez un éditeur)
- Exercices de mise en ordre
- Exercices d'association

**Configuration des exercices :**
- Points attribués
- Feedback pour bonne/mauvaise réponse
- Tentatives autorisées
- Indices disponibles (coût en points)

**Comportement attendu :**
> À la fin de la leçon "Variables", l'apprenant trouve 3 exercices : un QCM sur les types de variables (5 points), un vrai/faux sur le hoisting (3 points), et une question ouverte "Expliquez la différence entre let et const" (10 points, correction manuelle).

### 3. Progression et Gamification

**Suivi de progression :**
- Pourcentage de complétion par parcours
- Modules débloqués / verrouillés
- Points accumulés
- Temps passé sur la plateforme

**Système de niveaux :**
- XP gagnés en complétant des leçons et exercices
- Niveaux débloqués (1-100 par exemple)
- Titres associés aux niveaux

**Badges et récompenses :**
- Complétion de parcours
- Séries de jours d'apprentissage (streak)
- Premier parcours créé
- Premier mentorat
- Participation communautaire

**Classements :**
- Top apprenants de la semaine/mois
- Top créateurs (par nombre d'inscrits)
- Top mentors (par réputation)

**Comportement attendu :**
> Thomas complète la leçon "Boucles" et gagne 50 XP. Sa barre de progression du module passe à 60%. Il débouque le badge "5 jours consécutifs" pour son streak. Dans le classement hebdomadaire des apprenants JavaScript, il est 23ème.

### 4. Système de Mentorat

**Devenir mentor :**
- Compléter un parcours avec un score minimum (ex: 80%)
- S'inscrire comme mentor pour ce parcours
- Profil mentor avec statistiques et avis

**Assignation mentor-apprenant :**
- L'apprenant peut demander un mentor pour un parcours
- Le système propose des mentors disponibles
- Le mentor accepte ou refuse
- Relation limitée dans le temps ou le nombre de questions

**Interactions :**
- Questions privées au mentor
- Sessions de mentorat (appel vidéo planifié)
- Feedback et notation mutuelle après la relation

**Comportement attendu :**
> Julie termine "JavaScript de zéro" avec 92%. Elle devient éligible comme mentor et active cette option. Marc débute le même parcours et demande un mentor. Julie apparaît dans la liste (4.8/5, 12 apprenants mentorés). Marc la choisit. Elle accepte et ils peuvent maintenant échanger directement.

### 5. Groupes d'Étude

Les apprenants peuvent former des groupes pour progresser ensemble :

**Caractéristiques :**
- Nom, description, parcours associé (optionnel)
- Public ou privé
- Taille maximum
- Objectifs collectifs

**Fonctionnalités de groupe :**
- Fil de discussion
- Partage de ressources
- Sessions d'étude planifiées
- Défis de groupe (terminer X leçons cette semaine)
- Tableau de progression des membres

**Comportement attendu :**
> Marc crée le groupe "JS Warriors" pour le parcours JavaScript, limité à 10 personnes. 6 personnes rejoignent. Ils se fixent l'objectif de terminer le module "DOM" avant dimanche. Le tableau montre que 4/6 membres ont atteint l'objectif. Marc planifie une session d'étude Zoom pour samedi.

### 6. Forum de Questions

Chaque parcours a son espace de discussion :

**Organisation :**
- Questions par leçon ou par module
- Tags pour catégoriser (bug, concept, exercice)
- Tri par date, popularité, non résolues

**Fonctionnalités :**
- Poser une question avec titre et description
- Répondre aux questions
- Voter pour les meilleures réponses
- Marquer une réponse comme acceptée
- Système de réputation (karma) basé sur les votes

**Comportement attendu :**
> Thomas est bloqué sur un exercice du module Async. Il poste une question dans le forum du parcours, catégorie "Exercice", module "Async". Julie (mentor) voit la question, répond avec une explication détaillée. Thomas marque la réponse comme acceptée. Julie gagne 10 points de réputation.

### 7. Tableau de Bord Apprenant

Vue personnalisée de l'activité :
- Parcours en cours avec progression
- Prochaines leçons recommandées
- Streak actuel et objectifs quotidiens
- Notifications (réponses, groupe, mentor)
- Statistiques (temps cette semaine, XP gagnés)

### 8. Tableau de Bord Créateur

Vue spécifique pour les créateurs de contenu :
- Liste des parcours créés
- Statistiques par parcours (inscrits, complétion, notes)
- Questions en attente de réponse
- Revenus (si monétisation implémentée)

### 9. Système d'Avis et Notes

**Notes des parcours :**
- Note sur 5 étoiles après complétion
- Commentaire textuel
- Critères détaillés (clarté, exercices, progression)

**Notes des mentors :**
- Note après la relation de mentorat
- Commentaire sur l'expérience

**Impact des notes :**
- Classement des parcours dans les recherches
- Badge "Parcours populaire" au-dessus d'un certain seuil
- Visibilité dans les recommandations

### 10. Recherche et Découverte

**Recherche de parcours :**
- Par mot-clé
- Par catégorie (programmation, design, langues, etc.)
- Par niveau
- Par durée
- Par note moyenne
- Par popularité

**Recommandations personnalisées :**
- Basées sur les parcours suivis
- Basées sur les catégories préférées
- "Les apprenants de X ont aussi suivi Y"

### 11. Administration

**Dashboard admin :**
- Statistiques globales (utilisateurs, parcours, complétion)
- Parcours en attente de validation
- Signalements de contenu
- Gestion des catégories et tags
- Utilisateurs signalés ou problématiques

---

## 📐 Règles Métier Importantes

### Progression dans un Parcours
- Les leçons peuvent être verrouillées (ordre imposé) ou libres
- Un module est complet quand toutes ses leçons sont terminées
- Une leçon est terminée quand le contenu est lu ET les exercices faits (score minimum)
- Le score minimum pour valider peut être configuré par le créateur

### Système de Points et XP
- Complétion d'une leçon : 10-50 XP selon durée
- Exercice réussi : 5-20 XP selon difficulté
- Quiz parfait : bonus XP
- Aide sur le forum : 5 XP par réponse acceptée
- Mentorat : 20 XP par apprenant aidé

### Mentorat
- Un mentor ne peut pas avoir plus de X apprenants actifs (ex: 5)
- Une relation de mentorat a une durée maximum (ex: 3 mois)
- L'apprenant peut changer de mentor une fois

### Publication de Parcours
- Un parcours doit avoir minimum 1 module et 3 leçons
- Les exercices sont optionnels mais valorisés
- Le créateur peut mettre à jour son parcours (versioning optionnel)
- Suppression : seulement si aucun apprenant actif

---

## 🎨 Exigences d'Interface

### Pages Minimum Attendues

1. **Accueil** — Parcours populaires, catégories, recherche
2. **Inscription / Connexion** — Formulaires avec validation
3. **Catalogue** — Recherche avancée, filtres, liste de parcours
4. **Détail Parcours** — Description, modules, avis, bouton s'inscrire
5. **Apprentissage** — Vue leçon avec contenu, exercices, navigation
6. **Tableau de bord apprenant** — Progression, stats, notifications
7. **Créer un parcours** — Éditeur complet avec aperçu
8. **Tableau de bord créateur** — Mes parcours, statistiques
9. **Forum** — Questions, réponses, recherche
10. **Groupe d'étude** — Discussion, membres, événements
11. **Profil** — Public (réalisations) et paramètres
12. **Mentorat** — Recherche de mentor, mes mentors/apprenants
13. **Administration** — Stats, validation, modération

### Expérience Utilisateur

- Progression visible et motivante
- Navigation fluide entre les leçons
- Exercices interactifs avec feedback immédiat
- Indicateurs de streak et objectifs

---

## ⭐ Fonctionnalités Bonus

| Bonus | Points | Description |
|-------|--------|-------------|
| Éditeur de code | +20 | Exercices de code avec exécution |
| Certificats | +10 | PDF généré à la complétion |
| Mode sombre | +3 | Thème alternatif |
| Export progression | +5 | PDF/JSON du parcours de l'apprenant |
| Notifications push | +10 | Rappels de streak, réponses |
| Sessions live | +15 | Intégration visio pour groupes |
| Monétisation | +15 | Parcours payants avec Stripe |
| App mobile | +20 | PWA installable |
| Parcours collaboratifs | +10 | Plusieurs créateurs par parcours |
| IA d'aide | +15 | Suggestions basées sur les erreurs |

---

## 📝 Exemples de Scénarios de Test

### Scénario 1 : Créer et publier un parcours
> Marie crée "Python pour débutants" : 4 modules, 20 leçons, 50 exercices. Elle configure que les modules doivent être faits dans l'ordre, avec un score minimum de 70% pour débloquer le suivant. Elle publie. Le parcours apparaît dans le catalogue après validation.

### Scénario 2 : Suivre un parcours complet
> Thomas s'inscrit au parcours de Marie. Il commence le module 1, lit les leçons, fait les exercices (85% de réussite), débloque le module 2. Après 3 semaines, il termine avec 82% global. Il peut maintenant devenir mentor et laisser un avis.

### Scénario 3 : Système de mentorat
> Julie a terminé "Python débutants" avec 95%. Elle s'inscrit comme mentor. Marc débute le parcours et demande un mentor. Il trouve Julie (4.9/5, 8 apprenants aidés), lui envoie une demande. Julie accepte. Marc peut maintenant lui poser des questions directement quand il bloque.

### Scénario 4 : Groupe d'étude
> Marc crée "Python Study Group" limité à 8 personnes. 5 personnes rejoignent, toutes sur le même parcours. Le groupe se fixe comme objectif de finir le module 3 avant vendredi. Ils discutent dans le fil, partagent des ressources, et 4/5 atteignent l'objectif. Le groupe gagne un badge collectif.

### Scénario 5 : Forum et réputation
> Thomas pose une question sur les list comprehensions. Julie voit la question depuis son dashboard mentor, répond avec un exemple détaillé. Thomas marque comme acceptée. Julie gagne 10 points de réputation et apparaît maintenant dans le top 10 des contributeurs Python.

---
---

# 📌 Annexes Communes

## Conseils pour la Conception de Base de Données

- Réfléchissez aux relations avant de coder (1-N, N-N)
- Identifiez les index nécessaires pour les recherches fréquentes
- Pensez à la soft-delete pour les données sensibles
- Gérez les timestamps (createdAt, updatedAt) systématiquement
- Anticipez la pagination dans votre schéma

## Conseils pour l'API

- Adoptez une convention de nommage cohérente
- Documentez vos endpoints (au minimum dans le README)
- Utilisez les codes HTTP appropriés
- Validez toutes les entrées côté serveur
- Structurez vos erreurs de manière uniforme

## Conseils pour le Frontend

- Gérez l'état d'authentification globalement (Context ou autre)
- Implémentez des loading states pour l'UX
- Validez les formulaires avant soumission
- Gérez les erreurs API gracieusement
- Pensez mobile-first

## Gestion du Temps (24h)

| Phase | Durée | Activités |
|-------|-------|-----------|
| **Conception** | 2-3h | Schéma BDD, architecture API, wireframes |
| **Setup** | 1h | Init projets, config Prisma, connexion Neon |
| **Backend Auth** | 2-3h | Register, login, JWT, middleware |
| **Backend Core** | 4-5h | Endpoints principaux du sujet |
| **Frontend Auth** | 2h | Pages login/register, context auth |
| **Frontend Core** | 5-6h | Pages principales, composants |
| **Intégration** | 2-3h | Connexion front-back, debug |
| **Polish** | 2h | UI, gestion d'erreurs, tests |
| **Documentation** | 1h | README, démo |

## Présentation Finale

Votre présentation de 10 minutes doit inclure :

1. **Introduction** (1 min) — Le problème résolu, votre approche
2. **Démo live** (5 min) — Parcours utilisateur complet
3. **Architecture** (2 min) — Schéma BDD, choix techniques
4. **Défis rencontrés** (1 min) — Problèmes et solutions
5. **Questions** (5 min) — Réponses au jury

---

## 🏆 Critères de Départage

En cas d'égalité, les critères suivants seront considérés :

1. Qualité de l'expérience utilisateur
2. Robustesse de la gestion d'erreurs
3. Originalité des solutions techniques
4. Qualité de la présentation
5. Bonus implémentés

---

**Bonne chance à toutes les équipes ! 🚀**

*"Le meilleur code est celui qui fonctionne et que les autres peuvent comprendre."*