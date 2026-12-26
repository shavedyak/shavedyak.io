// Opens and closes the topics in the AI section on phones. The other
// accordions on the page are driven by the exported Webflow interactions.
document.querySelectorAll('#section-ai .c-advisorycontent').forEach(function (row) {
  var text = row.nextElementSibling;
  function toggle() {
    var open = row.getAttribute('aria-expanded') !== 'true';
    row.setAttribute('aria-expanded', open);
    row.querySelector('.c-img').style.transform = open ? 'rotate(45deg)' : '';
    text.style.display = open ? 'block' : 'none';
    text.style.height = 'auto';
    text.style.padding = '14px 24px';
  }
  row.addEventListener('click', toggle);
  row.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    toggle();
  });
});
