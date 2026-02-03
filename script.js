// Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Botón Explorar del Hero
const exploreBtn = document.getElementById('exploreBtn');
exploreBtn.addEventListener('click', () => {
    document.getElementById('cultura').scrollIntoView({
        behavior: 'smooth'
    });
});

// Carrusel de Comida
let currentFoodIndex = 0;
const foodItems = document.querySelectorAll('.food-item');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function showFoodItem(index) {
    foodItems.forEach((item, i) => {
        item.classList.remove('active');
        if (i === index) {
            item.classList.add('active');
        }
    });
}

prevBtn.addEventListener('click', () => {
    currentFoodIndex = (currentFoodIndex - 1 + foodItems.length) % foodItems.length;
    showFoodItem(currentFoodIndex);
});

nextBtn.addEventListener('click', () => {
    currentFoodIndex = (currentFoodIndex + 1) % foodItems.length;
    showFoodItem(currentFoodIndex);
});

// Auto-avance del carrusel
setInterval(() => {
    currentFoodIndex = (currentFoodIndex + 1) % foodItems.length;
    showFoodItem(currentFoodIndex);
}, 5000);

// Filtro de Galería
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Actualizar botón activo
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        // Filtrar items
        galleryItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.classList.remove('hidden');
                item.style.animation = 'fadeInUp 0.5s ease';
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// Modal para Tarjetas de Turismo
const modal = document.getElementById('modal');
const closeModal = document.querySelector('.close');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');

const placeInfo = {
    'punta-cana': {
        title: 'Punta Cana',
        description: 'Punta Cana es uno de los destinos turísticos más populares del Caribe. Con más de 40 kilómetros de playas de arena blanca y aguas cristalinas color turquesa, es el lugar perfecto para relajarse y disfrutar del sol. Los resorts de lujo ofrecen todo incluido, deportes acuáticos, golf y vida nocturna vibrante.'
    },
    'santo-domingo': {
        title: 'Zona Colonial de Santo Domingo',
        description: 'La Zona Colonial es el corazón histórico de Santo Domingo, la primera ciudad europea establecida en América. Declarada Patrimonio de la Humanidad por la UNESCO en 1990, alberga la primera catedral, el primer hospital, la primera universidad y el primer palacio virreinal del Nuevo Mundo. Sus calles empedradas te transportan al siglo XV.'
    },
    'samana': {
        title: 'Península de Samaná',
        description: 'Samaná es famosa por el avistamiento de ballenas jorobadas que migran desde el Atlántico Norte entre enero y marzo. La península ofrece playas vírgenes, cascadas impresionantes como El Limón, y el Parque Nacional Los Haitises con sus manglares y formaciones rocosas. Es un paraíso natural y ecológico.'
    },
    'jarabacoa': {
        title: 'Jarabacoa',
        description: 'Conocida como "La Ciudad de la Eterna Primavera", Jarabacoa está ubicada en las montañas del centro del país. Es el destino ideal para el ecoturismo y los deportes de aventura: rafting, canyoning, parapente y senderismo. Cuenta con cascadas espectaculares como Jimenoa y Baiguate, y es la puerta de entrada al Pico Duarte, la montaña más alta del Caribe.'
    }
};

