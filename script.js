// Messages array
const messages = [
    "Từ lần đầu gặp em, anh đã cảm thấy có điều gì đó đặc biệt...",
    "Mỗi ngày trôi qua, cảm xúc trong anh ngày càng lớn dần...",
    "Em làm anh cười, làm anh vui, và làm trái tim anh đập nhanh hơn...",
    "Anh nghĩ về em mỗi ngày, mỗi đêm, và trong mọi khoảnh khắc...",
    "Em là ánh sáng trong cuộc sống của anh, là niềm vui mỗi ngày...",
    "Anh muốn ở bên em, chia sẻ mọi niềm vui và nỗi buồn...",
    "Và bây giờ, anh muốn nói với em điều này..."
];

let currentMessageIndex = 0;
let starsCreated = false;
let isMusicPlaying = false;

// Create stars background
function createStars() {
    if (starsCreated) return;
    starsCreated = true;
    
    const starsContainer = document.querySelector('.stars');
    const numberOfStars = 100;
    
    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

// Create floating hearts
function createHearts() {
    const heartsContainer = document.querySelector('.hearts');
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '💕';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 20000);
    }, 500);
}

// Show next message
function showNextMessage() {
    const messageText = document.getElementById('messageText');
    
    if (currentMessageIndex < messages.length) {
        messageText.textContent = messages[currentMessageIndex];
        messageText.style.animation = 'none';
        setTimeout(() => {
            messageText.style.animation = 'typewriter 0.5s steps(40)';
        }, 10);
        currentMessageIndex++;
        
        if (currentMessageIndex >= messages.length) {
            document.getElementById('nextBtn').textContent = 'Xem Câu Hỏi 💕';
        }
    } else {
        showFinalCard();
    }
}

// Show final card with question
function showFinalCard() {
    document.getElementById('confessionCard').classList.add('hidden');
    document.getElementById('finalCard').classList.remove('hidden');
    createFireworks();
}

// Handle Yes button
function handleYes() {
    const resultCard = document.getElementById('resultCard');
    const resultTitle = document.getElementById('resultTitle');
    const resultMessage = document.getElementById('resultMessage');
    const resultImage = document.getElementById('resultImage');
    const celebration = document.getElementById('celebration');
    
    // Hiện chữ và ảnh
    resultTitle.textContent = '💖 Yêu Em Nhiều! 💖';
    resultMessage.textContent = 'Cảm ơn em đã đồng ý! Anh sẽ cố gắng làm em hạnh phúc mỗi ngày! 💕';
    celebration.innerHTML = '';
    
    // Hiển thị ảnh
    resultImage.src = 'ảnh.jpg';
    resultImage.classList.remove('hidden');
    
    document.getElementById('finalCard').classList.add('hidden');
    resultCard.classList.remove('hidden');
    
    // Phát âm thanh ngay
    playSuccessSound();
    
    // Đợi chữ và ảnh hiện lên rồi mới bắn pháo hoa
    setTimeout(() => {
        createMoreFireworks();
    }, 800); // Đợi 0.8 giây để chữ và ảnh hiện lên trước
}

// Handle No button (with escape mechanic)
function handleNo() {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    
    // Move the button away
    const maxAttempts = 5;
    let attempts = 0;
    
    const moveButton = () => {
        if (attempts < maxAttempts) {
            const randomX = Math.random() * 200 - 100;
            const randomY = Math.random() * 200 - 100;
            noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
            noBtn.style.transition = 'transform 0.3s ease';
            attempts++;
        } else {
            // After max attempts, show a message
            const resultCard = document.getElementById('resultCard');
            const resultTitle = document.getElementById('resultTitle');
            const resultMessage = document.getElementById('resultMessage');
            const celebration = document.getElementById('celebration');
            
            resultTitle.textContent = '😊';
            resultMessage.textContent = 'Anh biết em sẽ nói "Có" mà! Hãy thử lại nhé! 💕';
            celebration.innerHTML = '💕';
            
            document.getElementById('finalCard').classList.add('hidden');
            resultCard.classList.remove('hidden');
            
            // Reset button position
            setTimeout(() => {
                noBtn.style.transform = 'translate(0, 0)';
                attempts = 0;
            }, 2000);
        }
    };
    
    moveButton();
}

// Create fireworks effect
function createFireworks() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createFirework();
        }, i * 150);
    }
}

let fireworkInterval = null;
function createMoreFireworks() {
    // Dừng interval cũ nếu có
    if (fireworkInterval) {
        clearInterval(fireworkInterval);
    }
    // Tạo pháo hoa ít thường xuyên hơn
    fireworkInterval = setInterval(() => {
        createFirework();
    }, 800);
}

