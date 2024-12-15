# Service de Détection

 - Temps de réalisation: 16 heures
 - Marche uniquement sur le Mainnet ETH => Chain ID : 1
 - La Barre de recherche dans le dashboard (ne marche pas)

Les clés de supabase:
```env
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50anh1cGViZHlzY3hpanhlb21wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzQxMzgwOTIsImV4cCI6MjA0OTcxNDA5Mn0.llEoUyyBoti5ZkcOj3HGi-PmQ9Ds__M01ByMU6C_Fzg
SUPABASE_URL=https://ntjxupebdyscxijxeomp.supabase.co
```

## Description
Ce projet est un service de détection basé sur deux composants principaux :
- **API**: Développée avec NestJS, elle utilise Supabase, Alchemy et ethers.js pour analyser et traiter les données blockchain.
- **App**: Une interface utilisateur réalisée avec Next.js et Redux pour interagir avec l'API.

Ce projet utilise Docker pour un environnement de développement simplifié. **Note : Ce n'est pas un environnement de production.**

---

## 1. Instructions de Configuration et d'Exécution

### Configuration
1. Clonez le dépôt :
   ```bash
   git clone https://github.com/votre-repo/detector-service.git
   cd detector-service
   ```
2. Configurez les variables d'environnement :

    Copiez le fichier .env.example en .env :

    ```bash
    cp .env.example .env
    ```

    Complétez les informations nécessaires dans .env, comme les clés API, les configurations de Supabase, etc.

4. Assurez-vous que Docker et Docker Compose sont installés sur votre machine :
    - [Installation de Docker](https://docs.docker.com/engine/install)
    - [Installation de Docker Compose](https://docs.docker.com/compose/install/standalone/)

---

### Lancement
1. Construisez les conteneurs :

`docker compose build`

2. Lancez les conteneurs :

`docker compose up -d` detach pour ne pas avoir les logs.
`docker compose logs -f <container>` pour avoir les logs en temps réel.

3. Accédez aux services :

    - Frontend (Next.js) : http://localhost:3000
    - Backend (NestJS) : http://localhost:3100 (modifiable dans l'env avec `API_PORT=3100`



## 2. Instructions de Configuration et d'Exécution
### 1. Analyse de la Détection
  Le service de détection utilise 3 critères principaux pour évaluer les transactions et détecter des activités suspectes. Ces critères sont scorés sur une échelle de 0 (faible) à 6 (critique) :
  - Je fais le scoring sur trois facteur d'une attack Flash Loan comment celle d'Euler.
     - (1) Les logs : les transactions son génralement composé de moins d'une dixaines de logs (TransactionReceipt>Logs)
        - Donc plus y'en plus un contract a intérager avec d'autre. (Ce qui peu être problèmatique, pas forcément)
        - Les transaction en moyen son en dessous des 10 logs
     - (2) Les Transfere de fonds excessif
        - Pour le principe de cette exploit c'est de transferer des sommes énormes en millions
     - (3) Les Topics des Events les exploits ou il y a un problème contient quelque fonction d'un contract FlashLoan:
        - Borrow
        - FlashLoan
        - Repay
        - RequestRepay
        - Et Beaucoup de Transfere (enormément)

  - Analyse du nombre de logs des transactions :
      - Chaque transaction est évaluée en fonction du nombre de logs générés.
      - Plus il y a de logs, plus le score est élevé :
          - 0 : Faible
          - 2 : Modéré
          - 4 : Élevé
          - 6 : Critique

    Analyse des transferts financiers importants :
        Les transactions affichant un transfert énorme (en millions) sont scorées.
        Le score augmente en fonction de la somme transférée.

    Analyse des topics spécifiques dans les logs :
        Les fonctions telles que Borrow, FlashLoan, et Repay sont recherchées.
        Si ces fonctions sont présentes en grand nombre, un score est attribué en conséquence.

### 2. Pourquoi 3 critères ?

L'utilisation de ces 3 critères permet de couvrir des scénarios variés pour détecter des activités suspectes.

Ils sont complémentaires pour analyser à la fois :
  - La complexité des transactions via les logs.
  - Le volume financier transféré.
  - Les types d'opérations sensibles, comme les prêts instantanés.


### 3. Le Score total

  Les trois critères une fois additionner donner une sommes exemple:
    - Logs: 4
    - Transfers: 2
    - Events: 6
    - Total: 12 mais on doit la remettre sur 6 pour que ce soit plus cohérent.
  Total = 12 / 3 = 4
  - 3 est le nombre de facteur de score ici on a Logs, Transfers, Events donc 3
  donc cette transaction aura un niveau `Élevé`

Si un transaction et entre
  - 0 & 2 => Pas de suspition
  - 2 & 4 => Potentiellement frauduleux
  - 4 & 6 => Dangereux
  - 6 => Critics

Exemple:
  ```typescript
    export const getScoreLevel = (
      value: number,
      levels: [number, number, number],
    ): ScoringEnum => {
      if (value <= levels[0]) return ScoringEnum.NO_SUSPICIOUS;
      if (value < levels[1]) return ScoringEnum.SUSPICIOUS;
      if (value < levels[2]) return ScoringEnum.DANGEROUS;
      return ScoringEnum.CRITICAL;
    };
  ```

---

## 3. Prochaines Étapes

  Si plus de temps était disponible, voici quelques améliorations possibles :

  - Ajout de nouvelles règles pour détecter des comportements encore plus spécifiques (Verifier les hausse / chute de prix de certains token, Date de création des contract avant une attack, Date de création de wallet...).
  - Amélioration des performances en optimisant le traitement des données blockchain (System de thread avec des queues pour traiter les transactions par paquet de 10 ou X).
  - Intégration d'un tableau de bord pour visualiser les données détectées en temps réel (Utilisation de WebSocket d'eth pour analyser les blocks qui vienne d'être créer).
  - Tests de charge pour évaluer la robustesse du service à grande échelle.


## 4. Outils Utilisés
### Alchemy

Pourquoi ? :
     - Gratuit pour démarrer et simple à configurer.
     - Fournit toutes les fonctionnalités nécessaires pour accéder aux données de blocs et transactions blockchain.
     - Propose un dashboard intuitif pour gérer et monitorer les projets.

### ethers.js

Pourquoi ether.js et pas web3.js ? :
     - ethers.js offre une API plus légère et performante.
     - Contrairement à web3.js, ethers.js est exempt de problèmes de sécurité récents, comme la faille décrite [Web3.JS Backdoor in Solana](https://thehackernews.com/2024/12/researchers-uncover-backdoor-in-solanas.html)
     - Utils pour formater, convertir les données.

### Supabase

Pourquoi ? :
     - Permet de sauvegarder facilement les données d'analyse.
     - Offre une interface simple pour tester et gérer les données.
     - Possibilité de faire du temps réel
     - Implémentation rapide.
