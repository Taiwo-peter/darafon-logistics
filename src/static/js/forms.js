import { FORMS, CONSENT, fieldsOf, validate, summarise, lagosToday } from './form-schema.js';

const form = document.querySelector('form[data-form]');
if (form) init(form);

function init(form) {
  const id = form.dataset.form;
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type=submit]');
  const buttonLabel = button.textContent;
  const loadedAt = Date.now();
  let submissionId = crypto.randomUUID?.() ?? fallbackId();
  let attempted = false;
  let lastSent = '';

  form.noValidate = true; // our messages replace the browser's
  form.querySelector('fieldset.controls').disabled = false;

  const read = () => {
    const data = Object.fromEntries(new FormData(form));
    data[CONSENT.name] = form.elements[CONSENT.name].checked;
    return data;
  };

  // Links such as /request-a-quote/?service=dedicated-truck-hire preselect an option.
  for (const [key, value] of new URLSearchParams(location.search)) {
    const el = form.elements[key];
    if (el?.tagName === 'SELECT' && [...el.options].some((o) => o.value === value)) el.value = value;
  }

  const date = form.querySelector('input[type=date]');
  if (date) date.min = lagosToday();

  const conditional = fieldsOf(id).filter((f) => f.requiredIf);
  const weightNote = form.querySelector('.weight-note');
  const refresh = () => {
    const data = read();
    for (const f of conditional) {
      form.querySelector(`[data-field="${f.name}"]`).hidden = data[f.requiredIf[0]] !== f.requiredIf[1];
    }
    if (weightNote) {
      const tonnes = Number(data.weight) / (data.weightUnit === 'kg' ? 1000 : 1);
      weightNote.hidden = !(tonnes > 10);
    }
  };
  refresh();

  form.addEventListener('input', () => {
    refresh();
    if (attempted) showErrors(validate(id, read()).errors);
  });

  function showErrors(errors) {
    for (const wrap of form.querySelectorAll('[data-field]')) {
      const message = errors[wrap.dataset.field] || '';
      wrap.classList.toggle('has-error', Boolean(message));
      wrap.querySelector('.field-error').textContent = message;
      for (const el of wrap.querySelectorAll('input,select,textarea')) {
        if (message) el.setAttribute('aria-invalid', 'true');
        else el.removeAttribute('aria-invalid');
      }
    }
  }

  function focusFirstError() {
    form.querySelector('.has-error input, .has-error select, .has-error textarea')?.focus();
  }

  function showStatus(message, values) {
    status.replaceChildren();
    status.hidden = !message;
    if (!message) return;
    const p = document.createElement('p');
    p.textContent = message;
    status.append(p);
    if (values) {
      const text = `${FORMS[id].subject}\n\n${summarise(id, values)}`;
      const row = document.createElement('div');
      row.className = 'actions';
      row.append(
        link(`mailto:${form.dataset.email}?subject=${encodeURIComponent(`${FORMS[id].subject}: ${values.company}`)}&body=${encodeURIComponent(text)}`, 'Send by email instead'),
        link(`https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(text.slice(0, 1800))}`, 'Send on WhatsApp instead'),
      );
      status.append(row);
    }
    status.focus();
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    attempted = true;
    const data = read();
    const { values, errors } = validate(id, data);
    showErrors(errors);
    if (Object.keys(errors).length) {
      showStatus('');
      focusFirstError();
      return;
    }
    if (!form.dataset.endpoint) {
      showStatus('Your enquiry has not been sent: online submission is not available at the moment. Your details are still filled in below, and you can send them another way.', values);
      return;
    }

    // An unchanged retry reuses its id so the server can recognise it; an edited one is new.
    const snapshot = JSON.stringify(values);
    if (lastSent && lastSent !== snapshot) submissionId = crypto.randomUUID?.() ?? fallbackId();
    lastSent = snapshot;

    button.disabled = true;
    button.textContent = 'Sending…';
    showStatus('');
    try {
      const response = await fetch(`${form.dataset.endpoint}/${id}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          id: submissionId,
          elapsed: Date.now() - loadedAt,
          trap: data.confirm_ref || '',
          token: data['cf-turnstile-response'] || '',
          data: { ...values, consent: true },
        }),
        signal: AbortSignal.timeout?.(25000),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.ok === true) return showSuccess(result.reference, values);
      if (result.fields) {
        showErrors(result.fields);
        showStatus('Your enquiry has not been sent. Please correct the highlighted fields.');
        focusFirstError();
      } else {
        showStatus(`Your enquiry has not been sent. ${result.error || 'Something went wrong on our side.'} Your details are still filled in below, so you can try again or send them another way.`, values);
      }
    } catch {
      showStatus('We could not confirm that your enquiry was sent. Check your connection and try again; it will not be sent twice. You can also send it another way.', values);
    }
    button.disabled = false;
    button.textContent = buttonLabel;
    window.turnstile?.reset();
  });

  function showSuccess(reference, values) {
    const done = document.getElementById('form-done');
    done.querySelector('[data-ref]').textContent = reference;
    done.querySelector('[data-email]').textContent = values.email;
    form.hidden = true;
    done.hidden = false;
    done.focus();
    done.scrollIntoView({ block: 'center' });
  }
}

function link(href, text) {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = text;
  a.className = 'btn btn-outline';
  if (href.startsWith('https:')) { a.target = '_blank'; a.rel = 'noopener'; }
  return a;
}

function fallbackId() {
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
  const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}
