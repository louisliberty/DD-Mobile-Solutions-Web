// D&D Mobile Solutions — small site behaviors
(function () {
  var PHONE = '+18568897342';

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Booking form
  var form = document.getElementById('booking-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var button = form.querySelector('button[type="submit"]');

  function setStatus(msg, ok) {
    status.textContent = msg;
    status.classList.toggle('is-ok', !!ok);
    status.classList.toggle('is-error', !ok);
  }

  function smsFallback(data) {
    var body = 'Repair request from the website\n' +
      'Name: ' + (data.get('name') || '') + '\n' +
      'Phone: ' + (data.get('phone') || '') + '\n' +
      'Vehicle: ' + (data.get('vehicle') || '') + '\n' +
      'Location: ' + (data.get('location') || '') + '\n' +
      'Service: ' + (data.get('service') || '') + '\n' +
      'When: ' + (data.get('preferred_day') || '') + '\n' +
      'Details: ' + (data.get('details') || '');
    window.location.href = 'sms:' + PHONE + '?&body=' + encodeURIComponent(body);
    setStatus('Opening your messages app. If nothing happens, call or text 856-889-7342.', true);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var data = new FormData(form);

    // Not connected to Formspree yet: send the request as a text message instead.
    if (form.action.indexOf('YOUR_FORM_ID') !== -1) { smsFallback(data); return; }

    button.disabled = true;
    setStatus('Sending…', true);
    fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        form.reset();
        setStatus('Thanks! Dan will text or call you back shortly.', true);
      })
      .catch(function () {
        setStatus('Something went wrong. Please call or text 856-889-7342.', false);
      })
      .finally(function () { button.disabled = false; });
  });
})();
