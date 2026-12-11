// Le code à tester
function alwaysReturnFive() {
  return 5
}

// Le test
describe('alwaysReturnFive', () => {
  it('renvoie 5', () => {
    expect(alwaysReturnFive()).toBe(5)
  })
})
