// Sends the contact form to Formspree without leaving the page, then shows the
// success or error message next to the form.
document.addEventListener('submit', function (e) {
  var form = e.target;
  if (form.id !== 'wf-form-Email-Form') return;
  e.preventDefault();
  // Keep the Webflow script from also handling this form.
  e.stopImmediatePropagation();

  var button = form.querySelector('[type=submit]');
  if (button.disabled) return;
  var done = form.parentNode.querySelector('.w-form-done');
  var fail = form.parentNode.querySelector('.w-form-fail');
  var label = button.value;
  fail.style.display = 'none';
  button.disabled = true;
  button.value = button.getAttribute('data-wait') || label;

  fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: { Accept: 'application/json' }
  }).then(function (response) {
    if (!response.ok) throw new Error('Formspree returned ' + response.status);
    form.reset();
    form.style.display = 'none';
    done.style.display = 'block';
  }).catch(function () {
    fail.style.display = 'block';
    button.disabled = false;
    button.value = label;
  });
}, true);
