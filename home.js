const contact = document.getElementById('contact-dialog');

if (contact?.showModal) {
  for (const trigger of document.querySelectorAll('[data-contact]')) {
    trigger.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;

      event.preventDefault();
      contact.showModal();
    });
  }

  const form = contact.querySelector('.contact-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const values = new FormData(form);
    const organisation = values.get('organisation').trim();
    const details = [`Name: ${values.get('name').trim()}`, `Email: ${values.get('email').trim()}`];
    if (organisation) details.push(`Organisation: ${organisation}`);

    const message = values.get('message').trim().replace(/\r?\n/g, '\r\n');
    const body = [...details, '', message].join('\r\n');
    window.location.href = `${form.action}?subject=${encodeURIComponent('Kronus enquiry')}&body=${encodeURIComponent(body)}`;
  });
}
