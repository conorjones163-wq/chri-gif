// Reasons database - UPDATED FOR CHRISTMAS & LIV
const reasons = [
    { 
        text: "Liv, you are the most beautiful human being, and hope you have a happy Christmas and lots of joy! 🎄", 
        emoji: "🌟",
        gif: "gif1.gif" // Make sure you have these gifs
    },
    { 
        text: "Your smile lights up more than any Christmas tree ever could. 💡", 
        emoji: "😍",
        gif: "gif2.gif"
    },
    { 
        text: "I wish you all the magic, love, and warmth this holiday season. You deserve the world. 🌍", 
        emoji: "❄️",
        gif: "gif1.gif"
    },
    { 
        text: "Thank you for being you and for being special to me. ❤️", 
        emoji: "🎁",
        gif: "gif2.gif"
    }
];

// State management
let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
let isTransitioning = false;

// Create reason card with gif
function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';
    
    const text = document.createElement('div');
    text.className = 'reason-text';
    text.innerHTML = `${reason.emoji} ${reason.text}`;
    
    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Christmas Memory">`;
    
    card.appendChild(text);
    card.appendChild(gifOverlay);
    
    gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.5,
        ease: "back.out"
    });

    return card;
}

// Display new reason
function displayNewReason() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (currentReasonIndex < reasons.length) {
        // Clear previous card to keep it clean (Optional: remove this line to stack them)
        reasonsContainer.innerHTML = ''; 
        
        const card = createReasonCard(reasons[currentReasonIndex]);
        reasonsContainer.appendChild(card);
        
        // Update counter
        reasonCounter.textContent = `Gift ${currentReasonIndex + 1} of ${reasons.length}`;
        
        currentReasonIndex++;

        // Check if we should transform the button
        if (currentReasonIndex === reasons.length) {
            gsap.to(shuffleButton, {
                scale: 1.1,
                duration: 0.5,
                ease: "elastic.out",
                onComplete: () => {
                    shuffleButton.textContent = "Enter Our Winter Wonderland 🦌";
                    shuffleButton.classList.add('story-mode');
                    
                    // Show Ending Section
                    const teddyHug = document.querySelector('.teddy-hug');
                    const endingText = document.querySelector('.ending-text');
                    
                    gsap.to(teddyHug, { scale: 1, duration: 1, ease: "elastic.out(1, 0.3)" });
                    gsap.to(endingText, { opacity: 1, y: 0, duration: 1, delay: 0.5 });

                    shuffleButton.onclick = () => {
                        gsap.to('body', {
                            opacity: 0,
                            duration: 1,
                            onComplete: () => {
                                window.location.href = 'last.html';
                            }
                        });
                    };
                }
            });
        }
        
        // Create floating elements
        createFloatingElement();
        
        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    }
}

// Initialize button click
shuffleButton.addEventListener('click', () => {
    if(!shuffleButton.classList.contains('story-mode')){
        gsap.to(shuffleButton, {
            scale: 0.9,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });
        displayNewReason();
    }
});

// Floating elements function
function createFloatingElement() {
    const elements = ['❄️', '🎄', '🦌', '⛄', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 20 + 20) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -100, // Float up
        duration: Math.random() * 5 + 3,
        opacity: 0,
        onComplete: () => element.remove()
    });
}

