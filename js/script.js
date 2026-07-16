
AOS.init({
  duration:800,
  once:true
});

const initSmoothScroll = () => {
  document.querySelectorAll('a[href*="#"]:not([href="#"])').forEach(anchor => {
    const href = anchor.getAttribute('href');
    if (!href) return;

    const hashIndex = href.indexOf('#');
    if (hashIndex === -1) return;

    const targetId = href.slice(hashIndex + 1);
    if (!targetId) return;

    anchor.addEventListener('click', event => {
      const targetElement = document.getElementById(targetId);
      if (!targetElement) return;

      event.preventDefault();
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initContactForm();
  });
} else {
  initSmoothScroll();
  initContactForm();
}

const initContactForm = () => {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    status.textContent = 'Enviando mensaje...';
    status.className = 'mt-3 text-center text-muted';

    const formData = new FormData(form);
    const nextInput = form.querySelector('input[name="_next"]');

    if (nextInput) {
      const currentUrl = `${window.location.origin}${window.location.pathname}${window.location.search}`;
      nextInput.value = currentUrl;
    }

    try {
      const response = await fetch('https://formsubmit.co/ajax/mfeitosaudan@gmail.com', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Error en el envío');
      }

      const result = await response.json();
      if (result.success === 'true' || result.success === true || result.success === 'ok') {
        status.textContent = 'Mensaje enviado correctamente. Gracias.';
        status.className = 'mt-3 text-center text-success';
        form.reset();
      } else {
        throw new Error('Respuesta inesperada');
      }
    } catch (error) {
      status.textContent = 'No se pudo enviar el mensaje. Por favor intenta de nuevo.';
      status.className = 'mt-3 text-center text-danger';
    }
  });
};

