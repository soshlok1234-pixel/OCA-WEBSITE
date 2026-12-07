(() => {
  let selectedLanguage = 'en';

  function applyGoogleLanguage(language) {
    selectedLanguage = language || 'en';
    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
      combo.value = selectedLanguage;
      combo.dispatchEvent(new Event('change'));
    }
  }

  window.googleTranslateElementInit = function () {
    if (window.google?.translate?.TranslateElement) {
      new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'en,hi,mr',
        autoDisplay: false
      }, 'google_translate_element');
      if (selectedLanguage !== 'en') {
        setTimeout(() => applyGoogleLanguage(selectedLanguage), 500);
      }
    }
  };

  const languageSelect = document.getElementById('languageSelect');
  languageSelect?.addEventListener('change', event => {
    applyGoogleLanguage(event.target.value);
  });
})();