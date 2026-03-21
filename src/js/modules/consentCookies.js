document.addEventListener('DOMContentLoaded', function () {
  const consentCookie = document.querySelector('.consent-cookies');
  const consentKey = 'userConsent';
  const consentExpirationKey = 'consentExpiration';

  if (!consentCookie) return;

  function showConsentBanner() {
    consentCookie.classList.remove('hidden');
  }

  function hideConsentBanner() {
    consentCookie.classList.add('hidden');
  }

  function isConsentExpired() {
    const expirationDate = localStorage.getItem(consentExpirationKey);
    if (!expirationDate) return true;
    return new Date().getTime() > new Date(expirationDate).getTime();
  }

  function getExpirationDate(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString();
  }

  // Если согласия нет или срок истёк – показываем баннер
  if (!localStorage.getItem(consentKey) || isConsentExpired()) {
    showConsentBanner();
  }

  const closeConsent = consentCookie.querySelector('.consent-close');
  const acceptConsent = consentCookie.querySelector('.btn-accept');

  if (closeConsent) {
    closeConsent.addEventListener('click', function () {
      hideConsentBanner();
    });
  }

  if (acceptConsent) {
    acceptConsent.addEventListener('click', function () {
      localStorage.setItem(consentKey, 'accepted');
      localStorage.setItem(consentExpirationKey, getExpirationDate(30));
      hideConsentBanner();
    });
  }
});