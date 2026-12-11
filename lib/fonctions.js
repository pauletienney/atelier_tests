export function estCodeInsee(code) {
  if (typeof code !== 'string' || code.length !== 5) {
    return false
  }

  const departement = code.slice(0, 2)

  if (departement === '2A' || departement === '2B') {
    return /^\d{3}$/.test(code.slice(2))
  }

  if (!/^\d{5}$/.test(code)) {
    return false
  }

  const numero = Number(departement)
  if (numero >= 1 && numero <= 95) {
    return true
  }

  if (departement === '97') {
    return code[2] >= '1' && code[2] <= '6'
  }

  return false
}

export function computeStatutFromRevisions(idRevisionStocke, revisions, alertStatus = null) {
  const warning = label => ({status: 'warning', label})
  const error = label => ({status: 'error', label})
  const success = label => ({status: 'success', label})

  if (!revisions || revisions.length === 0) {
    return warning('Aucune révision')
  }

  const currentRevision = revisions.find(r => r.isCurrent === true)
  if (!currentRevision) {
    return error('Pas de révision courante')
  }

  const idStocke = (idRevisionStocke === null || idRevisionStocke === undefined) ? null : String(idRevisionStocke)
  const currentId = (currentRevision.id === null || currentRevision.id === undefined) ? null : String(currentRevision.id)
  if (currentId !== idStocke) {
    if (currentRevision.publishedAt) {
      const publishedDate = new Date(currentRevision.publishedAt)
      const diffInHours = (Date.now() - publishedDate.getTime()) / (1000 * 60 * 60)
      if (diffInHours < 1) {
        return warning('En cours')
      }
    }

    return error('Erreur')
  }

  if (alertStatus?.status === 'error') {
    return error('Erreur')
  }

  if (alertStatus?.status === 'warning') {
    return warning('Avertissement')
  }

  return success('Valide')
}
