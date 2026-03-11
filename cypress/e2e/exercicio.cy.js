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
    }).should((response) => {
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
    }).should((response) => {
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
    }).should((response) => {
      expect(response.status).to.equal(201)
      expect(response.body.message).to.equal('Livro criado com sucesso.')
    })

// Objetivo: Garantir que dados inválidos são rejeitados ao adicionar um livro
// Validar mensagens de erro apropriadas para dados faltantes ou incorretos
     it.only('POST - Deve rejeitar livro com dados inválidos', () => {
  cy.api({
    method: 'POST',
    url: 'books',
    headers: {
      Authorization: token
    },
    failOnStatusCode: false,
    body: {
      author: 'Aluísio Azevedo',
      category: 'Literatura Brasileira',
      total_copies: 4,
      available_copies: 4
    }
  }).should((response) => {
    expect(response.status).to.equal(400)
    expect(response.body).to.have.property('message')
  })
})
});

// Objetivo: Validar que um livro pode ser atualizado com sucesso
// Verificar que apenas admin pode atualizar livros (validação de permissão)
it('PUT - Deve atualizar um livro previamente cadastrado', () => {
     //TODO: 
});

// Objetivo: Validar que um livro pode ser removido do catálogo
// Verificar que apenas admin pode deletar livros (validação de permissão)
it('DELETE - Deve deletar um livro previamente cadastrado', () => {
     //TODO: 
});
     })

