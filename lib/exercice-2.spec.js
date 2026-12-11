// Exercice 2
// Nous allons sécuriser la fonction getBalAddressVersion()
// Elle vient de ban-plateforme (lib/util/get-bal-address-version.cjs), recopiée sans modification.

// Quand une commune publie sa Base Adresse Locale (BAL), la BAN lit chaque adresse pour en extraire les identifiants.
// Selon la version du format BAL, ces identifiants ne sont pas rangés au même endroit :
// - en 1.4 et 1.5, dans les champs idBanCommune, idBanToponyme et idBanAdresse
// - en 1.3, regroupés dans un seul champ uidAdresse, par exemple '@a:<uuid> @v:<uuid> @c:<uuid>'
// getBalAddressVersion() devine la version à partir des champs présents dans l'adresse.
// Si elle se trompe, la BAN cherche les identifiants au mauvais endroit et les perd pour toute la commune.
//
// Paramètre : une adresse BAL, par exemple {idBanCommune: 'c1', uidAdresse: '@a:...', toponyme: 'Rue de la Paix'}
// Elle renvoie une chaîne : '1.5', '1.4', '1.3' ou '1.x' (version inconnue)

// La fonction a été modifiée en février 2026 pour ajouter la BAL 1.5, et elle n'a aucun test.
// Elle n'a pas de bug connu : le but est d'écrire des tests de caractérisation,
// c'est-à-dire des tests qui figent son comportement actuel pour pouvoir la modifier plus tard sans crainte.
// Ici, les tests doivent donc être verts dès le départ.

// Pour exécuter seulement les tests de cet exercice : se mettre à la racine du projet puis exécuter la commande :
// yarn test exercice-2

// A faire

// 1 : Lire la fonction et écrire un test pour chacune des 4 versions qu'elle peut renvoyer
// 2 : Exécuter les tests et constater qu'ils sont verts
// 3 : Une adresse peut contenir plusieurs de ces champs à la fois : écrire des tests qui vérifient lequel l'emporte
//     (par exemple une adresse qui a à la fois idBanCommune et uidAdresse)
// 4 : Vérifier que les tests protègent vraiment la fonction : inverser l'ordre de deux « if » dans getBalAddressVersion(),
//     constater qu'au moins un test devient rouge, puis annuler la modification

// Partage en équipe

// 5 : La version 1.5 est détectée avec « toponyme !== undefined », les autres avec un simple « if (...) ».
//     Écrire des tests pour une adresse 1.3 (avec uidAdresse) qui contiendrait aussi toponyme: null, puis toponyme: ''.
//     Que renvoie la fonction ? Que se passerait-il pour les identifiants de cette adresse ?
// 6 : En discuter : est-ce un bug ou un comportement voulu ? Un test de caractérisation fige le comportement actuel, même discutable.
//     Si on décide de le changer, on modifie le test et la fonction ensemble, en connaissance de cause.
// Bonus : que se passe-t-il si on appelle getBalAddressVersion(null) ? Écrire un test qui fige ce comportement (indice : toThrow)

import {getBalAddressVersion} from './fonctions.js'

describe('Exercice 2 : getBalAddressVersion', () => {
  // Exemple de syntaxe : une adresse sans aucun des champs attendus est de version inconnue
  it('renvoie 1.x pour une adresse sans identifiant', () => {
    expect(getBalAddressVersion({})).toBe('1.x')
  })
})
