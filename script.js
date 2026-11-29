// Milestone 4: JavaScript Added - Global Haulway
// 1. Mobile nav toggle  2. Project filter  3. Contact form validation  4. Atlanta weather (fetch)
// All interactions use native buttons, so they work with Tab, Enter and Space. No alert() is used.

document.addEventListener('DOMContentLoaded', function () {
  // --- 1. Mobile nav toggle (querySelector + addEventListener) ---
  var navToggle = document.querySelector('#nav-toggle');
  var siteNav = document.querySelector('#site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = siteNav.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.textContent = isOpen ? 'Close menu' : 'Menu';
    });
  }

  // --- 2. Project filter on the Our Services page ---
  var filterButtons = document.querySelectorAll('.filter-btn');
  var projectItems = document.querySelectorAll('.project-item');
  if (filterButtons.length > 0 && projectItems.length > 0) {
    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        filterButtons.forEach(function (btn) {
          btn.setAttribute('aria-pressed', 'false');
          btn.classList.remove('is-active');
        });
        button.setAttribute('aria-pressed', 'true');
        button.classList.add('is-active');
        var filter = button.getAttribute('data-filter');
        projectItems.forEach(function (item) {
          var show = filter === 'all' || item.getAttribute('data-category') === filter;
          item.hidden = !show;
        });
      });
    });
  }

  // --- 3. Contact form validation (about.html) ---
  var form = document.querySelector('#contact-form');
  if (form) {
    var fields = [
      { id: 'fullName', message: 'Please enter your full name.' },
      { id: 'emailAddr', message: 'Please enter a valid email address.', validate: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); } },
      { id: 'phoneNumber', message: 'Please enter your phone number.' },
      { id: 'serviceNeeded', message: 'Please choose a service.' },
      { id: 'messageText', message: 'Please enter your message.' }
    ];
    function showError(field) {
      var error = document.querySelector('#' + field.id + '-error');
      if (error) { error.textContent = field.message; }
      var input = document.querySelector('#' + field.id);
      if (input) { input.setAttribute('aria-invalid', 'true'); }
    }
    function clearError(field) {
      var error = document.querySelector('#' + field.id + '-error');
      if (error) { error.textContent = ''; }
      var input = document.querySelector('#' + field.id);
      if (input) { input.removeAttribute('aria-invalid'); }
    }
    function validateField(field) {
      var input = document.querySelector('#' + field.id);
      if (!input) { return true; }
      var value = input.value.trim();
      if (!value) { showError(field); return false; }
      if (field.validate && !field.validate(value)) { showError(field); return false; }
      clearError(field);
      return true;
    }
    fields.forEach(function (field) {
      var input = document.querySelector('#' + field.id);
      if (input) {
        input.addEventListener('input', function () { validateField(field); });
        input.addEventListener('change', function () { validateField(field); });
      }
    });
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var results = fields.map(validateField);
      var success = document.querySelector('#form-success');
      if (results.every(Boolean)) {
        if (success) { success.textContent = 'Thank you! Your message was received. We will contact you soon.'; }
        form.reset();
        fields.forEach(clearError);
      } else {
        if (success) { success.textContent = ''; }
        var firstBad = fields.find(function (field, index) { return !results[index]; });
        if (firstBad) {
          var badInput = document.querySelector('#' + firstBad.id);
          if (badInput) { badInput.focus(); }
        }
      }
    });
  }

  // --- 4. API Fetch (bonus): live Atlanta weather from Open-Meteo, no key needed ---
  var weatherOutput = document.querySelector('#weather-output');
  if (weatherOutput) {
    fetch('https://api.open-meteo.com/v1/forecast?latitude=33.75&longitude=-84.39&current=temperature_2m,weather_code&temperature_unit=fahrenheit&timezone=America%2FNew_York')
      .then(function (response) {
        if (!response.ok) { throw new Error('Weather request failed'); }
        return response.json();
      })
      .then(function (data) {
        var temp = data.current.temperature_2m;
        weatherOutput.textContent = 'Atlanta now: ' + temp + ' F - good weather to plan a haul.';
      })
      .catch(function () {
        weatherOutput.textContent = 'Atlanta weather is unavailable right now. Please try again later.';
      });
  }
});
