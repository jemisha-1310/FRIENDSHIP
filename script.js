// Typewriter Text
const storyText = "Welcome to our Little World of Unhinged Friendship! ✨ Get ready for full-screen chaotic videos, crazy captions, and pure golden memories. Happy Friendship Day! ❤️";
let textIndex = 0;

function typeWriter() {
    const storyContainer = document.getElementById('story');
    if (storyContainer && textIndex < storyText.length) {
        storyContainer.textContent += storyText.charAt(textIndex);
        textIndex++;
        setTimeout(typeWriter, 35);
    }
}

// Media Items Array (Updated captions for me.jpeg & zero cropping!)
const mediaFeed = [
    {
        type: 'image',
        src: 'assets/images/cover.jpeg',
        badge: '📸 Cover Story',
        caption: 'Warning: High levels of chaos ahead! 🚨',
        subtext: 'The iconic start of our favorite friendship timeline.',
        hashtags: '#IconicDuo #MainCharacters #ChaosStartsHere'
    },
    {
        type: 'image',
        src: 'assets/images/me.jpeg',
        badge: '👑 This Is Me!',
        caption: 'Okay so... starting this wild memory journey with ME! 👋✨',
        subtext: 'Your partner in crime, chief chaos coordinator, and best friend!',
        hashtags: '#ThisIsMe #YourBestie #StartingTheJourney #MainCharacter'
    },
    {
        type: 'video',
        src: 'assets/videos/video1.mp4',
        badge: '🎥 Live Blooper',
        caption: '0% braincells, 100% wheezing laughter 😂',
        subtext: 'This video clip single-handedly destroyed my vocal cords.',
        hashtags: '#CaughtOnCamera #ZeroRegrets #PureChaos'
    },
    {
        type: 'image',
        src: 'assets/images/friend1.jpeg',
        badge: '🌸 Model Behavior',
        caption: 'Who authorized you to look this photo-ready?! 📸',
        subtext: 'Posing like a Vogue cover while the rest of us panic.',
        hashtags: '#AestheticVibes #ModelStatus #CuteAlert'
    },
    {
        type: 'image',
        src: 'assets/images/friend2.jpeg',
        badge: '🤪 Unfiltered Energy',
        caption: 'We promised to take a "Normal" picture... 🤦‍♀️',
        subtext: 'Normal lasted for approximately 0.5 seconds.',
        hashtags: '#NoFilter #WildVibes #FunnyMoments'
    },
    {
        type: 'video',
        src: 'assets/videos/video2.mp4',
        badge: '🎥 Oscar Nominated',
        caption: 'Giving Oscar-winning dramatic performance 🥳🎬',
        subtext: 'Netflix better sign us for a reality TV show ASAP.',
        hashtags: '#Unscripted #RealityTV #PureEntertainment'
    },
    {
        type: 'image',
        src: 'assets/images/us1.jpeg',
        badge: '🔥 Certified Mess',
        caption: 'An illegal amount of nonsense in one picture 🚨',
        subtext: 'If anything broke or went wrong, it was totally not us!',
        hashtags: '#Troublemakers #UnstoppableDuo #GoodTimes'
    },
    {
        type: 'image',
        src: 'assets/images/us2.jpeg',
        badge: '🐾 Cute Overload',
        caption: 'Two weirdos matched in their natural habitat 🐹🐰',
        subtext: 'Life is 1000x better when someone matches your level of crazy.',
        hashtags: '#BestieGoals #CutePals #FuzzyVibes'
    },
    {
        type: 'video',
        src: 'assets/videos/video3.mp4',
        badge: '🎥 Core Memory',
        caption: 'My stomach STILL hurts from this exact moment! 🔓',
        subtext: 'A core memory living rent-free in my head forever.',
        hashtags: '#CoreMemory #NeverForget #LaughAttack'
    },
    {
        type: 'image',
        src: 'assets/images/us3.jpeg',
        badge: '☀️ Golden Hour',
        caption: 'Golden hour hits different with best friends ☀️✨',
        subtext: 'Collecting core memories like shiny rare Pokémon.',
        hashtags: '#GoldenHour #VibeCheckPassed #ShineBright'
    },
    {
        type: 'image',
        src: 'assets/images/us4.jpeg',
        badge: '🍕 Top Secret Ops',
        caption: 'Plotting world domination (or what to eat next) 🍕',
        subtext: '90% of our deep conversations revolve around food.',
        hashtags: '#FoodieDuo #TopSecret #Masterminds'
    },
    {
        type: 'video',
        src: 'assets/videos/video4.mp4',
        badge: '🎥 Blooper Reel',
        caption: 'Attempt #47 at being serious: FAILED 🎬',
        subtext: 'Lasted approximately 1 second before cracking up.',
        hashtags: '#GiggleOverload #FailedAttempt #Laughs'
    },
    {
        type: 'image',
        src: 'assets/images/us5.jpeg',
        badge: '🚀 To Infinity',
        caption: 'Thanks for always matching my chaotic energy ❤️',
        subtext: 'You know way too many of my secrets to ever leave.',
        hashtags: '#ForeverFriends #MatchingEnergy #SoulSisters'
    },
    {
        type: 'image',
        src: 'assets/images/us6.jpeg',
        badge: '🌈 Soft Aesthetics',
        caption: 'Vibe check status: 100% Succeeded 🌸',
        subtext: 'Soft pastel skies, bright giggles, and unmatched energy.',
        hashtags: '#VibeCheck #PastelVibes #HappyDays'
    },
    {
        type: 'image',
        src: 'assets/images/us8.jpeg',
        badge: '💕 Authentic Joy',
        caption: '100% Real, unedited, candid happiness 🎨',
        subtext: 'Real candid laughs over staged pictures any day!',
        hashtags: '#RealTalk #Authentic #BestMoments'
    },
    {
        type: 'image',
        src: 'assets/images/us9.jpeg',
        badge: '🌟 Room Lighter',
        caption: 'Lighting up every room with pure noise 💡',
        subtext: 'Thank you for bringing so much brightness into my life.',
        hashtags: '#ShineOn #BrightVibes #FriendsForever'
    },
    {
        type: 'image',
        src: 'assets/images/us10.jpeg',
        badge: '👵 Rocking Chairs Ready',
        caption: 'Friends until we are old and senile in rocking chairs! 👵',
        subtext: 'And then we will become new best friends all over again!',
        hashtags: '#ForeverAndEver #HappyFriendshipDay #BestiesForLife'
    }
];

