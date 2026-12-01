const navigation = document.querySelector('#navigation');
const navLinks = Array.from(navigation.querySelectorAll('a'));
const menu = document.querySelector('.menu');
const mobile = window.matchMedia('(max-width: 560px)');

function setMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'false';
  setMenu(open);
  if (open) navLinks[0].focus();
});
mobile.addEventListener('change', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || menu.getAttribute('aria-expanded') !== 'true') return;
  setMenu(false);
  menu.focus();
});
document.addEventListener('click', event => {
  if (!event.target.closest('header') || event.target.closest('header a')) setMenu(false);
});

function updateNavigation() {
  const [page, detail] = location.hash.slice(1).split('/');
  const legacyPages = ['plans', 'programs', 'shop'];
  let destination;

  if (legacyPages.includes(page)) destination = detail === 'team' ? 'contact' : 'coaching';
  if (page === 'process') destination = 'coaching';
  if (detail && (page === 'coaching' || page === 'contact')) destination = page;

  if (destination) {
    history.replaceState(null, '', '#' + destination);
    document.getElementById(destination).scrollIntoView();
  }

  const active = destination || (page === 'main' ? 'home' : page) || 'home';
  for (const link of navLinks) {
    if (link.hash === '#' + active) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
  setMenu(false);
}
navigation.closest('header').classList.add('menu-enabled');

const form = document.querySelector('#contact-form');
if (form) {
  window.addEventListener('hashchange', updateNavigation);
  updateNavigation();
  initContactForm(form);
}

function initContactForm(form) {
  const serviceField = form.elements.service;
  const formFields = form.querySelector('fieldset');
  const result = document.querySelector('#form-result');
  const accessKey = form.elements.access_key.value.trim();
  const deliveryError = 'Päringu saatmist ei õnnestunud kinnitada. Proovi uuesti või saada päring e-postiga.';

  function showFormStatus(message, state) {
    result.textContent = message;
    result.dataset.state = state;
    localize();
  }

  document.addEventListener('click', event => {
    const enquiry = event.target.closest('a[href="#contact"]');
    if (!enquiry || formFields.disabled || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    serviceField.value = enquiry.dataset.enquiryService ?? 'general';
    serviceField.dispatchEvent(new Event('input', { bubbles: true }));
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (formFields.disabled) return;

    const data = new FormData(form);
    const serviceLabel = serviceField.selectedOptions[0].firstChild;
    data.set('service', originalText.get(serviceLabel) ?? serviceLabel.textContent);
    data.set('access_key', accessKey);
    formFields.disabled = true;
    showFormStatus('Saadan päringut…', 'pending');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
        redirect: 'error',
        signal: AbortSignal.timeout(20000)
      });
      const reply = await response.json();
      if (response.ok && reply?.success === true) {
        form.reset();
        showFormStatus('Päring saadetud. Vastan sulle e-posti teel.', 'success');
      } else {
        showFormStatus(deliveryError, 'error');
      }
    } catch {
      showFormStatus(deliveryError, 'error');
    } finally {
      formFields.disabled = false;
    }
  });

  form.addEventListener('input', () => {
    result.textContent = '';
    delete result.dataset.state;
  });

  // Keep native submission disabled until the in-page handler and a key are available.
  if (accessKey) {
    document.querySelector('#contact-note').textContent = 'Täida allolev vorm ja kirjuta, millise teenuse vastu huvi tunned. Võtan sinuga ühendust e-posti teel.';
    formFields.hidden = false;
    formFields.disabled = false;
    localize();
  }
}
