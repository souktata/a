// État du jeu
const gameState = {
    currentQuestion: 0,
    loveScore: 100,
    noButtonClickCount: 0,
    isNoButtonMoving: false,
    questions: [
        { text: "si aziz thbni akthar mel mloukhiya ?", emoji: "🤔 ❤️ 😈" },
        { text: "mazelt tra fiya martek ili thb tares byha?", emoji: "👑 💖 👫" },
        { text: "narsou ?", emoji: "💍 😁 🌟 💑" },
        { text: "hather bch thbni kol nhar (jaarb sa3dek koli la)?", emoji: "🌹 ♾️ 💕" },
        { text: "Finalement, veux-tu être mon Valentine?", emoji: "🎉 💌 ❤️" },
        {text:"w akher su2al, thbni akthar mel 3asal ?", emoji: "🍯 😍 🐝"},
        {text:"thbni akthar mel entrainemet ?", emoji: "🥛 💖 🐄"},
        {text:"thbni akthar mel chocolat ?", emoji: "🍫 😘 🍬"},
        {text: "bch thbni akthar men sgharna?", emoji: "👶 💓 🍼"},
        {text:"ferhan?", emoji: "😊 💕 🎉"},
        {text:"tkoun maya hyetek lkol ?", emoji: "👩‍❤️‍👨 💖 🌹"},
    ],
    yesMessages: [
        "ahaytyyy w bara ! 😍",
        "nhbkkkkkkkkkkkkkkk! 💖",
        "ouhh thobtttttttt! 💓",
        "ahsan w a7la w azyan tfol fy denya rak ! 🌟",
        "joutaimeee! 💕",
        "you are soooooooooooooo sexy ! ✨",
        "kiss me baby ! 😘",
        "hug me forever ! 🤗",
        "you are my everything ! 💘",
        "i'm so happy with you ! 😊",
        "you are the love of my life ! 🌹"
    ],
    noAttemptMessages: [
        "awedddd rak tjmch tkoul la sinon neblokik! 😉",
        "hasytek thb tkoul la ? 😱",
        "Impozibible!! 💔",
        "Haha! Tu ne peux pas amoughh! 😘",
        "narfk toksod OUI! ✨",
        "thbb tkoul la ? 😢",
        "thchmch tkoul la ? 😳",
    ],
    // Photos de la galerie (remplacez les URL par vos propres images)
    photos: [
        { src: "images/mneka.JPG", caption: "Notre premier rendez-vous ❤️" },
        { src: "images/hh.JPG", caption: "Ce jour parfait 💙" },
        { src: "images/wew.PNG", caption: "Toujours ensemble 🤍" },
        { src: "images/2.JPG", caption: "Nos aventures continuent 🌍" },
        { src: "images/3.JPG", caption: "Mon amour pour toi grandit chaque jour 💖"} ,
        { src: "images/88.JPG", caption: "Toi et moi, pour toujours 💑"} ,   
         { src: "images/5.JPG", caption: "Chaque moment avec toi est magique ✨"} ,
        
    ],
    currentPhotoIndex: 0
};

// Éléments DOM
const elements = {
    welcomeScreen: document.getElementById('welcome-screen'),
    gameScreen: document.getElementById('game-screen'),
    victoryScreen: document.getElementById('victory-screen'),
    startBtn: document.getElementById('start-btn'),
    yesBtn: document.getElementById('yes-btn'),
    noBtn: document.getElementById('no-btn'),
    questionText: document.getElementById('question-text'),
    questionNumber: document.getElementById('question-number'),
    currentLevel: document.getElementById('current-level'),
    loveScore: document.getElementById('love-score'),
    finalScore: document.getElementById('final-score'),
    feedback: document.getElementById('feedback'),
    blocker: document.getElementById('blocker'),
    playAgainBtn: document.getElementById('play-again'),
    seeGalleryBtn: document.getElementById('see-gallery'),
    seeGalleryVictory: document.getElementById('see-gallery-victory'),
    backToGalleryBtn: document.getElementById('back-to-gallery'),
    openGalleryModal: document.getElementById('open-gallery-modal'),
    loveMessages: document.getElementById('love-messages'),
    photoModal: document.getElementById('photo-modal'),
    closeModal: document.querySelector('.close-modal'),
    carouselImage: document.getElementById('carousel-image'),
    photoCaption: document.getElementById('photo-caption'),
    prevBtn: document.querySelector('.prev-btn'),
    nextBtn: document.querySelector('.next-btn')
};

const bgMusic = document.getElementById('bg-music');

// Initialisation
function initGame() {
    createBackgroundHearts();
    setupEventListeners();
    updateQuestion();
}

