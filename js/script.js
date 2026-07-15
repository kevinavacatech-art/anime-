// CONTROLE DO MENU HAMBÚRGUER INTERATIVO
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

// Intercala a exibição da barra de navegação adicionando a classe active
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});


// LÓGICA DE TRANSIÇÃO DO SLIDER AUTOMÁTICO E MANUAL
const sliderWrapper = document.getElementById('sliderWrapper');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const sliderContainer = document.getElementById('slider');

let currentIndex = 0;
const totalSlides = slides.length; 
let slideInterval;

// Reposiciona o wrapper com base no cálculo do slide ativo
function updateSliderPosition() {
    const percentage = -(currentIndex * (100 / totalSlides));
    sliderWrapper.style.transform = `translateX(${percentage}%)`;
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSliderPosition();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSliderPosition();
}

// Inicializa a transição a cada 3 segundos (3000ms)
function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 3000);
}

// Limpa o loop impedindo a troca automática
function stopAutoSlide() {
    clearInterval(slideInterval);
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Pausa a transição quando o mouse passar por cima (mouseenter) e retoma ao retirar (mouseleave)
sliderContainer.addEventListener('mouseenter', stopAutoSlide);
sliderContainer.addEventListener('mouseleave', startAutoSlide);

startAutoSlide();


// SISTEMA DE LEITURA POR VOZ (TEXT-TO-SPEECH) COM ESCOLHA DE GÊNERO
const btnPlayAudio = document.getElementById('btnPlayAudio');
const selectVoice = document.getElementById('selectVoice');
let isSpeaking = false; 

// Filtra e organiza textualmente as informações contidas na página
function getPageText() {
    let textToRead = "";
    
    const mainTitle = document.querySelector('.main-title');
    if (mainTitle) textToRead += mainTitle.innerText + ". ";
    
    const cards = document.querySelectorAll('.card');
    if (cards.length > 0) {
        textToRead += "Nossas Atrações. ";
        cards.forEach(card => {
            const h3 = card.querySelector('h3');
            const p = card.querySelector('p');
            if (h3) textToRead += h3.innerText + ": ";
            if (p) textToRead += p.innerText + ". ";
        });
    }
    
    return textToRead;
}

// Gerencia a sintetização de voz do navegador
function speak() {
    if (isSpeaking) {
        window.speechSynthesis.cancel();
        btnPlayAudio.innerHTML = '<i class="fas fa-volume-up"></i>';
        isSpeaking = false;
        return;
    }

    const text = getPageText();
    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR'; 

    const voices = window.speechSynthesis.getVoices();
    const selectedGender = selectVoice.value; 

    const ptVoices = voices.filter(v => v.lang.includes('pt-BR') || v.lang.includes('pt'));

    if (ptVoices.length > 0) {
        let chosenVoice = ptVoices[0]; 
        
        // Aplica regras heurísticas baseadas em nomes de vozes do sistema para separar Masculino/Feminino
        if (selectedGender === 'male') {
            chosenVoice = ptVoices.find(v => v.name.toLowerCase().includes('daniel') || v.name.toLowerCase().includes('antonio') || v.name.toLowerCase().includes('male')) || ptVoices[0];
        } else {
            chosenVoice = ptVoices.find(v => v.name.toLowerCase().includes('maria') || v.name.toLowerCase().includes('francisca') || v.name.toLowerCase().includes('luciana') || v.name.toLowerCase().includes('google português') || v.name.toLowerCase().includes('female')) || ptVoices[0];
        }
        utterance.voice = chosenVoice;
    }

    // Altera o comportamento e estados do botão dinamicamente
    utterance.onstart = () => {
        isSpeaking = true;
        btnPlayAudio.innerHTML = '<i class="fas fa-stop"></i>';
    };

    utterance.onend = () => {
        isSpeaking = false;
        btnPlayAudio.innerHTML = '<i class="fas fa-volume-up"></i>';
    };

    window.speechSynthesis.speak(utterance);
}

btnPlayAudio.addEventListener('click', speak);

// Evento disparado para corrigir atrasos de carregamento de vozes assíncronas em navegadores baseados em Chromium
window.speechSynthesis.onvoiceschanged = () => {};