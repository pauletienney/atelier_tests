// Exercice 2
// Nous allons sécuriser la fonction computeStatutFromRevisions()
// Elle vient de ban-plateforme (lib/api/alerts/statuts-communes.js), recopiée sans modification.

// Elle calcule le statut affiché pour chaque commune (vert, orange ou rouge) en comparant :
// - la révision de la BAL que la BAN a enregistrée (idRevisionStocke)
// - la révision courante publiée sur l'API de dépôt (dans revisions)
// - les alertes éventuelles sur cette révision (alertStatus)
//
// Paramètres :
// - idRevisionStocke : identifiant de la révision enregistrée, par exemple 'r1', ou null
// - revisions : liste des révisions de la commune, par exemple [{id: 'r1', isCurrent: true, publishedAt: '2026-12-11T10:00:00Z'}]
// - alertStatus : null, {status: 'error'} ou {status: 'warning'}
// Elle renvoie un objet {status, label}, par exemple {status: 'success', label: 'Valide'}

// Contrairement à l'exercice 1, la fonction n'a pas de bug connu.
// Mais elle n'a aucun test, alors qu'elle se trouve dans le module le plus souvent corrigé du repo (lib/api/alerts).
// Le but est d'écrire des tests de caractérisation : des tests qui figent son comportement actuel,
// pour pouvoir la modifier plus tard sans casser quelque chose sans s'en rendre compte.
// Ici, les tests doivent donc être verts dès le départ.

// Pour exécuter seulement les tests de cet exercice : se mettre à la racine du projet puis exécuter la commande :
// yarn test exercice-2

// A faire

// 1 : Lire la fonction et lister tous les résultats qu'elle peut renvoyer (il y en a 7, dont 2 « Erreur » pour des raisons différentes)
// 2 : Écrire un test par résultat, sauf « En cours » qu'on verra à l'étape 4, et vérifier qu'ils sont verts
// 3 : Vérifier que chaque test protège vraiment quelque chose : modifier volontairement la fonction
//     (inverser une condition, changer un label...), constater qu'au moins un test devient rouge, puis annuler la modification
// 4 : Le résultat « En cours » dépend de l'heure actuelle (Date.now()) : une révision publiée il y a moins d'une heure est « En cours ».
//     Écrire un test pour ce cas. Pourquoi un test qui utilise une date en dur ('2026-12-11T10:00:00Z') ne marchera pas demain ?
//     Pour le rendre fiable, figer l'heure pendant le test :
//       import {jest} from '@jest/globals'           (en haut du fichier)
//       jest.useFakeTimers()                         (au début du test, ou dans un beforeEach)
//       jest.setSystemTime(new Date('2026-12-11T12:00:00Z'))
//       jest.useRealTimers()                         (à la fin, ou dans un afterEach)
// 5 : Tester la limite d'une heure : publiée il y a 59 minutes, exactement 1 heure, 61 minutes. Que renvoie la fonction ?

// Partage en équipe

// 6 : Chercher des cas qui donnent un résultat surprenant, et écrire un test qui fige ce comportement. Quelques pistes :
//     - une révision publiée dans le futur
//     - une alerte en erreur sur une révision publiée il y a 10 minutes
//     - un identifiant stocké '42' (chaîne) et une révision courante d'id 42 (nombre)
// 7 : Pour chacun, en discuter : est-ce un bug ou un comportement voulu ? Un test de caractérisation fige le comportement actuel,
//     même discutable : si on décide de le changer, on modifie le test et la fonction ensemble, en connaissance de cause.
// Bonus : regrouper les tests de l'étape 2 dans un seul test paramétré avec it.each

import {computeStatutFromRevisions} from './fonctions.js'

describe('Exercice 2 : computeStatutFromRevisions', () => {
  // Exemple de syntaxe : la fonction renvoie un objet, on le compare donc avec toEqual (toBe compare les références, pas le contenu)
  it('renvoie un avertissement quand la commune n’a aucune révision', () => {
    expect(computeStatutFromRevisions('r1', [])).toEqual({status: 'warning', label: 'Aucune révision'})
  })
})
