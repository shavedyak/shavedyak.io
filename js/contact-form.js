// The old form posted to Webflow. Until a form service is chosen, open the
// visitor's email app with the message filled in.
document.addEventListener('submit', function (e) {
  var form = e.target;
  if (form.id !== 'wf-form-Email-Form') return;
  e.preventDefault();
  e.stopImmediatePropagation();
  var fields = form.querySelectorAll('.c-textfield, .c-messagefield');
  var name = fields[0].value;
  var email = fields[1].value;
  var message = fields[2].value;
  location.href = 'mailto:hello@shavedyak.io?subject=' +
    encodeURIComponent('Website enquiry from ' + name) +
    '&body=' + encodeURIComponent(message + '\n\n' + name + '\n' + email);
}, true);
