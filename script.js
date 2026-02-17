let player;
let idleTimer;
const idleTimeLimit = 15000; // 15 seconds
const videoOverlay = document.getElementById('videoOverlay');
const VIDEO_IDS = ['kfA1Nt-UCkk', '2uuPU2K_w9c', 'wK50680h7ko', 'Zd2w32HX-Hs', 'hE8Xu9gQtcQ', 'z5b9wOi5MZY', 'gNJDelCC1iA', '-wfEaOBVEG0', 'MWlOPz-uF-g', 'QBbBYA4_UP4']; // Added new video ID

// Load YouTube IFrame Player API code asynchronously
const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

function onYouTubeIframeAPIReady() {
    // Start with a random video initially
    const initialVideo = VIDEO_IDS[Math.floor(Math.random() * VIDEO_IDS.length)];
    player = new YT.Player('player', {
        height: '100%',
        width: '100%',
        videoId: initialVideo,
        playerVars: {
            'playsinline': 1,
            'controls': 0,
            'loop': 0, // Disable loop to detect end
            'mute': 1, // Start muted
            'autoplay': 0,
            'rel': 0
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

function onPlayerReady(event) {
    player.setPlaybackQuality('hd1080');
    resetTimer();
}

function onPlayerStateChange(event) {
    // If video ends (YT.PlayerState.ENDED = 0)
    if (event.data === YT.PlayerState.ENDED) {
        hideVideo();
    }
}

function showVideo() {
    // 1. Show "Darkness" (Overlay background is black)
    videoOverlay.classList.remove('hidden');
    videoOverlay.classList.add('visible');
    videoOverlay.classList.remove('video-playing'); // Ensure video is hidden initially

    // 2. Load and Play a RANDOM video
    if (player && typeof player.loadVideoById === 'function') {
        const randomVideoId = VIDEO_IDS[Math.floor(Math.random() * VIDEO_IDS.length)];
        player.loadVideoById(randomVideoId);
        player.unMute();
        // loadVideoById automatically plays, but we can ensure it
    }

    // 3. Wait 2 seconds before *revealing* the video (fading opacity in)
    setTimeout(() => {
        // Check if we are still "idle" (overlay still visible)
        if (videoOverlay.classList.contains('visible')) {
            videoOverlay.classList.add('video-playing'); // Fade in video
        }
    }, 2000);
}

function hideVideo() {
    if (videoOverlay.classList.contains('visible')) {
        // 1. Fade out video (return to black/darkness)
        videoOverlay.classList.remove('video-playing');

        // 2. Pause video immediately to stop sound
        if (player && typeof player.pauseVideo === 'function') {
            player.pauseVideo();
            player.seekTo(0);
        }

        // 3. Wait for video fade out (1s), THEN fade out the overlay
        // This ensures the "Darkness" phase is seen before showing the page
        setTimeout(() => {
            videoOverlay.classList.remove('visible');
            setTimeout(() => {
                videoOverlay.classList.add('hidden');
            }, 1000); // Wait for overlay fade out
        }, 1000); // Wait for video fade out (to black)
    }
}

function resetTimer() {
    // Detect activity
    if (videoOverlay.classList.contains('visible')) {
        hideVideo();
    }
    clearTimeout(idleTimer);
    idleTimer = setTimeout(showVideo, idleTimeLimit);
}

// Global event listeners for activity
window.onload = resetTimer;
document.onmousemove = resetTimer;
document.onkeypress = resetTimer;
document.onscroll = resetTimer;

// --- AUTH SIMULATION LOGIC ---
document.addEventListener('DOMContentLoaded', () => {
    const btnLogin = document.getElementById('btnLogin');
    const btnRegister = document.getElementById('btnRegister');
    const btnSubscribe = document.getElementById('btnSubscribe');

    function simulateLogin() {
        if (btnLogin) btnLogin.classList.add('hidden');
        if (btnRegister) btnRegister.classList.add('hidden');
        if (btnSubscribe) btnSubscribe.classList.remove('hidden');
        alert('¡Bienvenido! Ahora tienes acceso de usuario registrado.');
    }

    if (btnLogin) {
        btnLogin.addEventListener('click', (e) => {
            e.preventDefault();
            simulateLogin();
        });
    }

    if (btnRegister) {
        btnRegister.addEventListener('click', (e) => {
            e.preventDefault();
            simulateLogin(); // Treat registration as immediate login for demo
        });
    }
});