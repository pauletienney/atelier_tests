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



export const getBalAddressVersion = (balAddress = {}) => {
  const {idBanCommune: districtID, uidAdresse: ids, toponyme} = balAddress

  if (toponyme !== undefined) {
    return '1.5'
  }

  if (districtID) {
    return '1.4'
  }

  if (ids) {
    return '1.3'
  }

  return '1.x'
}
