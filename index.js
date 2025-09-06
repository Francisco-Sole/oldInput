const input = document.querySelector('.retro-input');
const sound = document.getElementById('typeSound');

input.addEventListener('keydown', () => {
    sound.currentTime = 0;
    sound.play();
});