document.querySelectorAll('.tourism-card').forEach(card => {
    card.addEventListener('click', function() {
        const place = this.getAttribute('data-place');
        const info = placeInfo[place];
        
        modalTitle.textContent = info.title;
        modalDescription.textContent = info.description;
        modal.style.display = 'block';
    });
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Quiz sobre República Dominicana
const quizQuestions = [
    {
        question: '¿Cuál es la capital de la República Dominicana?',
        answers: ['Santiago', 'Santo Domingo', 'La Romana', 'San Pedro de Macorís'],
        correct: 1
    },
    {
        question: '¿Qué ritmo musical es originario de República Dominicana?',
        answers: ['Salsa', 'Merengue', 'Reggaeton', 'Cumbia'],
        correct: 1
    },
    {
        question: '¿Cuál es el deporte más popular en República Dominicana?',
        answers: ['Fútbol', 'Baloncesto', 'Béisbol', 'Voleibol'],
        correct: 2
    },
    {
        question: '¿Qué océanos rodean la República Dominicana?',
        answers: ['Pacífico y Atlántico', 'Atlántico y Caribe', 'Índico y Pacífico', 'Solo el Caribe'],
        correct: 1
    },
    {
        question: '¿Cuál es la montaña más alta del Caribe?',
        answers: ['Pico Isabel de Torres', 'Pico Duarte', 'Loma Nalga de Maco', 'Monte Cristi'],
        correct: 1
    },
    {
        question: '¿En qué año obtuvo la independencia la República Dominicana?',
        answers: ['1804', '1844', '1865', '1900'],
        correct: 1
    },
    {
        question: '¿Qué plato se conoce como "La Bandera Dominicana"?',
        answers: ['Mangú con salami', 'Arroz, habichuelas y carne', 'Sancocho', 'Chicharrón con yuca'],
        correct: 1
    },
    {
        question: '¿Qué país comparte la isla La Española con República Dominicana?',
        answers: ['Puerto Rico', 'Cuba', 'Haití', 'Jamaica'],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;
let answeredQuestions = 0;

const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');
const resultElement = document.getElementById('result');
const nextQuestionBtn = document.getElementById('nextQuestion');
const scoreElement = document.getElementById('score');
const totalQuestionsElement = document.getElementById('totalQuestions');

totalQuestionsElement.textContent = quizQuestions.length;

function loadQuestion() {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;
    answersElement.innerHTML = '';
    resultElement.classList.add('hidden');
    nextQuestionBtn.classList.add('hidden');

    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.classList.add('answer-btn');
        button.textContent = answer;
        button.addEventListener('click', () => checkAnswer(index, button));
        answersElement.appendChild(button);
    });
}

function checkAnswer(selectedIndex, button) {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const buttons = document.querySelectorAll('.answer-btn');
    
    // Deshabilitar todos los botones
    buttons.forEach(btn => btn.style.pointerEvents = 'none');

    if (selectedIndex === currentQuestion.correct) {
        button.classList.add('correct');
        resultElement.textContent = '¡Correcto! 🎉';
        resultElement.classList.add('correct');
        resultElement.classList.remove('incorrect');
        score++;
    } else {
        button.classList.add('incorrect');
        buttons[currentQuestion.correct].classList.add('correct');
        resultElement.textContent = '¡Incorrecto! La respuesta correcta está marcada en verde.';
        resultElement.classList.add('incorrect');
        resultElement.classList.remove('correct');
    }

    answeredQuestions++;
    scoreElement.textContent = score;
    resultElement.classList.remove('hidden');
    nextQuestionBtn.classList.remove('hidden');
}

nextQuestionBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion();
    } else {
        showFinalScore();
    }
});

function showFinalScore() {
    questionElement.textContent = '¡Quiz Completado!';
    answersElement.innerHTML = '';
    resultElement.textContent = `Tu puntuación final: ${score} de ${quizQuestions.length}`;
    resultElement.classList.remove('hidden', 'incorrect', 'correct');
    resultElement.style.fontSize = '1.5rem';
    resultElement.style.color = 'var(--primary-color)';
    
    nextQuestionBtn.textContent = 'Reiniciar Quiz';
    nextQuestionBtn.addEventListener('click', () => {
        currentQuestionIndex = 0;
        score = 0;
        answeredQuestions = 0;
        scoreElement.textContent = '0';
        nextQuestionBtn.textContent = 'Siguiente Pregunta';
        loadQuestion();
    }, { once: true });
}

// Iniciar el quiz
loadQuestion();

// Animación al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('.info-card, .tourism-card, .gallery-item').forEach(el => {
    observer.observe(el);
});

// Cambiar color de navbar al hacer scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 45, 98, 0.95)';
    } else {
        navbar.style.background = 'var(--primary-color)';
    }
});

console.log('🇩🇴 Bienvenido a la República Dominicana! 🏝️');
