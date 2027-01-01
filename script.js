const url = new URL(location.href);
const supported = ['en', 'ru'];
let language = [url.searchParams.get('lang'), localStorage.getItem('minitracker_lang'),
    navigator.language.slice(0, 2)].find(lang => supported.includes(lang)) || 'en';

const translations = document.querySelectorAll('[data-ru]');
translations.forEach(element => element.dataset.en = element.textContent);
const description = document.querySelector('meta[name="description"]');
const englishDescription = description.content;
const englishTitle = document.title;
const store = document.querySelector('a.store');
const englishStore = store.href;
const languages = document.querySelectorAll('.lang-btn');
const screens = document.querySelectorAll('[data-screen]');
const photos = document.querySelectorAll('[data-platform]');
const dialog = document.querySelector('dialog');
let selected = document.querySelector('[data-screen="map"]');

function showScreens() {
    screens.forEach(button => button.setAttribute('aria-pressed', button === selected));
    photos.forEach(photo => {
        photo.src = `screenshots/${photo.dataset.platform}/${language}-${selected.dataset.screen}.webp`;
        photo.alt = `${selected.textContent} · ${photo.closest('figure').querySelector('figcaption').textContent}`;
    });
}

function translate() {
    document.documentElement.lang = language;
    const russian = language === 'ru';
    document.title = russian ? 'MiniTracker — запись GPS-треков на Android и iOS' : englishTitle;
    description.content = russian ? 'Записывайте прогулки, пробежки и велопоездки на Android и iOS. Продолжайте прерванные записи и делитесь треками GPX.' : englishDescription;
    store.href = russian ? 'https://apps.apple.com/ru/app/minitracker/id6749094720?l=ru' : englishStore;
    document.querySelector('.privacy-link').href = `privacy-${language}.html`;
    dialog.querySelector('button').ariaLabel = russian ? 'Закрыть' : 'Close';
    languages.forEach(button => {
        button.classList.toggle('active', button.lang === language);
        button.setAttribute('aria-pressed', button.lang === language);
    });
    translations.forEach(element => element.textContent = element.dataset[language]);
    showScreens();
}

languages.forEach(button => button.onclick = () => {
    language = button.lang;
    localStorage.setItem('minitracker_lang', language);
    const current = new URL(location.href);
    current.searchParams.set('lang', language);
    history.replaceState(null, '', current);
    translate();
});

screens.forEach(button => button.onclick = () => {
    selected = button;
    showScreens();
});

photos.forEach(photo => photo.parentElement.onclick = () => {
    const preview = dialog.querySelector('img');
    preview.src = photo.src;
    preview.alt = photo.alt;
    dialog.setAttribute('aria-label', photo.alt);
    dialog.showModal();
});
dialog.onclick = () => dialog.close();
translate();
