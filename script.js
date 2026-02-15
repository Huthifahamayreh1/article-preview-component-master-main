const shareBtn = document.querySelector('.share__button');
const authorContainer = document.querySelector('.article-preview__author');

shareBtn.addEventListener('click', () => {
   authorContainer.classList.toggle('is-shared');
    
    const isExpanded = shareBtn.getAttribute('aria-expanded') === 'true';
    shareBtn.setAttribute('aria-expanded', !isExpanded);
});

document.addEventListener('click', (e) => {
    if (!authorContainer.contains(e.target)) {
        authorContainer.classList.remove('is-shared');
        shareBtn.setAttribute('aria-expanded', 'false');
    }
});