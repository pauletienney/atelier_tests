// Fonctions étudiées pendant l'atelier.
// Chaque exercice (lib/exercice-N.spec.js) importe d'ici ce qu'il teste.

// Exercice 1
// Nous allons débugguer la fonction estCodeInsee()
// Elle est inspirée de regexIsCodeInsee dans ban-plateforme

// L'API s'en sert pour valider le paramètre :cog avant de chercher la commune.
// La fonction a quelques problèmes :
// - elle refuse à tort les collectivités d'outre-mer comme Saint-Barthélémy (97701) ou Wallis-et-Futuna (98611)
// - elle accepte à tort des codes commençant par 20

// Pour executer les tests : se mettre à la racine du site puis exécuter la commande :
// yarn test

// A faire

// 1 : Ecrire un test vérifiant si les codes d'outre-mer sont bien reconnus comme valides
// 2 : Executer ce test et constater qu'il est rouge (ça equivaut à reproduire le bug)
// 3 : Corriger la fonction estCodeInsee() pour prendre en compte les territoires d'outre-mer
// 4 : Exécuter le test et constater si il passe ou non
// Corriger la fonction jusqu'à ce que tous les tests passent

// Partage en équipe

// 5 : Ecrire un test vérifiant qu'un code commencant par 20 n'est pas reconnu comme valide
// 6 : Executer ce test et constater qu'il est rouge
// 7 : Corriger la fonction estCodeInsee() pour considérer un code commençant par 20 comme non valide
// 8 : Exécuter le test et constater si il passe ou non
// Corriger la fonction jusqu'à ce que tous les tests passent

import {estCodeInsee} from './fonctions.js'

describe('Exercice 1 : estCodeInsee', () => {
  // Exemple de syntaxe : on vérifie que le code 75056 est bien considéré comme valide par estCodeInsee
  it('accepte un code INSEE de métropole', () => {
    expect(estCodeInsee('75056')).toBe(true)
  })
})
