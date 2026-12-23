/* Live client-side configurator for the Trade Quote Widget preview.
   Reads the demo config already loaded by assets/config.js, lets the visitor
   change their own business name and first service range, then re-mounts the
   same shipped widget (assets/quote.js) in place. No network, cookies or storage. */
(function () {
  'use strict';
  var form = document.getElementById('tq-config-form');
  if (!form) return;
  var businessInput = document.getElementById('tq-cfg-business');
  var serviceInput = document.getElementById('tq-cfg-service');
  var minInput = document.getElementById('tq-cfg-min');
  var maxInput = document.getElementById('tq-cfg-max');
  var statusEl = document.getElementById('tq-cfg-status');
  var outputEl = document.getElementById('tq-cfg-output');
  var target = document.getElementById('instant-quote');
  if (!businessInput || !serviceInput || !minInput || !maxInput || !target || !window.TradeQuoteConfig) return;

  var demoConfig = JSON.parse(JSON.stringify(window.TradeQuoteConfig));

  function cloneDemo() {
    return JSON.parse(JSON.stringify(demoConfig));
  }

  function fillFrom(cfg) {
    businessInput.value = (cfg.business && cfg.business.name) || '';
    serviceInput.value = (cfg.services && cfg.services[0] && cfg.services[0].name) || '';
    minInput.value = String((cfg.services && cfg.services[0] && cfg.services[0].min) || 0);
    maxInput.value = String((cfg.services && cfg.services[0] && cfg.services[0].max) || 0);
  }

  function setStatus(text, isError) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.style.color = isError ? '#9b2c2c' : '';
  }

  function readConfig() {
    var business = businessInput.value.trim();
    var service = serviceInput.value.trim();
    var min = Number(minInput.value);
    var max = Number(maxInput.value);
    if (!business) return { ok: false, errors: ['Business name is required.'] };
    if (!service) return { ok: false, errors: ['Service name is required.'] };
    if (!Number.isFinite(min) || !Number.isInteger(min) || min < 0) return { ok: false, errors: ['Base min must be a whole number of 0 or more.'] };
    if (!Number.isFinite(max) || !Number.isInteger(max) || max < min) return { ok: false, errors: ['Base max must be a whole number at least as large as min.'] };
    var cfg = cloneDemo();
    cfg.business.name = business;
    cfg.services[0].name = service;
    cfg.services[0].min = min;
    cfg.services[0].max = max;
    return { ok: true, config: cfg };
  }

  function remount(cfg) {
    window.TradeQuoteConfig = cfg;
    target.textContent = '';
    target.removeAttribute('data-quote-mounted');
    var script = document.createElement('script');
    script.src = 'assets/quote.js?cfg=' + Date.now();
    script.setAttribute('data-target', '#instant-quote');
    script.onload = function () {
      setStatus('Applied in your browser with your numbers. The range above is an estimate, not a binding quote.', false);
    };
    script.onerror = function () {
      setStatus('Could not re-mount the widget script. Reload the page and try again.', true);
    };
    document.body.appendChild(script);
  }

  fillFrom(demoConfig);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var result = readConfig();
    if (!result.ok) {
      setStatus(result.errors.join(' '), true);
      return;
    }
    if (outputEl) outputEl.hidden = true;
    remount(result.config);
  });

  var reset = document.getElementById('tq-cfg-reset');
  if (reset) {
    reset.addEventListener('click', function () {
      var cfg = cloneDemo();
      fillFrom(cfg);
      if (outputEl) outputEl.hidden = true;
      remount(cfg);
    });
  }

  var copy = document.getElementById('tq-cfg-copy');
  if (copy) {
    copy.addEventListener('click', function () {
      var result = readConfig();
      if (!result.ok) {
        setStatus(result.errors.join(' '), true);
        return;
      }
      var text = JSON.stringify(result.config, null, 2);
      if (outputEl) {
        outputEl.textContent = text;
        outputEl.hidden = false;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          setStatus('Copied your JSON config to the clipboard (or shown below if clipboard access is blocked).', false);
        }, function () {
          setStatus('Clipboard permission was blocked; the JSON config is shown below to copy manually.', false);
        });
      } else {
        setStatus('Clipboard API is unavailable; the JSON config is shown below to copy manually.', false);
      }
    });
  }
})();
