/* ── VDM Questionnaire — submission log ─────────────────────────────────
   After the PDF downloads, sends ONE value to Formspree: the entity name
   (field `ei_name` — the company / trust / entity name, or the first-choice
   proposed name for a new registration). Nothing else from the form is sent:
   the full answers still only leave the browser in the PDF the client emails.

   Fire-and-forget: a failed or blocked request never stops the PDF flow.
   ──────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  const ENDPOINT = 'https://formspree.io/f/mnjwvwaj';

  function logEntityName() {
    const el = document.getElementById('ei_name');
    const name = el ? el.value.trim() : '';
    if (!name) return;
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ entity_name: name })
    }).catch(() => { /* silent — the PDF is the primary flow */ });
  }

  window.VDMFormspree = { logEntityName };
})();
