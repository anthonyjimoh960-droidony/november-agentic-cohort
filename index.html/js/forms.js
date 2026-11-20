!(function () {
  'use strict';

  var forms = document.querySelectorAll('form[data-demo-form]');
  if (!forms.length) return;

  var DEMO_NOTE = ' This is a demo, so nothing was sent.';

  // Block past dates
  var now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  var today = now.toISOString().slice(0, 10);
  document.querySelectorAll('input[type="date"]').forEach(function (input) {
    input.min = today;
  });

  /* ---------- Validation ---------- */
  function errorFor(input) {
    var value = input.value.trim();

    if (input.required && !value) {
      return input.tagName === 'SELECT' ? 'Choose an option.' : 'This field is required.';
    }
    if (!value) return '';

    if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Enter a valid email address, like name@example.com.';
    }
    if (input.type === 'tel' && !/^\+?[0-9\s()-]{7,}$/.test(value)) {
      return 'Enter a valid phone number.';
    }
    if (input.type === 'date' && value < today) {
      return 'Choose today or a later date.';
    }
    if (input.type === 'number' && input.min && Number(value) < Number(input.min)) {
      return 'Enter a number of ' + input.min + ' or more.';
    }
    return '';
  }

  function setError(input, message) {
    var field = input.closest('.field');
    if (!field) return;
    var error = field.querySelector('.field-error');

    if (message) {
      if (!error) {
        error = document.createElement('p');
        error.className = 'field-error';
        error.id = input.id + '-error';
        field.appendChild(error);
      }
      error.textContent = message;
      field.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', error.id);
    } else {
      if (error) error.remove();
      field.classList.remove('has-error');
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }
  }

  function validate(form) {
    var firstInvalid = null;
    form.querySelectorAll('input, select, textarea').forEach(function (input) {
      if (input.type === 'radio') return;
      var message = errorFor(input);
      setError(input, message);
      if (message && !firstInvalid) firstInvalid = input;
    });
    return firstInvalid;
  }

  function showMessage(form, text, type) {
    var box = form.querySelector('.form-message');
    box.textContent = text;
    box.className = 'form-message is-' + type;
    box.hidden = false;
  }

  /* ---------- Order summary ---------- */
  function naira(amount) {
    return '\u20A6' + amount.toLocaleString('en-US');
  }

  function updateSummary() {
    var form = document.getElementById('order-form');
    var list = document.getElementById('summary-list');
    var emptyMsg = document.getElementById('summary-empty');
    var totalEl = document.getElementById('summary-total');
    var total = 0;

    list.innerHTML = '';
    form.querySelectorAll('input[type="number"]').forEach(function (input) {
      var qty = Math.max(0, Math.min(20, parseInt(input.value, 10) || 0));
      if (qty < 1) return;
      var cost = qty * Number(input.dataset.price);
      var name = input.closest('.order-item').querySelector('strong').textContent;

      var li = document.createElement('li');
      var label = document.createElement('span');
      var price = document.createElement('span');
      label.textContent = qty + ' x ' + name;
      price.textContent = naira(cost);
      li.append(label, price);
      list.appendChild(li);
      total += cost;
    });

    emptyMsg.hidden = total > 0;
    totalEl.textContent = naira(total);
    return total;
  }

  function updateMethod() {
    var form = document.getElementById('order-form');
    var delivery = form.elements.method.value === 'delivery';
    var address = document.getElementById('ord-address');
    document.getElementById('address-field').hidden = !delivery;
    address.required = delivery;
    if (!delivery) setError(address, '');
  }

  var orderForm = document.getElementById('order-form');
  if (orderForm) {
    orderForm.addEventListener('input', updateSummary);
    orderForm.addEventListener('change', updateMethod);
    updateSummary();
    updateMethod();
  }

  /* ---------- Confirmation messages ---------- */
  var confirmations = {
    'reservation-form': function (d) {
      return 'Thank you, ' + d.name + '. We have your request for ' + d.date + ' at ' + d.time + ' and will confirm by phone or email.';
    },
    'order-form': function (d) {
      return 'Thank you, ' + d.name + '. Your order is in and we will call you to confirm.';
    },
    'events-form': function (d) {
      return 'Thank you, ' + d.name + '. We have your enquiry and will reply within one working day.';
    },
    'contact-form': function (d) {
      return 'Thank you, ' + d.name + '. We have your message and will reply soon.';
    }
  };

  /* ---------- Wire up each form ---------- */
  forms.forEach(function (form) {
    form.addEventListener('focusout', function (e) {
      var input = e.target;
      if (input.matches('input, select, textarea') && input.type !== 'radio') {
        setError(input, errorFor(input));
      }
    });
    form.addEventListener('input', function (e) {
      var input = e.target;
      if (input.closest('.has-error')) setError(input, errorFor(input));
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var invalid = validate(form);
      if (invalid) {
        showMessage(form, 'Please fix the highlighted fields and try again.', 'error');
        invalid.focus();
        return;
      }

      if (form.id === 'order-form' && updateSummary() < 1) {
        showMessage(form, 'Add at least one dish to place your order.', 'error');
        return;
      }

      var data = Object.fromEntries(new FormData(form).entries());
      var build = confirmations[form.id];
      showMessage(form, (build ? build(data) : 'Thank you.') + DEMO_NOTE, 'success');

      form.reset();
      form.querySelectorAll('input, select, textarea').forEach(function (input) {
        setError(input, '');
      });
      if (form.id === 'order-form') {
        updateSummary();
        updateMethod();
      }
    });
  });
})();