let currentIndex = 0;

function renderMediaCard(index) {
    const cardContainer = document.getElementById('media-card');
    const counterBadge = document.getElementById('card-counter');
    const item = mediaFeed[index];

    // Reset card animation
    cardContainer.classList.remove('animated-card');
    void cardContainer.offsetWidth; 
    cardContainer.classList.add('animated-card');

    let mediaHTML = '';
    if (item.type === 'image') {
        mediaHTML = `<img src="${item.src}" class="card-media" alt="Memory" onerror="this.src='https://picsum.photos/800/1000?random=${index}'">`;
    } else {
        mediaHTML = `<video src="${item.src}" class="card-media" controls autoplay muted loop preload="metadata"></video>`;
    }

    cardContainer.innerHTML = `
        <span class="card-badge">${item.badge}</span>
        ${mediaHTML}
        <div class="card-overlay">
            <div class="card-caption">${item.caption}</div>
            <div class="card-subtext">${item.subtext}</div>
            <div class="card-hashtags">${item.hashtags}</div>
            <div class="card-actions">
                <button class="action-btn" onclick="react('💖')">💖 Love (<span>0</span>)</button>
                <button class="action-btn" onclick="react('😂')">😂 Laugh (<span>0</span>)</button>
                <button class="action-btn" onclick="react('🔥')">🔥 Slay (<span>0</span>)</button>
            </div>
        </div>
    `;

    if (counterBadge) {
        counterBadge.textContent = `${index + 1} / ${mediaFeed.length}`;
    }
}

function nextCard() {
    currentIndex = (currentIndex + 1) % mediaFeed.length;
    renderMediaCard(currentIndex);
}

function prevCard() {
    currentIndex = (currentIndex - 1 + mediaFeed.length) % mediaFeed.length;
    renderMediaCard(currentIndex);
}