function createFirework() {
    const startX = Math.random() * 100;
    const startY = window.innerHeight;
    
    // Tạo trái tim bay lên
    const firework = document.createElement('div');
    firework.style.position = 'fixed';
    firework.style.left = startX + '%';
    firework.style.bottom = '0px';
    firework.style.fontSize = '30px';
    firework.textContent = '💕';
    firework.style.pointerEvents = 'none';
    firework.style.zIndex = '1000';
    firework.style.animation = 'fireworkShoot 1.2s ease-out forwards';
    
    document.body.appendChild(firework);
    
    // Khi pháo hoa đến đỉnh, tạo hiệu ứng nổ
    setTimeout(() => {
        firework.remove();
        // Nổ ở khoảng 20-30% từ đỉnh màn hình
        const explodeY = window.innerHeight * 0.25;
        createFireworkExplosion(startX, explodeY);
    }, 1200);
}

function createFireworkExplosion(x, y) {
    const emojis = ['💕', '💖', '💗', '💓', '💝', '❤️'];
    const particleCount = 8; // Giảm từ 15 xuống 8
    
    // Tính toán vị trí pixel từ phần trăm
    const xPixel = (x / 100) * window.innerWidth;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = xPixel + 'px';
        particle.style.top = y + 'px';
        particle.style.fontSize = '28px';
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        
        // Tính toán hướng bay của các hạt
        const angle = (Math.PI * 2 * i) / particleCount;
        const distance = 120 + Math.random() * 80;
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;
        
        // Sử dụng transform trực tiếp với requestAnimationFrame tối ưu
        particle.style.willChange = 'transform, opacity';
        particle.style.transform = 'translate(0, 0) scale(0.5)';
        particle.style.opacity = '1';
        
        document.body.appendChild(particle);
        
        // Animate với requestAnimationFrame nhưng tối ưu hơn
        let startTime = Date.now();
        const duration = 1200;
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 2);
            
            const currentX = endX * easeOut;
            const currentY = endY * easeOut;
            const scale = 0.5 + (1.2 - 0.5) * Math.sin(progress * Math.PI);
            const rotate = progress * 360;
            const opacity = 1 - progress;
            
            particle.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale}) rotate(${rotate}deg)`;
            particle.style.opacity = opacity;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                particle.style.willChange = 'auto';
                particle.remove();
            }
        };
        
        requestAnimationFrame(animate);
    }
}

// Add firework animation
const style = document.createElement('style');
style.textContent = `
    @keyframes firework {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: scale(2) rotate(360deg);
            opacity: 0;
        }
    }
    @keyframes fireworkShoot {
        0% {
            transform: translateY(0) scale(0.8) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: translateY(-40vh) scale(1.2) rotate(180deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-80vh) scale(1.5) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Play success sound (using Web Audio API for a simple beep)
function playSuccessSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 523.25; // C note
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

// Music control
function toggleMusic() {
    const music = document.getElementById('backgroundMusic');
    const musicBtn = document.getElementById('musicBtn');
    const musicIcon = document.getElementById('musicIcon');
    
    if (isMusicPlaying) {
        music.pause();
        musicIcon.textContent = '🔇';
        musicBtn.classList.add('muted');
        isMusicPlaying = false;
    } else {
        music.play().catch(error => {
            console.log('Không thể phát nhạc tự động. Người dùng cần tương tác trước.');
        });
        musicIcon.textContent = '🎵';
        musicBtn.classList.remove('muted');
        isMusicPlaying = true;
    }
}

// Initialize music button
document.getElementById('musicBtn').addEventListener('click', toggleMusic);

// Try to play music when user interacts (required by browsers)
function startMusicOnInteraction() {
    const music = document.getElementById('backgroundMusic');
    const musicBtn = document.getElementById('musicBtn');
    const musicIcon = document.getElementById('musicIcon');
    
    music.volume = 0.5; // Set volume to 50%
    
    // Try to play music
    music.play().then(() => {
        isMusicPlaying = true;
        musicIcon.textContent = '🎵';
        musicBtn.classList.remove('muted');
    }).catch(error => {
        // Music will start when user clicks the button
        isMusicPlaying = false;
        musicIcon.textContent = '🔇';
        musicBtn.classList.add('muted');
    });
}

// Event listeners
document.getElementById('startBtn').addEventListener('click', () => {
    document.getElementById('mainCard').classList.add('hidden');
    document.getElementById('confessionCard').classList.remove('hidden');
    showNextMessage();
    // Start music when user clicks start
    if (!isMusicPlaying) {
        startMusicOnInteraction();
    }
});

document.getElementById('nextBtn').addEventListener('click', showNextMessage);

document.getElementById('yesBtn').addEventListener('click', handleYes);

document.getElementById('noBtn').addEventListener('click', handleNo);
document.getElementById('noBtn').addEventListener('mouseenter', () => {
    if (Math.random() > 0.5) {
        const randomX = Math.random() * 50 - 25;
        const randomY = Math.random() * 50 - 25;
        document.getElementById('noBtn').style.transform = `translate(${randomX}px, ${randomY}px)`;
    }
});

// Initialize
window.addEventListener('load', () => {
    createStars();
    createHearts();
    // Set initial music state
    const music = document.getElementById('backgroundMusic');
    music.volume = 0.5; // Set volume to 50%
});
