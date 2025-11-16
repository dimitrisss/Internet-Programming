/* Common JS: dark mode toggle, year, quote API, latest activity */
(function($){
  'use strict';
  const STORAGE_KEYS = {
    theme: 'dwaf_theme',
    tasks: 'dwaf_tasks',
    activity: 'dwaf_activity'
  };

  // Footer year
  $('#year').text(new Date().getFullYear());

  // Dark mode toggle (Bootstrap data-bs-theme + legacy 'dark' class)
  function applyTheme(theme){
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark', isDark);
    document.documentElement.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');
    $('#darkModeToggle').prop('checked', isDark);
  }
  const savedTheme2 = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
  applyTheme(savedTheme2);
  $('#darkModeToggle').on('change', function(){
    const t = this.checked ? 'dark' : 'light';
    localStorage.setItem(STORAGE_KEYS.theme, t);
    applyTheme(t);
  });

  // Daily Motivation — ZenQuotes via CORS proxy (show "API error" on failure)
  if($('#quote-text').length){
    const target = 'https://zenquotes.io/api/random';
    const proxy  = 'https://api.allorigins.win/raw?url=' + encodeURIComponent(target);

    fetch(proxy)
      .then(r => { if(!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(arr => {
        const d = Array.isArray(arr) ? arr[0] : null;
        if(!d || !d.q || !d.a) throw new Error('Bad payload');
        $('#quote-text').text(d.q);
        $('#quote-author').text(`— ${d.a}`);
      })
      .catch(() => {
        $('#quote-text').text('API error');
        $('#quote-author').text('API error');
      });
  }

  // Latest Activity (read last 5 events)
  function renderLatest(){
    const $list = $('#latest-activity');
    if(!$list.length) return;
    const activity = JSON.parse(localStorage.getItem(STORAGE_KEYS.activity) || '[]').slice(-5).reverse();
    $list.empty();
    if(activity.length === 0){
      $list.append('<li class="list-group-item">No activity yet. Create your first task!</li>');
      return;
    }
    activity.forEach(a => {
      const li = `<li class="list-group-item d-flex justify-content-between align-items-center">
        <span>${a.text}</span><span class="text-body-secondary small">${new Date(a.time).toLocaleString()}</span>
      </li>`;
      $list.append(li);
    });
  }
  renderLatest();

  // Contact form: show summary only
  $('#contact-form').on('submit', function(e){
    e.preventDefault();
    const form = this;
    form.classList.add('was-validated');
    if(!form.checkValidity()) return;

    const data = {
      name: $('#c-name').val().trim(),
      email: $('#c-email').val().trim(),
      subject: $('#c-subject').val().trim(),
      message: $('#c-message').val().trim()
    };
    const summary = `Submitted!\n\nName: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\nMessage: ${data.message}`;
    alert(summary); // just a summary popup (no email send)
    form.reset();
    form.classList.remove('was-validated');
  });

  // Expose helpers for tasks.js
  window.DWAF = {
    STORAGE_KEYS,
    pushActivity(text){
      const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.activity) || '[]');
      list.push({ text, time: Date.now() });
      localStorage.setItem(STORAGE_KEYS.activity, JSON.stringify(list));
    }
  };

})(jQuery);
