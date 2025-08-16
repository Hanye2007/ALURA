const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Você sabia que as orcas são conhecidas como as 'baleias assassinas', mas na verdade elas são golfinhos? Qual a sua primeira reação ao ouvir isso?",
        alternativas: [
            {
                texto: "Isso é surpreendente! Eu pensava que eram baleias.",
                afirmacao: "Você ficou surpreso ao descobrir que as orcas pertencem à família dos golfinhos."
            },
            {
                texto: "Sempre soube disso, as orcas têm comportamento de golfinhos!",
                afirmacao: "Você já sabia disso e ficou feliz em confirmar que é verdade!"
            }
        ]
    },
    {
        enunciado: "Você sabia que as orcas possuem uma grande inteligência e podem usar ferramentas para caçar? Qual a sua opinião sobre isso?",
        alternativas: [
            {
                texto: "Isso é incrível! Significa que as orcas podem se adaptar muito bem ao ambiente.",
                afirmacao: "Você ficou impressionado com a habilidade das orcas em usar ferramentas."
            },
            {
                texto: "Isso é assustador, elas estão se tornando quase como seres humanos.",
                afirmacao: "Você ficou surpreso com o nível de inteligência das orcas."
            }
        ]
    },
    {
        enunciado: "As orcas têm uma comunicação complexa com suas famílias e caçam em grupos. Você acha que isso é uma forma de sociedade avançada?",
        alternativas: [
            {
                texto: "Sim, é claro! As orcas têm uma verdadeira sociedade em grupo.",
                afirmacao: "Você reconhece que as orcas têm uma estrutura social fascinante e bem organizada."
            },
            {
                texto: "Não sei, mas parece uma forma de coordenação bem interessante.",
                afirmacao: "Você acha que a comunicação entre orcas é um exemplo interessante de coordenação no reino animal."
            }
        ]
    },
    {
        enunciado: "Você sabia que as orcas são capazes de caçar até grandes baleias e se alimentar delas? Isso te impressiona?",
        alternativas: [
            {
                texto: "Sim, isso é incrível! Elas são verdadeiras predadoras de topo.",
                afirmacao: "Você ficou impressionado com a habilidade das orcas em caçar até baleias!"
            },
            {
                texto: "Eu já sabia que as orcas eram predadoras, mas não imaginava que caçassem baleias.",
                afirmacao: "Você ficou surpreso com o fato de que as orcas caçam presas tão grandes."
            }
        ]
    },
    {
        enunciado: "As orcas possuem diferentes dialetos dependendo do grupo em que vivem. O que acha disso?",
        alternativas: [
            {
                texto: "Isso é fascinante! Elas têm uma cultura própria, como os humanos.",
                afirmacao: "Você ficou impressionado com o fato de que as orcas têm dialetos específicos em diferentes grupos."
            },
            {
                texto: "É interessante, mas não sabia que elas tinham tanta diversidade.",
                afirmacao: "Você achou interessante que as orcas têm diferentes formas de comunicação."
            }
        ]
    },
    {
        enunciado: "As orcas podem viver até 90 anos ou mais em cativeiro. O que você pensa sobre isso?",
        alternativas: [
            {
                texto: "Isso é ótimo! Elas têm uma vida longa e saudável.",
                afirmacao: "Você acredita que a longevidade das orcas é um sinal de uma espécie resiliente."
            },
            {
                texto: "Isso é triste. Talvez as orcas não sejam felizes em cativeiro.",
                afirmacao: "Você ficou preocupado com a vida das orcas em cativeiro e a ética de mantê-las assim."
            }
        ]
    }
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

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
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
    caixaPerguntas.textContent = "O que você aprendeu sobre as orcas...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();