// Cœurs en fond (blanc, rouge, bleu)
function createBackgroundHearts() {
    const colors = ['#ffffff', '#b22222', '#2b2c2d'];
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart-bg');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = Math.random() * 100 + 'vh';
        heart.style.fontSize = (Math.random() * 30 + 15) + 'px';
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        heart.style.animationDuration = (Math.random() * 15 + 10) + 's';
        heart.style.animationDelay = Math.random() * 5 + 's';
        document.body.appendChild(heart);
    }
}

// Événements
function setupEventListeners() {
    elements.startBtn.addEventListener('click', startGame);
    elements.yesBtn.addEventListener('click', handleYesClick);
    elements.noBtn.addEventListener('click', handleNoClick);
    
    // Le bouton NON fuit au survol et au toucher
    elements.noBtn.addEventListener('mouseenter', moveNoButton);
    elements.noBtn.addEventListener('touchstart', moveNoButton);
    // Il fuit aussi dès qu'on bouge la souris près (optionnel)
    document.addEventListener('mousemove', (e) => {
        const noBtnRect = elements.noBtn.getBoundingClientRect();
        const mouseX = e.clientX, mouseY = e.clientY;
        const btnCenterX = noBtnRect.left + noBtnRect.width/2;
        const btnCenterY = noBtnRect.top + noBtnRect.height/2;
        const distance = Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY);
        if (distance < 150 && !gameState.isNoButtonMoving) {
            moveNoButton();
        }
    });

    elements.blocker.addEventListener('click', () => elements.blocker.style.display = 'none');
    elements.playAgainBtn.addEventListener('click', resetGame);
    
    // Retour galerie (redirection ou ouverture modale)
    const openGallery = () => openPhotoModal();
    elements.seeGalleryBtn?.addEventListener('click', openGallery);
    elements.seeGalleryVictory?.addEventListener('click', openGallery);
    elements.backToGalleryBtn?.addEventListener('click', openGallery);
    elements.openGalleryModal?.addEventListener('click', openGallery);

    // Modal
    elements.closeModal.addEventListener('click', closePhotoModal);
    window.addEventListener('click', (e) => {
        if (e.target === elements.photoModal) closePhotoModal();
    });
    elements.prevBtn.addEventListener('click', prevPhoto);
    elements.nextBtn.addEventListener('click', nextPhoto);
}

function startGame() {
    elements.welcomeScreen.classList.remove('active');
    elements.gameScreen.classList.add('active');
    bgMusic.volume = 0.3;
    bgMusic.play().catch(() => {}); // autoplay bloqué
}

// Gestion OUI
function handleYesClick() {
    gameState.loveScore += 50;
    elements.loveScore.textContent = gameState.loveScore;
    elements.feedback.textContent = gameState.yesMessages[gameState.currentQuestion];
    elements.feedback.style.color = '#272729';
    createFloatingMessage();
    
    setTimeout(() => {
        gameState.currentQuestion++;
        if (gameState.currentQuestion < gameState.questions.length) {
            updateQuestion();
        } else {
            showVictoryScreen();
        }
    }, 1500);
}

// Gestion NON : le bouton se cache carrément !
function handleNoClick(event) {
    event.preventDefault();
    event.stopPropagation();
    
    gameState.loveScore = Math.max(0, gameState.loveScore - 30);
    elements.loveScore.textContent = gameState.loveScore;
    gameState.noButtonClickCount++;
    
    // Affiche le bloqueur
    elements.blocker.style.display = 'flex';
    
    const msgIndex = Math.min(gameState.noButtonClickCount - 1, gameState.noAttemptMessages.length - 1);
    elements.feedback.textContent = gameState.noAttemptMessages[msgIndex];
    elements.feedback.style.color = '#b22222';
    
    // LE BOUTON NON DISPARAÎT PENDANT 2 SECONDES
    elements.noBtn.style.transition = 'all 0.2s';
    elements.noBtn.style.opacity = '0';
    elements.noBtn.style.pointerEvents = 'none';
    
    setTimeout(() => {
        elements.noBtn.style.opacity = '1';
        elements.noBtn.style.pointerEvents = 'auto';
        elements.blocker.style.display = 'none';
    }, 2000);
    
    // En plus, il bouge
    moveNoButton();
}

// Mouvement de FUITE du bouton NON (encore plus fort)
function moveNoButton() {
    if (gameState.isNoButtonMoving) return;
    gameState.isNoButtonMoving = true;
    
    const container = document.querySelector('.game-container');
    const containerRect = container.getBoundingClientRect();
    const btnRect = elements.noBtn.getBoundingClientRect();
    
    // On calcule une position aléatoire dans le conteneur, mais loin de la souris (amélioré)
    const maxX = containerRect.width - btnRect.width - 30;
    const maxY = containerRect.height - btnRect.height - 150;
    
    let newX = Math.random() * maxX;
    let newY = Math.random() * maxY;
    
    // Évite le bord supérieur (pour rester visible)
    newY = Math.max(20, newY);
    
    elements.noBtn.style.transition = 'all 0.4s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
    elements.noBtn.style.position = 'absolute';
    elements.noBtn.style.left = newX + 'px';
    elements.noBtn.style.top = newY + 'px';
    elements.noBtn.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;
    
    setTimeout(() => {
        gameState.isNoButtonMoving = false;
    }, 400);
}

