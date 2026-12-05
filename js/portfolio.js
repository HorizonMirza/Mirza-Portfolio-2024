function initializeAnimations() {
  const { AOS, gsap, TextPlugin, VanillaTilt } = window;

  if (AOS) {
    AOS.init({ once: true, duration: 2000 });
  } else {
    document.querySelectorAll('[data-aos]').forEach((element) => element.removeAttribute('data-aos'));
  }

  if (gsap) {
    if (TextPlugin) {
      const subtitle = document.querySelector('#home .lead');
      const text = subtitle.textContent;

      gsap.registerPlugin(TextPlugin);
      subtitle.textContent = '';
      gsap.to(subtitle, { duration: 2, delay: 1.5, text });
    }

    gsap.from('#home img', { duration: 1, rotateY: 360, opacity: 0 });
    gsap.from('.navbar', { duration: 1.5, y: '-100%', opacity: 0, ease: 'bounce' });
    gsap.from('#home h1', { duration: 1, y: -50, opacity: 0, delay: 0.5, ease: 'back' });
  }

  VanillaTilt?.init(document.querySelectorAll('.keyboards-box'), {
    max: 10,
    speed: 1000,
    glare: true,
  });
}

function initializeImagePreview(modalId, itemSelector, titleSelector, imageSelector) {
  const modal = document.getElementById(modalId);
  const title = modal.querySelector('.modal-title');
  const preview = modal.querySelector('[data-preview-image]');

  modal.addEventListener('show.bs.modal', (event) => {
    const item = event.relatedTarget?.closest(itemSelector);
    const itemTitle = item?.querySelector(titleSelector);
    const image = item?.querySelector(imageSelector);
    if (!itemTitle || !image) {
      event.preventDefault();
      return;
    }

    title.textContent = itemTitle.textContent;
    preview.src = image.src;
    preview.alt = image.alt;
  });
}

function initializeContactForm() {
  const section = document.getElementById('contact');
  const form = section.querySelector('form');
  const submitButton = form.querySelector('button[type="submit"]');
  const submitLabel = submitButton.querySelector('[data-submit-label]');
  const loadingLabel = submitButton.querySelector('[data-submit-loading]');
  const success = section.querySelector('[data-contact-status="success"]');
  const failure = section.querySelector('[data-contact-status="failure"]');

  for (const alert of [success, failure]) {
    alert.querySelector('.btn-close').addEventListener('click', () => alert.classList.add('d-none'));
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;

    success.classList.add('d-none');
    failure.classList.add('d-none');
    submitButton.disabled = true;
    submitLabel.classList.add('d-none');
    loadingLabel.classList.remove('d-none');

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
      });

      if (!response.ok) throw new Error('HTTP ' + response.status);
      success.classList.remove('d-none');
      form.reset();
    } catch (error) {
      failure.classList.remove('d-none');
      console.error('Contact form submission failed:', error);
    } finally {
      submitButton.disabled = false;
      submitLabel.classList.remove('d-none');
      loadingLabel.classList.add('d-none');
    }
  });
}

initializeContactForm();
initializeImagePreview('projectModal', '#gallery .card', '.card-title a', '.card-img-top');
initializeImagePreview('keyboardModal', '.keyboards-box', '.keyboard-name', '.keyboard-img');
initializeAnimations();
