# Atelier tests automatiques

Petit projet d'entraînement pour apprendre à écrire des tests. L'environnement est proche de celui de [ban-plateforme](https://github.com/BaseAdresseNationale/ban-plateforme) : Node 24, Jest 29 en ESM, même commande pour lancer les tests et même lint.

## Installation

Il faut deux outils :

- **Node 24** : n'importe quelle version 24.x. 
- **Yarn 1.22.22**, comme sur ban-plateforme.

Commencer par regarder si Node est déjà installé :

```bash
node -v
```

Si la commande affiche `v24.` suivi de n'importe quels chiffres, passer directement à l'[étape 2](#2-yarn). Sinon, installer Node 24 en suivant la section de votre système.

### 1. Installer Node 24

#### Linux

**Option A : fnm (recommandée, sans `sudo`).** [fnm](https://github.com/Schniz/fnm) installe Node dans votre dossier personnel et lit le fichier `.nvmrc` du projet. Il a besoin de `curl` et `unzip`.

```bash
curl -fsSL https://fnm.vercel.app/install | bash
```

Fermer puis rouvrir le terminal, aller dans le dossier du projet, puis :

```bash
fnm install
```

```bash
fnm use
```

**Option B : paquet système, avec NodeSource.** Ne pas utiliser le paquet `nodejs` fourni par défaut par la distribution : il est souvent trop ancien.

Debian, Ubuntu et dérivées :

```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
```

```bash
sudo apt-get install -y nodejs
```

Fedora, RHEL et dérivées :

```bash
curl -fsSL https://rpm.nodesource.com/setup_24.x | sudo bash -
```

```bash
sudo dnf install -y nodejs
```

#### Windows

Télécharger l'installeur sur **https://nodejs.org/dist/latest-v24.x/** : le fichier `node-v24.….-x64.msi` (ou `-arm64.msi` sur un PC ARM). Le lancer en gardant les options par défaut, puis **ouvrir un nouveau terminal** (PowerShell ou Git Bash) pour que la commande `node` soit trouvée.

Toutes les commandes de ce README fonctionnent dans PowerShell comme dans Git Bash. Le script `yarn test` utilise `cross-env` justement pour marcher aussi sous Windows.

#### macOS

```bash
brew install node@24
```

`node@24` n'est pas mis dans le PATH automatiquement (Homebrew le marque « keg-only »). Pour qu'il devienne le `node` par défaut :

```bash
brew link --overwrite --force node@24
```

#### Vous avez déjà nvm, fnm ou nvm-windows

- nvm ou fnm : `nvm install` ou `fnm install` dans le dossier du projet, qui lisent le fichier `.nvmrc`.
- nvm-windows ne lit pas `.nvmrc` : `nvm install 24`, puis `nvm use 24`.

### 2. Yarn

Node 24 est livré avec Corepack, qui fournit automatiquement la version de yarn indiquée dans `package.json` :

```bash
corepack enable
```

Si la commande échoue faute de droits :

- **Linux**, avec Node installé par NodeSource : `sudo corepack enable`. Avec fnm, ce n'est pas nécessaire.
- **Windows** : relancer la commande dans un terminal ouvert « en tant qu'administrateur ».
- **Partout**, en dernier recours : préfixer chaque commande par `corepack` (par exemple `corepack yarn test`), ou installer yarn avec `npm install -g yarn@1.22.22`.

Sous Windows, si PowerShell répond que « l'exécution de scripts est désactivée sur ce système », autoriser les scripts pour votre utilisateur uniquement :

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

### 3. Dépendances

Dans le dossier du projet :

```bash
yarn
```

### 4. Vérifier que tout marche

```bash
yarn test
```

On doit voir `Test Suites: 3 passed`. Les avertissements `ExperimentalWarning: VM Modules` sont normaux : ils viennent du support ESM de Jest, et on les a aussi sur ban-plateforme.

```bash
yarn lint
```

Ne doit afficher aucune erreur.


## Organisation

```
lib/
  fonctions.js          les fonctions à tester
  simple-demo.spec.js   démo minimaliste : une fonction et son test dans un seul fichier
  exercice-1.spec.js    exercice 1 : corriger estCodeInsee (énoncé en tête du fichier)
  exercice-2.spec.js    exercice 2 : sécuriser getBalAddressVersion (énoncé en tête du fichier)
```

Comme dans ban-plateforme, les tests sont rangés à côté du code et se terminent par `.spec.js`.

## Commandes utiles

| Commande | Effet |
| --- | --- |
| `yarn test` | Lance tous les tests |
| `yarn test exercice-1` | Lance seulement les fichiers dont le nom contient `exercice-1` |
| `yarn test -t "nom du test"` | Lance seulement les tests dont le nom correspond |
| `yarn test --watchAll` | Relance les tests à chaque modification |
| `yarn test --coverage` | Affiche la couverture de code |
| `yarn lint` | Vérifie le style du code (xo, comme en CI sur ban-plateforme) |
