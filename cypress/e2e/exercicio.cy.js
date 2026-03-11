/// <reference types="cypress" />

describe('Testes da Funcionalidade Catálogo de Livros', () => {
  let token

  beforeEach(() => {
    cy.geraToken('admin@biblioteca.com', 'admin123').then((tkn) => {
      token = tkn
    })
  })

  it('GET - Deve listar livros com filtros e paginação', () => {
    cy.api({
      method: 'GET',
      url: 'books',
      headers: {
        Authorization: token
      },
      qs: {
        page: 1,
        limit: 10,
        search: 'Tolkien'
      }
    }).then((response) => {
      expect(response.status).to.equal(200)
      expect(response.body.books).to.be.an('array')
    })
  })

  it('GET - Deve obter detalhes de um livro específico', () => {
    cy.api({
      method: 'GET',
      url: 'books/16',
      headers: {
        Authorization: token
      }
    }).then((response) => {
      expect(response.status).to.equal(200)

      const book = response.body.book || response.body

      expect(book).to.have.property('id')
      expect(book).to.have.property('title')
      expect(book).to.have.property('author')
      expect(book).to.have.property('category')
    })
  })

  it('POST - Deve cadastrar um livro com sucesso', () => {
    cy.api({
      method: 'POST',
      url: 'books',
      headers: {
        Authorization: token
      },
      body: {
        title: `O Cortiço ${Date.now()}`,
        author: 'Aluísio Azevedo',
        category: 'Literatura Brasileira',
        total_copies: 4,
        available_copies: 4
      }
    }).then((response) => {
      expect(response.status).to.equal(201)
      expect(response.body.message).to.equal('Livro criado com sucesso.')
    })
  })

  it('POST - Deve rejeitar livro com dados inválidos', () => {
    cy.api({
      method: 'POST',
      url: 'books',
      headers: {
        Authorization: token
      },
      failOnStatusCode: false,
      body: {
        category: 'Literatura Brasileira',
        total_copies: 4,
        available_copies: 4
      }
    }).then((response) => {
      expect(response.status).to.equal(400)
      expect(response.body.message).to.equal('"title" is required')
      expect(response.body.field).to.equal('title')
    })
  })

  it('DELETE - Deve deletar um livro previamente cadastrado', () => {
    cy.api({
      method: 'POST',
      url: 'books',
      headers: {
        Authorization: token
      },
      body: {
        title: `Livro para deletar ${Date.now()}`,
        author: 'Autor Teste',
        category: 'Teste',
        total_copies: 2,
        available_copies: 2
      }
    }).then((createResponse) => {
      expect(createResponse.status).to.equal(201)
      expect(createResponse.body.book).to.have.property('id')

      const bookId = createResponse.body.book.id

      cy.api({
        method: 'DELETE',
        url: `books/${bookId}`,
        headers: {
          Authorization: token
        }
      }).then((deleteResponse) => {
        expect(deleteResponse.status).to.equal(200)
        expect(deleteResponse.body.message).to.equal('Livro deletado com sucesso.')
      })
    })
  })
})
