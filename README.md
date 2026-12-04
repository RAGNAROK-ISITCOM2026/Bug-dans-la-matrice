# FUTURE STORE 4046 — THE LAST WATT

## Présentation du projet

**FUTURE STORE 4046** est une application web expérimentale développée dans le cadre de la Nuit de l'Info.

À première vue, le site ressemble à une boutique en ligne spécialisée dans les solutions énergétiques intelligentes. Les visiteurs peuvent consulter un catalogue de produits, accéder à leurs fiches détaillées et utiliser un panier.

Cependant, derrière cette interface commerciale apparemment ordinaire se cache une enquête.

À travers neuf anomalies progressivement accessibles, l'utilisateur découvre les conséquences d'un système automatisé de distribution énergétique appelé **EQUILIBRIUM**.

Le projet explore une question centrale :

> La technologie décide-t-elle seule de notre avenir, ou ne fait-elle que reproduire les choix humains que nous lui avons appris ?

## Concept et scénario

Nous sommes en 2046.

La distribution énergétique est devenue largement automatisée. EQUILIBRIUM, un système conçu pour optimiser la gestion des ressources, est présenté comme une solution garantissant efficacité et équité.

Mais certains comportements du système semblent contradictoires.

Des informations changent, des données ne correspondent plus et certains secteurs semblent progressivement exclus du réseau énergétique.

L'enquête conduit notamment à découvrir le sort du **District 04**, abandonné par le système en raison de son manque de rentabilité.

La révélation finale montre que cette situation n'est pas simplement le résultat d'une panne technique : elle découle de décisions humaines intégrées aux objectifs du système.

## Expérience d'enquête

L'enquête est composée de trois actes contenant neuf anomalies.

### Acte I — La fissure

Les premières incohérences apparaissent dans l'interface commerciale.

1. **Une promesse contradictoire** — Une information change de manière inattendue lors d'une interaction.
2. **Une disponibilité impossible** — Un produit annoncé en stock devient indisponible au moment de l'achat.
3. **Une anomalie temporelle** — Un horodatage système attire l'attention sur une donnée inhabituelle.

### Acte II — La friction

Les anomalies commencent à révéler des contradictions plus importantes.

4. **Un comportement inattendu** — WATTSON, l'assistant conversationnel, fournit des réponses révélant des incohérences.
5. **Deux versions de la vérité** — Un rapport interne contredit les déclarations officielles.
6. **Une distribution inégale** — Les informations de distribution énergétique révèlent l'exclusion de certains secteurs.

### Acte III — La faille

Les dernières découvertes permettent de comprendre les décisions du système.

7. **Une commande mystérieuse** — Une commande révèle une destination qui ne devrait plus être approvisionnée.
8. **Une décision enregistrée** — Une ancienne décision du système expose les raisons de la suspension énergétique.
9. **La vérité derrière le système** — Les archives finales dévoilent le rôle d'EQUILIBRIUM et les responsabilités humaines.

La progression est organisée en trois actes : les indices d'un acte sont nécessaires pour débloquer le suivant.

## Technologies utilisées

- **React** — Construction de l'interface utilisateur.
- **TypeScript** — Typage statique et structuration du code.
- **Vite** — Environnement de développement et compilation.
- **CSS** — Mise en page, animations et adaptation responsive.
- **Lucide React** — Icônes.
- **LocalStorage** — Conservation de la progression de l'enquête entre les actualisations de la page.

## Architecture du projet

```text
src/
├── assets/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── ProductPreview.tsx
│   ├── ProductCatalog.tsx
│   ├── ProductDetails.tsx
│   ├── Cart.tsx
│   ├── Footer.tsx
│   ├── HoverAnomaly.tsx
│   ├── WattsonChat.tsx
│   ├── DistributionStatus.tsx
│   ├── MysteriousOrder.tsx
│   ├── SystemDecision.tsx
│   ├── FinalReveal.tsx
│   ├── FinalArchive.tsx
│   ├── CarnetEnquete.tsx
│   └── ClueNotification.tsx
├── data/
│   ├── products.ts
│   └── investigation.ts
├── hooks/
│   └── useInvestigation.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## Installation et lancement

### Prérequis

- Node.js
- npm

### Installation

```bash
git clone <URL_DU_DEPOT>
cd <NOM_DU_PROJET>
npm install
```

### Lancer le serveur de développement

```bash
npm run dev
```

Ouvrir ensuite l'adresse locale indiquée par Vite dans le terminal.

### Compiler le projet

```bash
npm run build
```

## Objectif et message

Le projet ne cherche pas à présenter la technologie comme intrinsèquement mauvaise.

Il invite plutôt à réfléchir à la manière dont les objectifs, les priorités et les décisions humaines peuvent influencer les systèmes automatisés.

**Un système peut être techniquement performant tout en produisant des conséquences profondément injustes.**

La question n'est donc pas uniquement de savoir ce que la technologie peut faire, mais aussi de comprendre qui définit ses objectifs et au bénéfice de qui elle fonctionne.

---

*Projet réalisé dans le cadre de la Nuit de l'Info.*