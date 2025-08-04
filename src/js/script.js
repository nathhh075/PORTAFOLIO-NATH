const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

function toggleTheme() {
    const body = document.body;

    if (body.classList.contains('dark-theme')) {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
    } else {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
    }
  }

  // Establecer un tema por defecto al cargar la página
  window.addEventListener('DOMContentLoaded', () => {
    if (!document.body.classList.contains('dark-theme') && !document.body.classList.contains('light-theme')) {
      document.body.classList.add('light-theme');
    }
  });


