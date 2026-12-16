import './styles/main.scss';

// ===== Модалка =====
const modal = document.querySelector('#modal');

function openModal() {
    modal.classList.add('modal--open');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal__close').focus();
}

function closeModal() {
    modal.classList.remove('modal--open');
    document.body.style.overflow = '';
}

document.querySelector('#openModal').addEventListener('click', openModal);
modal.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', closeModal));

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('modal--open')) closeModal();
});

// ===== Тема =====
const html = document.documentElement;
const toggle = document.querySelector('#themeToggle');

function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    toggle.textContent = theme === 'dark' ? '☀️ Тема' : '🌙 Тема';
}

applyTheme(localStorage.getItem('theme') || 'dark');

toggle.addEventListener('click', () => {
    applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});