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
window.addEventListener('hashchange', updateNavigation);
updateNavigation();
navigation.closest('header').classList.add('menu-enabled');

const form = document.querySelector('#contact-form');
const serviceField = form.elements.service;

document.querySelector('#coaching').addEventListener('click', event => {
  const enquiry = event.target.closest('[data-enquiry-service]');
  if (!enquiry || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  serviceField.value = enquiry.dataset.enquiryService;
});

// Let the browser submit the form and let FormSubmit show any verification.
form.addEventListener('formdata', event => {
  const serviceLabel = serviceField.selectedOptions[0].firstChild;
  event.formData.set('service', originalText.get(serviceLabel) ?? serviceLabel.textContent);
});
