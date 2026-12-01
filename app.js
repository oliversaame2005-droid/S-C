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
  if (detail && (page === 'coaching' || page === 'contact')) {
    destination = page === 'coaching' && detail === 'process' ? 'process' : page;
  }

  if (destination) {
    history.replaceState(null, '', '#' + destination);
    document.getElementById(destination).scrollIntoView();
  }

  const active = destination || (page === 'main' ? 'home' : page) || 'home';
  for (const link of navLinks) {
    if (link.hash === '#' + active || (active === 'process' && link.hash === '#coaching')) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
  setMenu(false);
}
window.addEventListener('hashchange', updateNavigation);
updateNavigation();
navigation.closest('header').classList.add('menu-enabled');

// Local preview only. The disabled fieldset in the HTML prevents a native
// submission until this handler is installed, including when scripts fail.
const form = document.querySelector('#contact-form');
const serviceField = form.elements.service;
const preview = document.querySelector('#request-preview');
const previewFields = document.querySelector('#preview-fields');
const previewGuardian = document.querySelector('#preview-guardian');
const result = document.querySelector('#form-result');
const previewLabels = {
  service: 'Teenus',
  name: 'Nimi',
  email: 'E-posti aadress',
  sport: 'Spordiala',
  age: 'Sportlase vanus',
  message: 'Mida soovid arendada? (vabatahtlik)'
};

document.querySelector('#coaching').addEventListener('click', event => {
  const enquiry = event.target.closest('[data-enquiry-service]');
  if (!enquiry || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  serviceField.value = enquiry.dataset.enquiryService;
  serviceField.dispatchEvent(new Event('input', { bubbles: true }));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const serviceLabel = serviceField.selectedOptions[0].firstChild;
  data.set('service', originalText.get(serviceLabel) ?? serviceLabel.textContent);
  previewFields.replaceChildren();

  for (const [field, label] of Object.entries(previewLabels)) {
    const value = data.get(field)?.trim();
    if (!value) continue;
    const term = document.createElement('dt');
    term.textContent = label;
    const description = document.createElement('dd');
    if (field !== 'service') description.dataset.noTranslate = '';
    description.textContent = value;
    previewFields.append(term, description);
  }

  previewGuardian.hidden = !data.has('guardian');
  preview.hidden = false;
  result.textContent = 'Päringut ei saadetud. Saatmiseks kasuta ülalolevat e-posti aadressi.';
  localize();
});

form.addEventListener('input', () => {
  preview.hidden = true;
  previewFields.replaceChildren();
  result.textContent = '';
});
form.querySelector('fieldset').disabled = false;
