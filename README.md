# Plataforma ONG - Projeto Front-End ( Entrega II )

## 🎯 Objetivos da Entrega (Requisitos Cumpridos)

Este projeto foi estruturado para atender às seguintes especificações técnicas obrigatórias:

### 1. Sistema de Design
* **Variáveis CSS:** Todo o sistema de design (cores, fontes, espaçamentos) está definido em `css/style.css` usando variáveis CSS (`:root`) para consistência.
* **Tipografia e Espaçamento:** O projeto utiliza uma hierarquia tipográfica e um sistema de espaçamento modular.

### 2. Leiautes Responsivos com Flexbox e Grid
* **CSS Grid:** Utilizado para os leiautes principais da página e grades de componentes, como `hero-grid`, `card-grid` e `form-grid`.
* **Flexbox:** Utilizado para alinhamentos internos e componentes, como o `site-header` (navegação), `card-actions` e `footer-links`.
* **Responsividade:** O site é totalmente responsivo, adaptando-se de dispositivos móveis a desktops (Mobile-First).

### 3. Navegação Sofisticada e Interativa
* **Menu Desktop:** Inclui um submenu dropdown (`Projetos ▾`) funcional em CSS puro (hover/focus).
* **Menu Mobile:** Implementa um menu hambúrguer (`.nav-toggle`) que é controlado via JavaScript (`js/main.js`) para acessibilidade e funcionalidade (`aria-expanded`).

### 4. Componentes de Interface
* **Sistema de Cards:** Componentes de card (`.card`) responsivos usados para listar "Áreas de Atuação" e "Projetos".
* **Botões com Estados:** Sistema de botões (`.btn`) com uma variação "fantasma" (`.btn--ghost`) e estados `hover`/`focus` definidos.
* **Formulários Estilizados:** O formulário de `cadastro.html` é totalmente estilizado e preparado para validação visual (ex: `:invalid`).
* **Componentes de Feedback:**
    * **Modal:** Um modal de doação (`#donateModal`) está incluído, controlado por JavaScript.
    * **Alertas:** Mensagens de erro (`.error`) e dicas (`.hint`) estão estilizadas no formulário.
* **Emblemas e Tags:** Uso de componentes `.badge` para categorização nos cards de projetos.

### 5. CSS Organizado
* Os arquivos estão estruturados com `index.html`, `projetos.html`, e `cadastro.html` na raiz, e os assets separados em pastas (`/css`, `/js`, `/images`).
* O CSS, embora em um único arquivo (`style.css`), está organizado usando variáveis e uma estrutura lógica.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5 Semântico:** Estrutura acessível (uso de `main`, `nav`, `section`, `article`, e atributos `aria-*`).
* **CSS3 (Avançado):**
    * Variáveis CSS (Custom Properties)
    * CSS Grid Layout
    * CSS Flexbox
    * Pseudo-classes (`:hover`, `:focus`, `:invalid`)
    * Media Queries (Mobile-First)
* **JavaScript (ES6+):**
    * Manipulação do DOM para interatividade (menu hambúrguer e modal).
    * Manipulação de atributos `aria` para acessibilidade.

---

## 🚀 Como Executar o Projeto

Este é um projeto web estático. Não é necessário nenhum build ou instalação de dependências.

1.  Clone este repositório:
    ```bash
    git clone [https://github.com/seu-usuario/nome-do-repositorio.git](https://github.com/seu-usuario/nome-do-repositorio.git)
    ```
2.  Navegue até a pasta do projeto:
    ```bash
    cd nome-do-repositorio
    ```
3.  Abra o arquivo `index.html` diretamente no seu navegador de preferência.

---
