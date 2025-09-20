/**
 * Contador Regressivo - Imigrante Viaja
 * Script para atualizar o contador em tempo real
 */

// Configuração da data alvo (30 dias a partir de hoje)
const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 30);

// Elementos do DOM
const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');

/**
 * Função para calcular o tempo restante
 * @returns {Object} Objeto com dias, horas, minutos e segundos
 */
function calculateTimeRemaining() {
    const now = new Date().getTime();
    const target = targetDate.getTime();
    const difference = target - now;

    // Se a data já passou, retorna zeros
    if (difference < 0) {
        return {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0
        };
    }

    // Calcula cada unidade de tempo
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return {
        days: days,
        hours: hours,
        minutes: minutes,
        seconds: seconds
    };
}

/**
 * Função para formatar números com zero à esquerda
 * @param {number} num - Número a ser formatado
 * @returns {string} Número formatado com dois dígitos
 */
function formatNumber(num) {
    return num.toString().padStart(2, '0');
}

/**
 * Função para atualizar o display do contador
 */
function updateCountdown() {
    const timeRemaining = calculateTimeRemaining();
    
    // Atualiza os elementos com animação suave
    if (daysElement) {
        updateElementWithAnimation(daysElement, formatNumber(timeRemaining.days));
    }
    if (hoursElement) {
        updateElementWithAnimation(hoursElement, formatNumber(timeRemaining.hours));
    }
    if (minutesElement) {
        updateElementWithAnimation(minutesElement, formatNumber(timeRemaining.minutes));
    }
    if (secondsElement) {
        updateElementWithAnimation(secondsElement, formatNumber(timeRemaining.seconds));
    }

    // Se o contador chegou a zero, pode executar uma ação
    if (timeRemaining.days === 0 && timeRemaining.hours === 0 && 
        timeRemaining.minutes === 0 && timeRemaining.seconds === 0) {
        onCountdownComplete();
    }
}

/**
 * Função para atualizar elemento com animação
 * @param {HTMLElement} element - Elemento a ser atualizado
 * @param {string} newValue - Novo valor
 */
function updateElementWithAnimation(element, newValue) {
    if (element.textContent !== newValue) {
        element.style.transform = 'scale(1.1)';
        element.style.transition = 'transform 0.2s ease';
        
        setTimeout(() => {
            element.textContent = newValue;
            element.style.transform = 'scale(1)';
        }, 100);
    }
}

/**
 * Função executada quando o contador chega a zero
 */
function onCountdownComplete() {
    // Aqui você pode adicionar ações quando o contador terminar
    console.log('Contador finalizado!');
    
    // Exemplo: mostrar uma mensagem
    const comingSoonTitle = document.querySelector('.coming-soon-title');
    if (comingSoonTitle) {
        comingSoonTitle.textContent = 'Estamos Aqui!';
        comingSoonTitle.style.color = '#5aac43';
    }
    
    // Parar o contador
    clearInterval(countdownInterval);
}

/**
 * Função para adicionar efeitos visuais aos círculos
 */
function addCircleEffects() {
    const circles = document.querySelectorAll('.countdown-circle');
    
    circles.forEach((circle, index) => {
        // Adiciona um delay diferente para cada círculo
        circle.style.animationDelay = `${index * 0.2}s`;
        
        // Adiciona evento de hover personalizado
        circle.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(5deg)';
        });
        
        circle.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

/**
 * Função para adicionar efeitos aos ícones sociais
 */
function addSocialEffects() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach((link, index) => {
        // Adiciona animação de entrada escalonada
        link.style.animationDelay = `${1.5 + (index * 0.1)}s`;
        
        // Adiciona efeito de pulso no hover
        link.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.6s ease-in-out';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.animation = '';
        });
    });
}

/**
 * Função de inicialização
 */
function init() {
    // Atualiza o contador imediatamente
    updateCountdown();
    
    // Adiciona efeitos visuais
    addCircleEffects();
    addSocialEffects();
    
    // Configura a atualização automática a cada segundo
    window.countdownInterval = setInterval(updateCountdown, 1000);
    
    console.log('Contador iniciado! Data alvo:', targetDate.toLocaleString('pt-BR'));
}

// Adiciona CSS para animação de pulso
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Inicializa quando o DOM estiver carregado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Adiciona funcionalidade de pausa/retomada do contador (para debug)
window.pauseCountdown = function() {
    if (window.countdownInterval) {
        clearInterval(window.countdownInterval);
        console.log('Contador pausado');
    }
};

window.resumeCountdown = function() {
    if (!window.countdownInterval) {
        window.countdownInterval = setInterval(updateCountdown, 1000);
        console.log('Contador retomado');
    }
};

// Função para definir uma nova data alvo (útil para testes)
window.setTargetDate = function(days, hours = 0, minutes = 0, seconds = 0) {
    const newTarget = new Date();
    newTarget.setDate(newTarget.getDate() + days);
    newTarget.setHours(newTarget.getHours() + hours);
    newTarget.setMinutes(newTarget.getMinutes() + minutes);
    newTarget.setSeconds(newTarget.getSeconds() + seconds);
    
    targetDate.setTime(newTarget.getTime());
    console.log('Nova data alvo definida:', targetDate.toLocaleString('pt-BR'));
};

