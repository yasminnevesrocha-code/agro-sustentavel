// Aguarda o carregamento do DOM antes de executar as lógicas
document.addEventListener('DOMContentLoaded', () => {

    /* --- MECANISMO DE ACESSIBILIDADE --- */
    const btnAumentar = document.getElementById('btn-aumentar');
    const btnDiminuir = document.getElementById('btn-diminuir');
    const btnContraste = document.getElementById('btn-contraste');
    
    let multiplicadorFonte = 1.0;

    // Configura e salva preferências de Alto Contraste usando localStorage
    if (localStorage.getItem('altoContraste') === 'true') {
        document.body.classList.add('alto-contraste');
    }

    btnContraste.addEventListener('click', () => {
        document.body.classList.toggle('alto-contraste');
        localStorage.setItem('altoContraste', document.body.classList.contains('alto-contraste'));
    });

    // Redimensionamento de fontes
    btnAumentar.addEventListener('click', () => {
        if (multiplicadorFonte < 1.4) {
            multiplicadorFonte += 0.1;
            document.documentElement.style.setProperty('--font-base', `${multiplicadorFonte}rem`);
        }
    });

    btnDiminuir.addEventListener('click', () => {
        if (multiplicadorFonte > 0.8) {
            multiplicadorFonte -= 0.1;
            document.documentElement.style.setProperty('--font-base', `${multiplicadorFonte}rem`);
        }
    });


    /* --- MENU HAMBÚRGUER RESPONSIVO --- */
    const menuBtn = document.getElementById('menu-btn');
    const menuNavegacao = document.getElementById('menu-navegacao');

    menuBtn.addEventListener('click', () => {
        const ativo = menuNavegacao.classList.toggle('ativo');
        menuBtn.setAttribute('aria-expanded', ativo);
    });

    // Fechamento automático de acessibilidade ao pressionar ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuNavegacao.classList.contains('ativo')) {
            menuNavegacao.classList.remove('ativo');
            menuBtn.setAttribute('aria-expanded', 'false');
            menuBtn.focus();
        }
    });


    /* --- CARROSSEL DE IMAGENS --- */
    const slides = document.querySelectorAll('.slide');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    let slideAtual = 0;
    let intervaloCarrossel;

    function mostrarSlide(index) {
        slides[slideAtual].classList.remove('ativo');
        slideAtual = (index + slides.length) % slides.length;
        slides[slideAtual].classList.add('ativo');
    }

    btnNext.addEventListener('click', () => mostrarSlide(slideAtual + 1));
    btnPrev.addEventListener('click', () => mostrarSlide(slideAtual - 1));

    // Rotação Automática Inteligente
    function iniciarCarrosselAuto() {
        intervaloCarrossel = setInterval(() => {
            mostrarSlide(slideAtual + 1);
        }, 5000);
    }
    iniciarCarrosselAuto();


    /* --- CARDS EXPANSÍVEIS (ACCORDION) --- */
    const headersCards = document.querySelectorAll('.card-header');

    headersCards.forEach(header => {
        header.addEventListener('click', () => {
            const expandido = header.getAttribute('aria-expanded') === 'true';
            header.setAttribute('aria-expanded', !expandido);
            
            const conteudoId = header.getAttribute('aria-controls');
            const conteudo = document.getElementById(conteudoId);
            
            conteudo.hidden = expandido;
            header.querySelector('span').textContent = expandido ? '+' : '−';
        });
    });


    /* --- QUIZ INTERATIVO SOBRE PARANAGUÁ --- */
    const perguntas = [
        {
            pergunta: "Qual produto destaca-se no litoral como alternativa ecológica que substitui a extração ilegal do palmito nativo?",
            alternativas: ["Palmito Pupunha", "Palmito Açaí", "Juçara", "Mandioca"],
            correta: 0
        },
        {
            pergunta: "O que o programa estadual VRS busca impulsionar na Baía de Paranaguá?",
            alternativas: ["A grande monocultura de grãos", "Comunidades tradicionais e agricultura familiar", "A frota rodoviária de caminhões", "Indústrias pesadas"],
            correta: 1
        },
        {
            pergunta: "Por que o Porto de Paranaguá é crucial para o agronegócio nacional?",
            alternativas: ["É o principal hub de recebimento de fertilizantes do Brasil", "Exporta apenas automóveis", "Não possui controle ambiental", "Não lida com insumos agrícolas"],
            correta: 0
        }
    ];

    let indicePerguntaAtual = 0;
    let pontuacao = 0;

    const textoPergunta = document.getElementById('texto-pergunta');
    const alternativasContainer = document.getElementById('alternativas-container');
    const btnProxima = document.getElementById('btn-proxima-pergunta');
    const resultadoContainer = document.getElementById('resultado-container');
    const notaQuiz = document.getElementById('nota-quiz');
    const btnReiniciar = document.getElementById('btn-reiniciar-quiz');

    function carregarPergunta() {
        btnProxima.classList.add('oculto');
        alternativasContainer.innerHTML = '';
        
        let pAtual = perguntas[indicePerguntaAtual];
        textoPergunta.textContent = pAtual.pergunta;

        pAtual.alternativas.forEach((alt, index) => {
            const botao = document.createElement('button');
            botao.textContent = alt;
            botao.classList.add('alternativa-btn');
            botao.addEventListener('click', () => verificarResposta(index));
            alternativasContainer.appendChild(botao);
        });
    }

    function verificarResposta(selecionada) {
        const botoes = alternativasContainer.querySelectorAll('button');
        botoes.forEach(b => b.disabled = true); // Desativa re-cliques
        
        if (selecionada === perguntas[indicePerguntaAtual].correta) {
            pontuacao++;
        }

        if (indicePerguntaAtual < perguntas.length - 1) {
            btnProxima.classList.remove('oculto');
        } else {
            exibirResultados();
        }
    }

    btnProxima.addEventListener('click', () => {
        indicePerguntaAtual++;
        carregarPergunta();
    });

    function exibirResultados() {
        document.getElementById('pergunta-container').classList.add('oculto');
        resultadoContainer.classList.remove('oculto');
        notaQuiz.textContent = `Você acertou ${pontuacao} de ${perguntas.length} questões!`;
    }

    btnReiniciar.addEventListener('click', () => {
        pontuacao = 0;
        indicePerguntaAtual = 0;
        document.getElementById('pergunta-container').classList.remove('oculto');
        resultadoContainer.classList.add('oculto');
        carregarPergunta();
    });

    carregarPergunta(); // Inicializa o Quiz
});