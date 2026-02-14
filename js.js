/ Sequence: cat.gif -> cat-heart.gif -> sorry.gif + text -> final text -> hearts

function startValentineSequence() {
    const container = document.getElementById('image-container');

    //  Show initial cat.gif
    const catImage = new Image();
    catImage.src = 'cat.gif';
    catImage.alt = 'Cat';
    container.appendChild(catImage);

    // After 2 seconds, show cat-heart.gif
    setTimeout(() => {
        container.innerHTML = '';
        const catHeart = new Image();
        catHeart.src = 'cat-heart.gif';
        catHeart.alt = 'Cat Heart';
        container.appendChild(catHeart);

        // After 2 seconds, hide cat-heart and show sorry GIF/text
        setTimeout(() => {
            container.innerHTML = '';
            const sorryContainer = document.getElementById('sorry-container');
            sorryContainer.style.display = 'block';
            setTimeout(() => sorryContainer.classList.add('show'), 50);

            // Start hearts after 0.5s
            setTimeout(createMagicalHearts, 500);


        }, 2000);

    }, 2000);
}

// Magical hearts floating
function createMagicalHearts() {
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '';
        heart.classList.add('heart');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 40 + 20) + 'px';
        heart.style.animationDuration = (Math.random() * 6 + 6) + 's';
        heart.style.setProperty('--drift', (Math.random() - 0.5) * 100 + 'px');
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 12000);
    }
    setTimeout(createMagicalHearts, 2000);
}

// Start sequence on page load
window.onload = startValentineSequence;