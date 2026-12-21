const bagCount = document.querySelectorAll('[data-bag-count]');
const savedCount = Number(localStorage.getItem('novelsVerseBagCount') || 0);
bagCount.forEach((element) => {
  element.textContent = String(savedCount);
});

const bagStatus = document.querySelector('.bag-status');
document.querySelectorAll('.add-to-bag').forEach((button) => {
  button.addEventListener('click', () => {
    const nextCount = Number(localStorage.getItem('novelsVerseBagCount') || 0) + 1;
    localStorage.setItem('novelsVerseBagCount', String(nextCount));
    bagCount.forEach((element) => {
      element.textContent = String(nextCount);
    });
    if (bagStatus) {
      bagStatus.textContent = `${button.dataset.product} added to your demo bag (${nextCount} ${nextCount === 1 ? 'item' : 'items'}).`;
    }
  });
});

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = [...contactForm.querySelectorAll('[required]')];
    let valid = true;
    fields.forEach((field) => {
      const pass = field.value.trim() && (field.type !== 'email' || field.checkValidity());
      field.classList.toggle('field-error', !pass);
      if (!pass) valid = false;
    });
    contactForm.querySelector('.form-status').textContent = valid
      ? 'Thanks for your note! This demo form is not connected yet.'
      : 'Please complete each field with valid information.';
  });
}
