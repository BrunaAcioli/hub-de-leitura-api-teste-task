// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('geraToken', (email, password) => {
    return cy.request({
        method: 'POST',
        url: '/login',
        body: {
            email,
            password
        }
    }).then((response) => {
        return response.body.token
    })
})
 Cypress.Commands.add('cadastrarUsuario', (title, author, category) =>{
        cy.api({
            method: 'POST',
            url: 'books',
            body: {
                "title": title,
                "author": author,
                "category": category,
            }
        }).then(response => {
            expect(response.status).to.equal(201)
            return response.body.user.id
        })
 })