document.getElementById('show-love-btn').addEventListener('click', function() {
    const intro = document.getElementById('intro-screen');
    const message = document.getElementById('message-screen');

    // Yumuşak geçiş için intro'yu karartalım
    intro.style.opacity = '0';
    intro.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        intro.classList.add('hidden');
        message.classList.remove('hidden');
        
        // Buraya isterseniz konfeti veya kalp efekti kütüphanesi ekleyebilirsiniz
        createHearts();
    }, 500);
});

// Arka planda uçuşan küçük efektler oluşturalım
function createHearts() {
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '✨';
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heart.style.opacity = Math.random();
        heart.style.transition = `transform ${Math.random() * 3 + 2}s linear, opacity 2s`;
        
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.transform = `translateY(-120vh) rotate(${Math.random() * 360}deg)`;
            heart.style.opacity = '0';
        }, 100);

        setTimeout(() => heart.remove(), 5000);
    }
}
