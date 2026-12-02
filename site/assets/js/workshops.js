/*
 * The Bread Club: workshops page. The form does not store anything: it builds a
 * WhatsApp message from the answers and opens WhatsApp, where the customer presses send.
 */
(function () {
  'use strict';
  var t = BreadClubI18n.t;
  var OCCASIONS = ['birthday', 'night', 'brunch', 'mitzvah', 'team', 'family', 'other'];

  function $(id) { return document.getElementById(id); }
  function radio(name) {
    var r = document.querySelector('input[name="' + name + '"]:checked');
    return r ? r.value : '';
  }

  function renderOccasions() {
    var list = $('ws-occasions');
    list.textContent = '';
    OCCASIONS.filter(function (o) { return o !== 'other'; }).forEach(function (o) {
      var li = document.createElement('li');
      li.textContent = t('ws.occ.' + o);
      list.appendChild(li);
    });
    var select = $('ws-occasion');
    var current = select.value;
    select.textContent = '';
    var blank = document.createElement('option');
    blank.value = '';
    blank.textContent = t('ws.f.choose');
    select.appendChild(blank);
    OCCASIONS.forEach(function (o) {
      var opt = document.createElement('option');
      opt.value = o;
      opt.textContent = t('ws.occ.' + o);
      select.appendChild(opt);
    });
    select.value = current;
  }

  function showErrors(errors) {
    ['wstype', 'people', 'where', 'name'].forEach(function (f) {
      $(f + '-error').textContent = errors[f] ? t(errors[f]) : '';
    });
    [['people', 'ws-people'], ['name', 'ws-name']].forEach(function (p) {
      if (errors[p[0]]) $(p[1]).setAttribute('aria-invalid', 'true');
      else $(p[1]).removeAttribute('aria-invalid');
    });
  }

  function collect() {
    var unsure = $('ws-people-unsure').checked;
    var people = unsure ? null : Number($('ws-people').value);
    var errors = {};
    if (!radio('wstype')) errors.wstype = 'ws.err.type';
    if (!unsure && !(people >= 1 && people <= 60 && people % 1 === 0)) errors.people = 'ws.err.people';
    if (!radio('where')) errors.where = 'ws.err.where';
    if ($('ws-name').value.trim().length < 2) errors.name = 'err.name';
    return { errors: errors, people: people };
  }

  /** The WhatsApp message, in the language the customer is reading the site in. */
  function message(people) {
    var lines = [t('ws.msg.hello')];
    lines.push(t('ws.msg.level') + ': ' + t('ws.lv.' + radio('wstype')));
    var occ = $('ws-occasion').value;
    if (occ) lines.push(t('ws.msg.occasion') + ': ' + t('ws.occ.' + occ));
    lines.push(t('ws.msg.people') + ': ' + (people === null ? t('ws.msg.notSure') : t('ws.msg.about', { n: people })));
    var date = $('ws-date').value;
    lines.push(t('ws.msg.date') + ': ' + (date ? BreadClubI18n.formatDay(date) : t('ws.msg.flexible')));
    var city = $('ws-city').value.trim();
    lines.push(t('ws.msg.where') + ': ' + (radio('where') === 'theirs'
      ? t('ws.msg.theirs') + (city ? ', ' + city : '')
      : t('ws.msg.ours')));
    lines.push(t('ws.msg.name') + ': ' + $('ws-name').value.trim());
    var notes = $('ws-notes').value.trim();
    if (notes) lines.push(t('ws.msg.notes') + ': ' + notes);
    return lines.join('\n');
  }

  function start() {
    var form = $('ws-form');
    if (!form) return;
    renderOccasions();
    var today = BreadClub.israelNow(new Date()).date;
    $('ws-date').min = today;

    form.addEventListener('change', function () {
      $('ws-city-field').hidden = radio('where') !== 'theirs';
      $('ws-people').disabled = $('ws-people-unsure').checked;
      if ($('ws-people-unsure').checked) $('ws-people').value = '';
    });
    form.addEventListener('input', function () {
      if (document.querySelector('.ws-form [aria-invalid="true"], .ws-form .error:not(:empty)')) showErrors(collect().errors);
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var c = collect();
      showErrors(c.errors);
      var first = Object.keys(c.errors)[0];
      if (first) {
        var target = { wstype: 'input[name="wstype"]', people: '#ws-people', where: 'input[name="where"]', name: '#ws-name' }[first];
        document.querySelector(target).focus();
        return;
      }
      var link = BreadClub.whatsappLink(BreadClubConfig.bakers[0].phone, message(c.people));
      form.setAttribute('data-wa', link);
      window.location.href = link;
    });
  }

  document.addEventListener('DOMContentLoaded', start);
  document.addEventListener('bc:lang', function () { if ($('ws-form')) renderOccasions(); });
})();
