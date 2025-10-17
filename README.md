# Automação Front-End - DemoQA com Cypress

[![Cypress](https://img.shields.io/badge/Cypress-15.4.0-brightgreen?style=for-the-badge&logo=cypress)](https://www.cypress.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-14+-green?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)](LICENSE)

[![Tests](https://img.shields.io/badge/Tests-25+-success?style=flat-square)](cypress/e2e)
[![Page Objects](https://img.shields.io/badge/Pattern-Page_Object_Model-orange?style=flat-square)](cypress/pages)
[![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)](https://github.com)

Projeto de automação de testes front-end desenvolvido com Cypress para o site [DemoQA](https://demoqa.com/). Este projeto foi criado para demonstrar boas práticas de automação de testes E2E (End-to-End) e faz parte do meu portfólio profissional.

**Navegação:** [Sobre](#sobre-o-projeto) • [Tecnologias](#tecnologias-utilizadas) • [Instalação](#instalação) • [Uso](#executando-os-testes) • [Funcionalidades](#funcionalidades-implementadas)

---

## Sobre o Projeto

Este projeto automatiza testes em diferentes seções do site DemoQA, incluindo:

- **Elements**: Text Box, Check Box, Radio Button, Web Tables, Buttons
- **Forms**: Practice Form com validações de campos
- **Smoke Tests**: Testes de verificação básica da aplicação

## Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| Cypress | v15.4.0 | Framework de testes E2E |
| JavaScript | ES6+ | Linguagem de programação |
| Node.js | v14+ | Ambiente de execução |

### Ferramentas e Padrões

- **Page Object Model (POM)** - Padrão de design para organização dos testes
- **Custom Commands** - Comandos reutilizáveis personalizados
- **Fixtures** - Gerenciamento de dados de teste

## Estrutura do Projeto

```text
automacao_back-end/
├── cypress/
│   ├── e2e/
│   │   ├── elements.cy.js
│   │   ├── forms.cy.js
│   │   └── smoke.cy.js
│   ├── fixtures/
│   │   └── testData.json
│   ├── pages/
│   │   ├── ElementsPage.js
│   │   └── FormsPage.js
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── package.json
└── README.md
```

## Pré-requisitos

- Node.js (versão 14 ou superior)
- npm (versão 6 ou superior) ou yarn (versão 1 ou superior)

## Instalação

Clone o repositório:

```bash
git clone <url-do-repositorio>
cd automacao_back-end
```

Instale as dependências:

```bash
npm install
```

## Executando os Testes

### Modo Interativo (Cypress Test Runner)

```bash
npm run cy:open
```

### Modo Headless (Linha de Comando)

**Executar todos os testes:**

```bash
npm test
npm run cy:run
```

**Executar testes em navegadores específicos:**

```bash
npm run cy:run:chrome
npm run cy:run:firefox
npm run cy:run:edge
```

**Executar suítes específicas:**

```bash
npm run cy:run:smoke
npm run cy:run:elements
npm run cy:run:forms
```

## Funcionalidades Implementadas

### Elements

| Funcionalidade | Status | Descrição |
|---------------|--------|-----------|
| Text Box | Implementado | Preenchimento e validação de formulário |
| Check Box | Implementado | Seleção e verificação de checkboxes |
| Radio Button | Implementado | Seleção de radio buttons |
| Web Tables | Implementado | Operações CRUD (Create, Read, Delete) |
| Buttons | Implementado | Double click, right click, dynamic click |

### Forms

| Funcionalidade | Status | Descrição |
|---------------|--------|-----------|
| Formulário Completo | Implementado | Preenchimento de todos os campos |
| Validações | Implementado | Campos obrigatórios e validações |
| Seleção de Gênero | Implementado | Radio buttons de gênero |
| Email | Implementado | Validação de formato de email |
| Endereço | Implementado | Preenchimento de endereço completo |

### Smoke Tests

| Funcionalidade | Status | Descrição |
|---------------|--------|-----------|
| Carregamento | Implementado | Verificação da página principal |
| Categorias | Implementado | Todas as categorias visíveis |
| Navegação | Implementado | Navegação entre seções |
| Responsividade | Implementado | Verificação do layout |

## Padrões de Projeto Utilizados

### Page Object Model (POM)

O projeto utiliza o padrão Page Object Model para garantir:

- Melhor organização e manutenibilidade do código
- Reutilização de código entre testes
- Separação clara entre lógica de teste e interação com elementos
- Facilidade na atualização quando a UI muda

### Custom Commands

Comandos customizados criados para operações comuns:

| Comando | Descrição |
|---------|-----------|
| `fillField(selector, text)` | Preenche campos de texto |
| `shouldBeVisible(selector)` | Verifica visibilidade de elemento |
| `scrollToElement(selector)` | Realiza scroll até elemento |
| `waitForElement(selector, timeout)` | Aguarda elemento estar visível |

### Configurações do Cypress

| Configuração | Valor | Descrição |
|--------------|-------|-----------|
| **baseUrl** | `https://demoqa.com` | URL base da aplicação |
| **viewport** | `1920x1080` | Resolução da tela |
| **video** | `true` | Gravação de vídeos |
| **screenshots** | `true` | Captura em falhas |
| **defaultTimeout** | `10000ms` | Timeout padrão |
| **retries** | `2` (run mode) | Tentativas em caso de falha |

## Relatórios

Os testes automaticamente geram:

- **Vídeos** das execuções em `cypress/videos/`
- **Screenshots** de falhas em `cypress/screenshots/`
- **Logs** detalhados no console

## Boas Práticas Implementadas

- Uso de fixtures para dados de teste
- Separação de responsabilidades com Page Objects
- Comandos customizados reutilizáveis
- Configuração adequada de timeouts
- Tratamento de exceções não capturadas
- Nomenclatura descritiva e semântica de testes
- Organização modular do código
- Seletores consistentes e confiáveis

## Próximas Melhorias

- [ ] Adicionar testes para seção Alerts, Frame & Windows
- [ ] Adicionar testes para seção Widgets
- [ ] Adicionar testes para seção Interactions
- [ ] Adicionar testes para Book Store Application
- [ ] Implementar relatórios com Mochawesome
- [ ] Adicionar integração com CI/CD
- [ ] Implementar testes de API
- [ ] Adicionar validação de acessibilidade

## Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## Licença

Este projeto está sob a licença ISC.

## Contato

Para mais informações sobre este projeto, entre em contato através do meu perfil no GitHub.

---

**Desenvolvido como projeto de portfólio para demonstração de habilidades em automação de testes front-end.**
