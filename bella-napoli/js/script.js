// ================================================================
// js/script.js — Bella Napoli Pizzaria
//
// Funcionalidades implementadas:
// 1. Scroll suave nos links de navegacao (com fallback manual)
// 2. Menu mobile: fecha ao clicar em um link
// 3. Navbar: muda de aparencia ao rolar a pagina
// 4. Filtro do cardapio por categoria
// 5. Validacao do formulario de contato
// 6. Animacao fade-in ao entrar na tela (Intersection Observer)
// ================================================================


// Espera o HTML carregar completamente antes de rodar qualquer coisa
// Isso evita erros de "elemento nao encontrado"
document.addEventListener("DOMContentLoaded", function () {

    // Chama todas as funcoes de inicializacao
    iniciarMenuMobile();
    iniciarNavbarScroll();
    iniciarFiltroCardapio();
    iniciarValidacaoFormulario();
    iniciarAnimacoesFadeIn();

});


// ================================================================
// 1. MENU MOBILE
// Fecha o menu quando o usuario clica em um link de navegacao
// Sem isso, o menu ficaria aberto depois de clicar
// ================================================================

function iniciarMenuMobile() {

    // Pega todos os links do menu
    var linksNavegacao = document.querySelectorAll(".nav-link-custom");

    // Pega o menu (o elemento que o Bootstrap expande/recolhe)
    var menuNavegacao = document.getElementById("menuNavegacao");

    // Para cada link, adiciona um ouvinte de clique
    linksNavegacao.forEach(function (link) {
        link.addEventListener("click", function () {

            // Verifica se o menu esta aberto (so importa no mobile)
            // A classe "show" é adicionada pelo Bootstrap quando o menu abre
            if (menuNavegacao.classList.contains("show")) {

                // Usa a API do Bootstrap para fechar o menu de forma animada
                var bsCollapse = bootstrap.Collapse.getInstance(menuNavegacao);

                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        });
    });
}


// ================================================================
// 2. NAVBAR COM FUNDO AO ROLAR
// Aqui a navbar ja tem fundo escuro sempre, mas podemos usar
// isso para adicionar uma sombra maior ao rolar
// ================================================================

function iniciarNavbarScroll() {

    var navbar = document.querySelector(".navbar");

    // Roda quando o usuario rola a pagina
    window.addEventListener("scroll", function () {

        // Se rolou mais de 50px, adiciona uma sombra mais forte
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.5)";
        } else {
            navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.3)";
        }
    });
}


// ================================================================
// 3. FILTRO DO CARDAPIO
// Ao clicar nos botoes "Todas", "Tradicionais" ou "Especiais",
// mostra apenas os cards da categoria correspondente
// ================================================================

function iniciarFiltroCardapio() {

    // Pega todos os botoes de filtro
    var botoesFiltro = document.querySelectorAll(".btn-filtro");

    // Pega todos os cards do cardapio
    var cards = document.querySelectorAll(".card-pizza-wrapper");

    // Para cada botao, adiciona o ouvinte de clique
    botoesFiltro.forEach(function (botao) {
        botao.addEventListener("click", function () {

            // Descobre qual filtro foi clicado (vem do atributo data-filtro no HTML)
            var filtroSelecionado = botao.getAttribute("data-filtro");

            // Remove a classe "ativo" de todos os botoes
            botoesFiltro.forEach(function (b) {
                b.classList.remove("ativo");
            });

            // Adiciona "ativo" apenas no botao clicado
            botao.classList.add("ativo");

            // Agora filtra os cards
            cards.forEach(function (card) {

                // Pega a categoria do card (vem do atributo data-categoria no HTML)
                var categoriaDoCard = card.getAttribute("data-categoria");

                if (filtroSelecionado === "todas") {
                    // Mostrar todos
                    card.classList.remove("oculto");
                } else if (categoriaDoCard === filtroSelecionado) {
                    // Mostrar apenas os da categoria selecionada
                    card.classList.remove("oculto");
                } else {
                    // Ocultar os que nao correspondem
                    card.classList.add("oculto");
                }
            });
        });
    });
}


// ================================================================
// 4. VALIDACAO DO FORMULARIO DE CONTATO
// Verifica se os campos obrigatorios foram preenchidos e
// se o e-mail tem um formato valido antes de "enviar"
// (sem backend — so simula o envio)
// ================================================================

