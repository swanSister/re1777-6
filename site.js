'use strict';

const config = window.RE1777 || {};
function secureUrl(value, domains) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && domains.some(
      domain => url.hostname === domain || url.hostname.endsWith('.' + domain)
    ) ? url.href : '';
  } catch {
    return '';
  }
}

const booking = secureUrl(config.naverBookingUrl, ['naver.com', 'naver.me']);
if (booking) {
  document.querySelectorAll('[data-book]').forEach(link => {
    link.href = booking;
    link.querySelector('span').textContent = link.dataset.directLabel;
  });
  const note = document.querySelector('[data-book-note]');
  note.textContent = document.documentElement.lang === 'ko'
    ? '네이버 예약에서 예약 가능 여부와 이용 안내를 확인해 주세요.'
    : 'Check availability and stay information on Naver Booking.';
}

const instagram = secureUrl(config.instagramUrl, ['instagram.com']);
if (instagram) {
  const link = document.querySelector('[data-instagram]');
  link.href = instagram;
  link.hidden = false;
}

const dialog = document.querySelector('.photo-dialog');
const close = dialog.querySelector('[data-close]');
const photo = dialog.querySelector('img');
const caption = dialog.querySelector('p');
let opener;
document.querySelectorAll('[data-photo]').forEach(link => {
  link.addEventListener('click', event => {
    if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const thumbnail = link.querySelector('img');
    event.preventDefault();
    opener = link;
    photo.src = link.href;
    photo.alt = thumbnail.alt;
    caption.textContent = link.getAttribute('aria-label');
    dialog.showModal();
    close.focus();
  });
});
close.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  photo.removeAttribute('src');
  opener?.focus();
});
