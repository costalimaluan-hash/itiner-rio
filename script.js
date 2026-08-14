// ==========================================
// VARIÁVEIS
// ==========================================

let tamanhoFonte = 18;


// ==========================================
// MENU MOBILE
// ==========================================

function abrirMenu() {

    const menu = document.getElementById("menu");

    menu.classList.toggle("aberto");

}


// ==========================================
// ALTERAR IDIOMA
// ==========================================

function mudarIdioma(idioma) {

    idiomaAtual = idioma;

    const t = traducoes[idioma];


    // Menu

    const menuLinks =
        document.querySelectorAll(".menu a");

    if (menuLinks.length >= 7) {

        menuLinks[0].textContent = t.inicio;
        menuLinks[1].textContent = t.sobre;
        menuLinks[2].textContent = t.visao;
        menuLinks[3].textContent = t.cuidados;
        menuLinks[4].textContent = t.acessibilidade;
        menuLinks[5].textContent = t.faq;
        menuLinks[6].textContent = t.contato;

    }


    // Painel

    const painel =
        document.querySelector(".painel-titulo strong");

    if (painel) {
        painel.textContent =
            t.acessibilidadeTitulo.replace("♿ ", "");
    }


    // Hero

    const tag =
        document.querySelector(".tag");

    if (tag) {
        tag.textContent = t.tag;
    }


    const heroTitulo =
        document.querySelector(".hero h1");

    if (heroTitulo) {

        const partes =
            t.tituloHero.split(".");

        heroTitulo.innerHTML =
            partes[0] +
            ". <span>" +
            partes[1] +
            ".</span>";
    }


    const heroTexto =
        document.querySelector(".hero p");

    if (heroTexto) {
        heroTexto.textContent =
            t.textoHero;
    }


    // Botões

    const botoesHero =
        document.querySelectorAll(".hero-botoes .btn");

    if (botoesHero.length >= 2) {

        botoesHero[0].textContent =
            t.conhecer;

        botoesHero[1].textContent =
            t.ouvir;
    }


    // Títulos das seções

    const titulos =
        document.querySelectorAll(".titulo-secao h2");

    if (titulos.length >= 7) {

        titulos[0].textContent =
            t.sobreTitulo;

        titulos[1].textContent =
            t.problemasTitulo;

        titulos[2].textContent =
            t.cuidadosTitulo;

        titulos[3].textContent =
            t.acessibilidadeSecao;

        titulos[4].textContent =
            "Pequenas mudanças fazem diferença";

        titulos[5].textContent =
            t.faqTitulo;

        titulos[6].textContent =
            t.contatoTitulo;
    }


    // Formulário

    const labelNome =
        document.querySelector('label[for="nome"]');

    const labelEmail =
        document.querySelector('label[for="email"]');

    const labelMensagem =
        document.querySelector('label[for="mensagem"]');


    if (labelNome)
        labelNome.textContent = t.nome;


    if (labelEmail)
        labelEmail.textContent = t.email;


    if (labelMensagem)
        labelMensagem.textContent = t.mensagem;


    // Botão enviar

    const enviar =
        document.querySelector(
            '#formulario button[type="submit"]'
        );

    if (enviar) {
        enviar.textContent = t.enviar;
    }


    // Atualiza idioma do documento

    document.documentElement.lang =
        idioma;


    // Informa ao usuário

    falarTexto(
        idioma === "pt-BR"
            ? "Idioma alterado para português."
            : idioma === "es-ES"
                ? "Idioma cambiado al español."
                : idioma === "fr-FR"
                    ? "Langue changée en français."
                    : "Lingua cambiata in italiano."
    );
}


// ==========================================
// LEITURA NO IDIOMA SELECIONADO
// ==========================================

function lerPagina() {

    if (!("speechSynthesis" in window)) {

        alert(
            "Seu navegador não suporta leitura em voz alta."
        );

        return;
    }


    speechSynthesis.cancel();


    const texto =
        document.querySelector("main").innerText;


    const fala =
        new SpeechSynthesisUtterance(texto);


    fala.lang =
        idiomaAtual;


    fala.rate = 0.9;

    fala.pitch = 1;


    speechSynthesis.speak(fala);
}


