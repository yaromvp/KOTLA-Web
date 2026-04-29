// Inicializar iconos de Lucide
lucide.createIcons();

// Lógica de Modo Oscuro con Persistencia
const themeToggleBtn = document.getElementById('theme-toggle');
const themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
const themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');
const mobileThemeBtn = document.getElementById('mobile-theme-toggle');

function toggleTheme() {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('color-theme', isDark ? 'dark' : 'light');
    updateIcons();
}

function updateIcons() {
    const isDark = document.documentElement.classList.contains('dark');
    if (isDark) {
        themeToggleLightIcon.classList.remove('hidden');
        themeToggleDarkIcon.classList.add('hidden');
    } else {
        themeToggleDarkIcon.classList.remove('hidden');
        themeToggleLightIcon.classList.add('hidden');
    }
}

// Detectar preferencia guardada al cargar
if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
} else {
    document.documentElement.classList.remove('dark');
}

updateIcons();
themeToggleBtn.addEventListener('click', toggleTheme);
mobileThemeBtn.addEventListener('click', toggleTheme);

// Lógica simple para feedback visual en el envío del formulario
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', function () {
    const btn = contactForm.querySelector('button');
    btn.classList.add('btn-loading');
    btn.innerHTML = 'Enviando...';
});