function react(emoji) {
    triggerFireworks();
    const btn = event.currentTarget;
    const countSpan = btn.querySelector('span');
    countSpan.textContent = parseInt(countSpan.textContent) + 1;
}

// Fullscreen Toggle Logic
function toggleFullScreen() {
    const cardSection = document.getElementById('media-card');
    if (!document.fullscreenElement) {
        cardSection.requestFullscreen().catch(err => {
            alert(`Error attempting to enable full-screen mode: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

// Floating Hearts & Stars
const icons = ['💖', '✨', '🌸', '🦋', '⭐', '🎈', '🐰', '🐹'];

function createFloatingItem() {
    const container = document.getElementById('floating-container');
    if (!container) return;

    const item = document.createElement('div');
    item.className = 'floating-item';
    item.textContent = icons[Math.floor(Math.random() * icons.length)];
    item.style.left = Math.random() * 100 + 'vw';
    item.style.animationDuration = (Math.random() * 3 + 5) + 's';
    
    container.appendChild(item);
    setTimeout(() => item.remove(), 8000);
}

document.addEventListener('DOMContentLoaded', () => {
    typeWriter();
    renderMediaCard(0);
    setInterval(createFloatingItem, 400);
});

function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function toggleMusic() {
    const music = document.getElementById('bg-music');
    const musicStatus = document.getElementById('music-status');
    if (music.paused) {
        music.play().catch(() => console.log("Click page to enable music."));
        musicStatus.textContent = 'Pause Music 🎵';
    } else {
        music.pause();
        musicStatus.textContent = 'Play Music 🎵';
    }
}

function openGift(giftId) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    
    if (giftId === 'gift1') {
        modalBody.innerHTML = document.getElementById('gift1-content').innerHTML;
        modal.style.display = 'flex';
    } else if (giftId === 'gift2') {
        triggerFireworks();
        modalBody.innerHTML = "<h3>🎉 Happy Friendship Day! 🎉</h3><p>Thank you for being the absolute best friend in the world! ❤️✨</p>";
        modal.style.display = 'flex';
    }
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

function triggerFireworks() {
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.6 }
        });
    }
}
// Crazy Voice Passcode Logic
function startVoicePasscode() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const status = document.getElementById('lock-status');
    const micBtn = document.getElementById('mic-btn');

    if (!SpeechRecognition) {
        status.textContent = "Browser doesn't support mic recognition! Using emergency bypass...";
        setTimeout(unlockSite, 1500);
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    micBtn.classList.add('listening-active');
    status.textContent = "Listening... SAY IT LOUD! 🗣️";

    recognition.start();

    recognition.onresult = (event) => {
        const spokenPhrase = event.results[0][0].transcript.toLowerCase();
        status.textContent = `Heard: "${spokenPhrase}"`;

        // Check if phrase contains key words
        if (spokenPhrase.includes("love") || spokenPhrase.includes("thanu") || spokenPhrase.includes("i love you")) {
            status.textContent = "ACCESS GRANTED! 🎉❤️";
            micBtn.classList.remove('listening-active');
            setTimeout(unlockSite, 1000);
        } else {
            status.textContent = "❌ NOT LOUD OR LOVING ENOUGH! Try again!";
            micBtn.classList.remove('listening-active');
        }
    };

    recognition.onerror = (event) => {
        status.textContent = "Couldn't hear you properly! Try again 📢";
        micBtn.classList.remove('listening-active');
    };

    recognition.onend = () => {
        micBtn.classList.remove('listening-active');
    };
}

function unlockSite() {
    triggerFireworks();
    const lockScreen = document.getElementById('lock-screen');
    if (lockScreen) {
        lockScreen.style.transition = "opacity 0.6s ease";
        lockScreen.style.opacity = "0";
        setTimeout(() => lockScreen.remove(), 600);
    }
}

function bypassLock() {
    const code = prompt("Enter secret passkey:");
    if (code && code.toLowerCase() === "thanu") {
        unlockSite();
    } else {
        alert("Wrong secret passkey! You have to scream it! 😜");
    }
}