// ==========================================
// FALAR TEXTO
// ==========================================

function falarTexto(texto) {

    if (!("speechSynthesis" in window)) {
        return;
    }


    speechSynthesis.cancel();


    const fala =
        new SpeechSynthesisUtterance(texto);


    fala.lang =
        idiomaAtual;


    fala.rate = 0.9;


    speechSynthesis.speak(fala);
}

// ==========================================
// AUMENTAR FONTE
// ==========================================

function aumentarFonte() {

    if (tamanhoFonte < 30) {

        tamanhoFonte += 2;

        document.body.style.fontSize =
            tamanhoFonte + "px";
    }
}


// ==========================================
// DIMINUIR FONTE
// ==========================================

function diminuirFonte() {

    if (tamanhoFonte > 14) {

        tamanhoFonte -= 2;

        document.body.style.fontSize =
            tamanhoFonte + "px";
    }
}


// ==========================================
// ALTO CONTRASTE
// ==========================================

function altoContraste() {

    document.body.classList.toggle(
        "alto-contraste"
    );
}


// ==========================================
// MODO ESCURO
// ==========================================

function modoEscuro() {

    document.body.classList.toggle(
        "modo-escuro"
    );
}


// ==========================================
// ESCALA DE CINZA
// ==========================================

function escalaCinza() {

    document.body.classList.toggle(
        "escala-cinza"
    );
}


// ==========================================
// ESPAÇAMENTO
// ==========================================

function aumentarEspacamento() {

    document.body.classList.toggle(
        "texto-espacado"
    );
}


// ==========================================
// DESTACAR LINKS
// ==========================================

function destacarLinks() {

    document.body.classList.toggle(
        "links-destacados"
    );
}


// ==========================================
// LEITURA EM VOZ ALTA
// ==========================================

function lerPagina() {

    if (!("speechSynthesis" in window)) {

        alert(
            "Seu navegador não suporta leitura em voz alta."
        );

        return;
    }

    // Para uma leitura anterior
    speechSynthesis.cancel();

    const main = document.querySelector("main");

    const texto = main.innerText;

    const fala =
        new SpeechSynthesisUtterance(texto);

    fala.lang = "pt-BR";

    // Velocidade
    fala.rate = 0.9;

    // Tom
    fala.pitch = 1;

    speechSynthesis.speak(fala);
}


// ==========================================
// PARAR LEITURA
// ==========================================

function pararLeitura() {

    if ("speechSynthesis" in window) {

        speechSynthesis.cancel();

    }
}


// ==========================================
// RESETAR ACESSIBILIDADE
// ==========================================

function resetarAcessibilidade() {

    tamanhoFonte = 18;

    document.body.style.fontSize = "18px";

    document.body.classList.remove(
        "alto-contraste",
        "modo-escuro",
        "escala-cinza",
        "texto-espacado",
        "links-destacados"
    );

    pararLeitura();
}


// ==========================================
// BOTÃO VOLTAR AO TOPO
// ==========================================

const topoBtn =
    document.getElementById("topoBtn");


window.addEventListener("scroll", function() {

    if (window.scrollY > 500) {

        topoBtn.style.display = "block";

    } else {

        topoBtn.style.display = "none";

    }

});


function voltarTopo() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ==========================================
// FORMULÁRIO
// ==========================================

const formulario =
    document.getElementById("formulario");


formulario.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const nome =
            document.getElementById("nome").value;

        alert(
            "Obrigado, " +
            nome +
            "! Sua mensagem foi enviada."
        );

        formulario.reset();

    }
);


// ==========================================
// FECHAR MENU MOBILE AO CLICAR EM UM LINK
// ==========================================

const linksMenu =
    document.querySelectorAll(".menu a");

linksMenu.forEach(function(link) {

    link.addEventListener("click", function() {

        document
            .getElementById("menu")
            .classList.remove("aberto");

    });

});
