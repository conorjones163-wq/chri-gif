

// Typing effect for greeting
const greetingText = "Hey Liv! You are truly precious, and I hope your Christmas is as wonderful as you are!! 🎄❤️";
const greetingElement = document.querySelector('.greeting');
let charIndex = 0;

function typeGreeting() {
    if (charIndex < greetingText.length) {
        greetingElement.textContent += greetingText.charAt(charIndex);
        charIndex++;
        setTimeout(typeGreeting, 80);
    }
}

// Create floating Christmas elements
const floatingElements = ['❄️', '🎄', '🎅', '🎁', '🦌', '⛄', '❤️'];
function createFloating() {
    const element = document.createElement('div');
    element.className = 'floating';
    element.style.position = 'absolute';
    element.textContent = floatingElements[Math.floor(Math.random() * floatingElements.length)];
    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = Math.random() * 100 + 'vh';
    element.style.fontSize = (Math.random() * 20 + 20) + 'px';
    element.style.pointerEvents = 'none';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        x: Math.random() * 100 - 50,
        rotation: Math.random() * 360,
        duration: Math.random() * 5 + 5,
        opacity: 0,
        ease: "none",
        onComplete: () => element.remove()
    });
}

// Initialize animations
window.addEventListener('load', () => {
    // Title animation
    gsap.to('h1', {
        opacity: 1,
        duration: 1,
        y: 20,
        ease: "bounce.out"
    });

    // Button animation
    gsap.to('.cta-button', {
        opacity: 1,
        duration: 1,
        y: -20,
        ease: "back.out"
    });

    // Start typing effect
    setTimeout(typeGreeting, 1000);

    // Create floating elements periodically
    setInterval(createFloating, 800);
});

// Button interactions
const btn = document.querySelector('.cta-button');
btn.addEventListener('mouseenter', () => {
    gsap.to(btn, { scale: 1.1, duration: 0.3 });
});

btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { scale: 1, duration: 0.3 });
});

btn.addEventListener('click', () => {
    gsap.to('body', {
        opacity: 0,
        duration: 1,
        onComplete: () => {
            window.location.href = 'cause.html'; 
        }
    });
});