function iniciarValidacaoFormulario() {

    var formulario = document.getElementById("formularioContato");

    // Se o formulario nao existir na pagina, sai da funcao
    if (!formulario) return;

    formulario.addEventListener("submit", function (event) {

        // Cancela o envio padrao do formulario (que recarregaria a pagina)
        event.preventDefault();

        // Limpa os erros anteriores antes de validar de novo
        limparErros();

        // Pega os valores dos campos
        var nome     = document.getElementById("inputNome").value.trim();
        var email    = document.getElementById("inputEmail").value.trim();
        var mensagem = document.getElementById("inputMensagem").value.trim();

        // Flag que controla se tem algum erro
        var formularioValido = true;

        // Validacao do campo Nome
        if (nome === "") {
            mostrarErro("erroNome", "Por favor, informe seu nome.");
            formularioValido = false;
        }

        // Validacao do campo E-mail
        if (email === "") {
            mostrarErro("erroEmail", "Por favor, informe seu e-mail.");
            formularioValido = false;
        } else if (!emailEhValido(email)) {
            mostrarErro("erroEmail", "Por favor, informe um e-mail valido.");
            formularioValido = false;
        }

        // Validacao do campo Mensagem
        if (mensagem === "") {
            mostrarErro("erroMensagem", "Por favor, escreva sua mensagem.");
            formularioValido = false;
        }

        // Se passou em todas as validacoes, simula o envio
        if (formularioValido) {
            simularEnvio();
        }
    });
}

/**
 * emailEhValido
 * Verifica se o texto tem um formato de e-mail valido
 * usando uma expressao regular simples
 *
 * @param {string} email - O e-mail a ser verificado
 * @returns {boolean} - true se valido, false se invalido
 */
function emailEhValido(email) {
    // Essa expressao regular verifica o padrao basico: algo@algo.algo
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * mostrarErro
 * Exibe uma mensagem de erro abaixo de um campo especifico
 *
 * @param {string} idElemento - O id do span onde o erro vai aparecer
 * @param {string} mensagem - O texto do erro
 */
function mostrarErro(idElemento, mensagem) {
    var spanErro = document.getElementById(idElemento);
    if (spanErro) {
        spanErro.textContent = mensagem;
    }
}

/**
 * limparErros
 * Remove todas as mensagens de erro dos campos
 */
function limparErros() {
    var spansErro = document.querySelectorAll(".campo-erro");
    spansErro.forEach(function (span) {
        span.textContent = "";
    });
}

/**
 * simularEnvio
 * Como nao temos backend, apenas limpa o formulario
 * e mostra uma mensagem de sucesso para o usuario
 */
function simularEnvio() {

    // Pega o formulario e a mensagem de sucesso
    var formulario    = document.getElementById("formularioContato");
    var alertaSucesso = document.getElementById("alertaSucesso");

    // Limpa todos os campos do formulario
    formulario.reset();

    // Mostra a mensagem de sucesso
    if (alertaSucesso) {
        alertaSucesso.style.display = "block";

        // Rola a tela ate a mensagem para o usuario ver
        alertaSucesso.scrollIntoView({ behavior: "smooth", block: "center" });

        // Oculta a mensagem apos 5 segundos
        setTimeout(function () {
            alertaSucesso.style.display = "none";
        }, 5000);
    }
}


// ================================================================
// 5. ANIMACOES FADE-IN
// Elementos com a classe "fade-in" aparecem suavemente
// quando o usuario rola a pagina e eles entram na tela.
// Usa a API Intersection Observer — mais eficiente que eventos de scroll
// ================================================================

function iniciarAnimacoesFadeIn() {

    // Adiciona a classe "fade-in" nos elementos que queremos animar
    // Fazemos isso pelo JS para nao quebrar o site caso o JS esteja desabilitado
    var elementosParaAnimar = document.querySelectorAll(
        ".card-pizza-wrapper, .galeria-item, .diferencial-item, .info-item"
    );

    elementosParaAnimar.forEach(function (elemento) {
        elemento.classList.add("fade-in");
    });

    // Cria o observador que monitora quando os elementos entram na tela
    var observador = new IntersectionObserver(
        function (entradas) {
            entradas.forEach(function (entrada) {

                // Se o elemento entrou na tela (esta visivel)
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visivel");

                    // Para de observar o elemento apos animar (economia de recursos)
                    observador.unobserve(entrada.target);
                }
            });
        },
        {
            // O elemento precisa ter pelo menos 10% visivel para disparar
            threshold: 0.1
        }
    );

    // Começa a observar cada elemento
    elementosParaAnimar.forEach(function (elemento) {
        observador.observe(elemento);
    });
}
