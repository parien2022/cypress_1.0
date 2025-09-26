describe('login', () => {
    beforeEach(() => {
        cy.visit('https://www.churchofjesuschrist.org/?lang=eng')

        // cy.get('body').then(($body) => {
        //     if ($body.find('#truste-consent-button').length) {
        //         cy.get('#truste-consent-button').click()
        //     }
        // })
        cy.acceptCookiesIfPresent()
        cy.login('testName', 'testPass')
    })

    it('login and welcome test', () => {
        cy.get('profile').check()
    })
})