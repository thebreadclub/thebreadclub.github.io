/*
 * The Bread Club: workshop inquiry.
 * One question per screen. Answers collect as tags at the top, then the visitor sees the
 * message on a note card and sends it to Eliana on WhatsApp. Nothing is saved anywhere.
 */
(function () {
  'use strict';

  var t = BreadClubI18n.t;

  var STEPS = [
    { id: 'occasion', options: ['birthday', 'mitzvah', 'bridal', 'friends', 'team', 'community', 'holiday', 'family', 'date', 'gift', 'fun', 'other'] },
    { id: 'level', options: ['first', 'deep', 'unsure'] },
    { id: 'people', options: ['2-5', '6-10', '11-20', '20+', 'unsure'] },
    { id: 'where', options: ['ours', 'yours', 'unsure'] },
    { id: 'when' },
    { id: 'name' },
    { id: 'preview' }
  ];
  var QUESTIONS = STEPS.length - 1; // the preview isn't a question

  var answers = {};
  var current = 0;

  var steps, chips, bar, count, back, next;

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'className') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  function optionText(step, value) { return t('wk.' + step + '.' + value); }

  // ---- what each answer reads as -------------------------------------------

  function whenText() {
    if (answers.flexible) return t('wk.when.flexible');
    if (!answers.date) return '';
    return BreadClubI18n.formatDay(answers.date, { year: 'numeric' });
  }

  // In the tags the visitor reads "At your place"; in the message to us it becomes "At my place".
  function whereText(inMessage) {
    if (!answers.where) return '';
    var s = inMessage ? t('wk.msgWhere.' + answers.where) : optionText('where', answers.where);
    if (answers.where === 'yours' && answers.city) s += ', ' + answers.city;
    return s;
  }

  function summary(inMessage) {
    return [
      { step: 0, key: 'occasion', value: answers.occasion && optionText('occasion', answers.occasion) },
      { step: 1, key: 'level', value: answers.level && optionText('level', answers.level) },
      { step: 2, key: 'people', value: answers.people && optionText('people', answers.people) },
      { step: 3, key: 'where', value: whereText(inMessage) },
      { step: 4, key: 'when', value: whenText() }
    ];
  }

  function message() {
    var lines = [t('wk.msg.hello')];
    lines.push('');
    summary(true).forEach(function (row) {
      if (row.value) lines.push(t('wk.msg.' + row.key) + ': ' + row.value);
    });
    if (answers.note) lines.push(t('wk.msg.note') + ': ' + answers.note);
    lines.push('');
    lines.push(answers.name ? t('wk.msg.thanksName', { name: answers.name }) : t('wk.msg.thanks'));
    return lines.join('\n');
  }

  function whatsappHref() {
    return BreadClub.whatsappLink(BreadClubConfig.bakers[0].phone, message());
  }

  // ---- is this step answered? ----------------------------------------------

  function done(i) {
    var id = STEPS[i].id;
    if (id === 'where') return !!answers.where && (answers.where !== 'yours' || !!answers.city);
    if (id === 'when') return !!answers.flexible || !!answers.date;
    if (id === 'name') return !!answers.name;
    if (id === 'preview') return true;
    return !!answers[id];
  }

  // ---- screens -------------------------------------------------------------

  function cards(step, onPick) {
    var list = el('div', { className: 'wk-cards wk-cards--' + step.id, role: 'radiogroup', 'aria-labelledby': 'wk-q' });
    step.options.forEach(function (value) {
      var on = answers[step.id] === value;
      var b = el('button', {
        type: 'button', className: 'wk-card' + (on ? ' is-on' : ''), role: 'radio',
        'aria-checked': on ? 'true' : 'false', 'data-value': value
      }, [el('span', { className: 'wk-card__title', text: optionText(step.id, value) })]);
      var hint = 'wk.' + step.id + '.' + value + '.hint';
      if (BreadClubI18n.has(hint)) b.appendChild(el('span', { className: 'wk-card__hint', text: t(hint) }));
      b.addEventListener('click', function () { onPick(value); });
      list.appendChild(b);
    });
    return list;
  }

  function field(id, label, attrs) {
    var input = el(attrs.multiline ? 'textarea' : 'input', Object.assign({ id: id, className: 'wk-input' }, attrs.input));
    return el('div', { className: 'wk-field' }, [el('label', { for: id, className: 'label', text: label }), input]);
  }

  function screen(i) {
    var step = STEPS[i];
    var wrap = el('div', { className: 'wk-step', 'data-step': step.id });
    wrap.appendChild(el('h3', { className: 'wk-q display', id: 'wk-q', tabindex: '-1', text: t('wk.' + step.id + '.q') }));
    var sub = 'wk.' + step.id + '.sub';
    if (BreadClubI18n.has(sub)) wrap.appendChild(el('p', { className: 'wk-sub tagline', text: t(sub) }));

    if (step.options) {
      wrap.appendChild(cards(step, function (value) {
        answers[step.id] = value;
        if (step.id === 'where' && value === 'yours') {
          render(); // show the city box
          var city = document.getElementById('wk-city');
          if (city) city.focus();
          return;
        }
        render();
        window.setTimeout(function () { go(i + 1); }, 260);
      }));
      if (step.id === 'where' && answers.where === 'yours') {
        var f = field('wk-city', t('wk.where.city'), { input: { type: 'text', autocomplete: 'address-level2', value: answers.city || '' } });
        wrap.appendChild(f);
        f.querySelector('input').addEventListener('input', function (e) { answers.city = e.target.value.trim(); update(); });
      }
    }

    if (step.id === 'when') {
      var date = field('wk-date', t('wk.when.date'), { input: { type: 'date', min: today(), value: answers.date || '' } });
      date.querySelector('input').addEventListener('input', function (e) {
        answers.date = e.target.value; if (answers.date) answers.flexible = false; render();
      });
      var flex = el('button', {
        type: 'button', className: 'wk-card wk-card--wide' + (answers.flexible ? ' is-on' : ''),
        'aria-pressed': answers.flexible ? 'true' : 'false', id: 'wk-flexible'
      }, [el('span', { className: 'wk-card__title', text: t('wk.when.flexible') }),
        el('span', { className: 'wk-card__hint', text: t('wk.when.flexible.hint') })]);
      flex.addEventListener('click', function () {
        answers.flexible = !answers.flexible; if (answers.flexible) answers.date = '';
        render();
        if (answers.flexible) window.setTimeout(function () { go(i + 1); }, 260);
      });
      wrap.appendChild(date);
      wrap.appendChild(el('p', { className: 'wk-or label', text: t('wk.or') }));
      wrap.appendChild(flex);
    }

    if (step.id === 'name') {
      var name = field('wk-name', t('wk.name.label'), { input: { type: 'text', autocomplete: 'name', value: answers.name || '' } });
      var note = field('wk-note', t('wk.note.label'), { multiline: true, input: { rows: '3', placeholder: t('wk.note.placeholder') } });
      note.querySelector('textarea').value = answers.note || '';
      name.querySelector('input').addEventListener('input', function (e) { answers.name = e.target.value.trim(); update(); });
      note.querySelector('textarea').addEventListener('input', function (e) { answers.note = e.target.value.trim(); });
      wrap.appendChild(name);
      wrap.appendChild(note);
    }

    if (step.id === 'preview') {
      wrap.appendChild(el('div', { className: 'wk-note', id: 'wk-message' }, [
        el('p', { className: 'wk-note__to label', text: t('wk.preview.to') }),
        el('p', { className: 'wk-note__body', text: message() })
      ]));
      wrap.appendChild(el('a', { className: 'btn wk-send', id: 'wk-send', href: whatsappHref(), target: '_blank', rel: 'noopener', text: t('wk.send') }));
      wrap.appendChild(el('p', { className: 'wk-small', text: t('wk.preview.small') }));
    }
    return wrap;
  }

  function today() {
    var d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  // ---- top of the form: progress and answer tags ---------------------------

  function update() {
    var shown = Math.min(current + 1, QUESTIONS);
    bar.style.width = (current >= QUESTIONS ? 100 : (current / QUESTIONS) * 100) + '%';
    count.textContent = current >= QUESTIONS ? t('wk.ready') : t('wk.count', { n: shown, total: QUESTIONS });

    chips.innerHTML = '';
    summary().forEach(function (row) {
      if (!row.value) return;
      var b = el('button', { type: 'button', className: 'wk-chip', 'aria-label': t('wk.change', { what: row.value }) },
        [el('span', { text: row.value })]);
      b.addEventListener('click', function () { go(row.step); });
      chips.appendChild(el('li', {}, [b]));
    });

    back.hidden = current === 0;
    next.hidden = current >= QUESTIONS;
    next.disabled = !done(current);
    next.textContent = current === QUESTIONS - 1 ? t('wk.review') : t('wk.next');
  }

  function render() {
    steps.innerHTML = '';
    steps.appendChild(screen(current));
    update();
  }

  function go(i, keepFocus) {
    if (i < 0 || i > QUESTIONS) return;
    var forward = i > current;
    current = i;
    render();
    var s = steps.firstChild;
    s.classList.add(forward ? 'is-entering' : 'is-entering-back');
    window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { s.classList.remove('is-entering', 'is-entering-back'); }); });
    if (!keepFocus) {
      var q = document.getElementById('wk-q');
      if (q) q.focus({ preventScroll: true });
      var top = document.getElementById('plan').getBoundingClientRect().top;
      if (top < 0) document.getElementById('plan').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    steps = document.getElementById('wk-steps');
    if (!steps) return;
    chips = document.getElementById('wk-chips');
    bar = document.getElementById('wk-bar');
    count = document.getElementById('wk-count');
    back = document.getElementById('wk-back');
    next = document.getElementById('wk-next');

    back.addEventListener('click', function () { go(current - 1); });
    next.addEventListener('click', function () { if (done(current)) go(current + 1); });
    document.getElementById('wk-form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (done(current)) go(current + 1);
    });
    chips.setAttribute('aria-label', t('wk.chips'));
    document.addEventListener('bc:lang', function () { chips.setAttribute('aria-label', t('wk.chips')); render(); });
    render();
  });
})();
