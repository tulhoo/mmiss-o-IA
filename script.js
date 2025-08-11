const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Você acabou de entrar numa loja de streetwear e vê um tênis exclusivo da Nike SB que está bombando. Qual é seu primeiro pensamento?",
        alternativas: [
            {
                texto: "Esse Nike SB é incrível, tenho que garantir o meu!",
                afirmacao: "Você tem estilo e não perde a chance de investir em peças icônicas."
            },
            {
                texto: "Vou dar uma pesquisada em outras marcas como Supreme ou Off-White antes de decidir.",
                afirmacao: "Você curte se informar antes de fechar qualquer compra, gosta de estar por dentro do rolê."
            }
        ]
    },
    {
        enunciado: "Sua crew vai montar um look para um evento de moda urbana, e você é o responsável pelo visual. Como monta o look?",
        alternativas: [
            {
                texto: "Misturo peças da Palace e Stüssy com um toque clássico da Adidas para um estilo autêntico.",
                afirmacao: "Você sabe equilibrar o moderno com o tradicional, criando visuais que chamam atenção."
            },
            {
                texto: "Prefiro usar minhas peças favoritas da Carhartt e Vans, conforto vem primeiro, mesmo que não estejam na moda agora.",
                afirmacao: "Seu estilo é autêntico e você valoriza o conforto acima de tudo."
            }
        ]
    },
    {
        enunciado: "No papo sobre o impacto do streetwear na indústria da moda, qual é sua visão?",
        alternativas: [
            {
                texto: "Streetwear com marcas como Off-White e BAPE abriu portas para novos talentos e revolucionou o mercado.",
                afirmacao: "Você é fã da inovação e acredita no potencial disruptivo da cultura streetwear."
            },
            {
                texto: "Tenho receio que a streetwear vire só uma moda passageira e perca sua essência, tipo algumas collabs da Supreme.",
                afirmacao: "Você se preocupa em preservar a identidade verdadeira do movimento."
            }
        ]
    },
    {
        enunciado: "Para um projeto artístico, precisa criar uma arte que represente seu estilo streetwear. O que faz?",
        alternativas: [
            {
                texto: "Desenho manualmente com referências das Vans e Converse para dar um toque pessoal.",
                afirmacao: "Você valoriza o trabalho artesanal e o toque humano no design."
            },
            {
                texto: "Uso ferramentas digitais para criar algo moderno, inspirado nas campanhas da Nike e Adidas.",
                afirmacao: "Você aproveita a tecnologia para expressar sua criatividade."
            }
        ]
    },
    {
        enunciado: "Seu grupo precisa entregar um lookbook, mas um colega usou fotos da Supreme sem autorização. O que você faz?",
        alternativas: [
            {
                texto: "Aceito porque as imagens são perfeitas e vão impressionar a galera.",
                afirmacao: "Aprendeu que usar material sem permissão pode trazer problemas sérios."
            },
            {
                texto: "Sugiro fazer fotos próprias pra manter a originalidade e respeitar as marcas.",
                afirmacao: "Você preza pela ética e autenticidade em tudo que faz."
            }
        ]
    },
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "No futuro do streetwear...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