function updateQuestion() {
    const q = gameState.questions[gameState.currentQuestion];
    elements.questionText.textContent = q.text;
    elements.questionNumber.textContent = gameState.currentQuestion + 1;
    elements.currentLevel.textContent = gameState.currentQuestion + 1;
    document.querySelector('.emoji-reaction').textContent = q.emoji;
    elements.feedback.textContent = "Clique sur ta réponse, mon amour! 💖";
    elements.feedback.style.color = '#b22222';
    
    // Réinitialise la position du bouton NON
    elements.noBtn.style.position = 'static';
    elements.noBtn.style.transform = 'none';
    elements.noBtn.style.transition = 'none';
}

function createFloatingMessage() {
    const msgs = elements.loveMessages.children;
    if (msgs.length === 0) return;
    const randomMsg = msgs[Math.floor(Math.random() * msgs.length)];
    const clone = randomMsg.cloneNode(true);
    clone.style.left = Math.random() * 80 + 10 + '%';
    clone.style.animation = 'floatUp 4s ease forwards';
    elements.loveMessages.appendChild(clone);
    setTimeout(() => clone.remove(), 4000);
}

function showVictoryScreen() {
    const finalScore = gameState.loveScore + (gameState.questions.length * 50);
    elements.finalScore.textContent = finalScore;
    elements.gameScreen.classList.remove('active');
    elements.victoryScreen.classList.add('active');
    createConfetti();
    bgMusic.volume = 0.2;
}

function createConfetti() {
    const container = document.getElementById('confetti-container');
    container.innerHTML = '';
    for (let i = 0; i < 70; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = ['#b22222', '#1e3a8a', '#ffffff', '#FFD700'][Math.floor(Math.random() * 4)];
        confetti.style.width = (Math.random() * 20 + 10) + 'px';
        confetti.style.height = confetti.style.width;
        confetti.style.animation = `confettiFall ${Math.random() * 3 + 3}s linear ${Math.random() * 2}s forwards`;
        container.appendChild(confetti);
        setTimeout(() => confetti.remove(), 6000);
    }
}

function resetGame() {
    gameState.currentQuestion = 0;
    gameState.loveScore = 100;
    gameState.noButtonClickCount = 0;
    elements.loveScore.textContent = gameState.loveScore;
    elements.noBtn.style.position = 'static';
    elements.noBtn.style.transform = 'none';
    elements.noBtn.style.transition = 'none';
    elements.noBtn.style.opacity = '1';
    elements.noBtn.style.pointerEvents = 'auto';
    elements.victoryScreen.classList.remove('active');
    elements.gameScreen.classList.add('active');
    updateQuestion();
}

/* ---------- GALERIE PHOTOS (MODAL) ---------- */
function openPhotoModal() {
    gameState.currentPhotoIndex = 0;
    updateCarousel();
    elements.photoModal.style.display = 'flex';
}

function closePhotoModal() {
    elements.photoModal.style.display = 'none';
}

function updateCarousel() {
    const photo = gameState.photos[gameState.currentPhotoIndex];
    elements.carouselImage.src = photo.src;
    elements.photoCaption.textContent = photo.caption;
}

function nextPhoto() {
    gameState.currentPhotoIndex = (gameState.currentPhotoIndex + 1) % gameState.photos.length;
    updateCarousel();
}

function prevPhoto() {
    gameState.currentPhotoIndex = (gameState.currentPhotoIndex - 1 + gameState.photos.length) % gameState.photos.length;
    updateCarousel();
}

// Initialisation
document.addEventListener('DOMContentLoaded', initGame);

// Ajout des confettis dans le CSS (à placer dans le fichier CSS si pas déjà présent)
const styleSheet = document.createElement("style");
styleSheet.innerHTML = `
    .confetti {
        position: absolute;
        width: 15px;
        height: 15px;
        background: #b22222;
        animation: confettiFall 5s linear forwards;
    }
    @keyframes confettiFall {
        0% { transform: translateY(-100px) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(styleSheet);
function createSparkles() {
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = Math.random() * 100 + 'vw';
        sparkle.style.top = Math.random() * 100 + 'vh';
        sparkle.style.animationDelay = Math.random() * 3 + 's';
        sparkle.style.width = (Math.random() * 6 + 2) + 'px';
        sparkle.style.height = sparkle.style.width;
        document.body.appendChild(sparkle);
    }
}