const gallery = document.querySelector('.gallery');
const images = document.querySelectorAll('.gallery img');

images.forEach(img => {
    img.addEventListener('click', 
        (e) => {
        e.stopPropagation(); 
        images.forEach(i => i.classList.remove('active'));
        img.classList.add('active');
    });
});

// document.addEventListener('click', () => {
//     images.forEach(i => i.classList.remove('active'));
// });

document.addEventListener('click', (e) => {
    // jeśli kliknięcie NIE było w galerii → reset
    if (!gallery.contains(e.target)) {
        images.forEach(i => i.classList.remove('active'));
    }
});


