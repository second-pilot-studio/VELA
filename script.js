'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Открыть меню'); nav.classList.remove('open'); }
menu.addEventListener('click', () => { const opened = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(opened)); menu.setAttribute('aria-label', opened ? 'Закрыть меню' : 'Открыть меню'); nav.classList.toggle('open', opened); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
const data = {
 sails: {kicker:'ЛЕГКОСТЬ × ПРОЧНОСТЬ', title:'Карбон.<br>Характер в каждом слое.',description:'Высокие жесткие паруса работают как вертикальные крылья. Карбон сочетает малый вес и жесткость, а сегментированная форма задает узнаваемый силуэт судна.',note:'Сила ветра превращается в тягу.<br>Форма становится функцией.',caption:'01 / АЭРОДИНАМИЧЕСКОЕ КРЫЛО'},
 hull: {kicker:'ФОРМА × ЭФФЕКТИВНОСТЬ',title:'Корпус.<br>Меньше сопротивления.',description:'Удлиненный обтекаемый корпус, размещение контейнеров и опоры парусов задуманы как единая система. Цель — уменьшить сопротивление воды и сохранить устойчивость под ветром.',note:'Грузовая палуба и парусное вооружение.<br>Спроектированы работать вместе.',caption:'02 / АРХИТЕКТУРА КОРПУСА'},
 route: {kicker:'ДАННЫЕ × ЭНЕРГИЯ ПРИРОДЫ',title:'Курс.<br>В согласии с ветром.',description:'Погода становится частью планирования. Анализ ветра и волн помогает выбирать маршрут, на котором паруса дают больше тяги, а вспомогательная энергетика используется реже.',note:'Не только кратчайший путь.<br>Наиболее эффективный маршрут.',caption:'03 / ИНТЕЛЛЕКТУАЛЬНЫЙ МАРШРУТ'}
};
const tabs = [...document.querySelectorAll('[data-tech]')];
function activateTab(tab, focus = false) {
 const key = tab.dataset.tech; const item = data[key];
 tabs.forEach(button => { const active = button === tab; button.setAttribute('aria-selected', String(active)); button.tabIndex = active ? 0 : -1; });
 document.querySelector('#tech-content').setAttribute('aria-labelledby', tab.id);
 document.querySelector('#tech-kicker').textContent = item.kicker;
 document.querySelector('#tech-title').innerHTML = item.title;
 document.querySelector('#tech-description').textContent = item.description;
 document.querySelector('#tech-note').innerHTML = item.note;
 document.querySelector('#diagram-caption').textContent = item.caption;
 document.querySelector('.tech-visual').dataset.mode = key;
 if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
 tab.addEventListener('click', () => activateTab(tab));
 tab.addEventListener('keydown', event => {
  let next;
  if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
  if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
  if (event.key === 'Home') next = 0;
  if (event.key === 'End') next = tabs.length - 1;
  if (next !== undefined) { event.preventDefault(); activateTab(tabs[next], true); }
 });
});
document.querySelector('#download').addEventListener('click', () => {
 const brief = `VELA — ПОПУТНЫЙ ВЕТЕР ПЕРЕМЕН\nОбзор дизайн-концепции / 2026\n\nИДЕЯ\nКонтейнеровоз с тремя вертикальными сегментированными карбоновыми парусами. Возобновляемая энергия ветра как основной источник тяги.\n\nЭКОЛОГИЧНОСТЬ\nПри движении только под парусами — нулевые прямые выбросы CO₂ от тяги. Полный след рейса зависит от вспомогательной энергетики, портовых операций и жизненного цикла судна.\n\nСКОРОСТЬ\nСопоставимая коммерческая скорость — цель проекта. Реальная скорость зависит от погоды, загрузки и маршрута; испытания еще не проводились.\n\nКОНСТРУКЦИЯ\nЛегкие жесткие карбоновые крылья; удлиненный корпус с уменьшенным сопротивлением; интеграция парусов и грузовой палубы; планирование маршрута по ветру и волнам. Вспомогательная электрическая тяга для маневров и слабого ветра. Источник энергии и параметры требуют разработки.\n\nСТАТУС\nVELA — дизайн-концепция. Все изображения — художественные визуализации, созданные с помощью ИИ. Технические параметры требуют инженерного расчета, моделирования и испытаний.\n`;
 const url = URL.createObjectURL(new Blob(['\ufeff', brief], {type:'text/plain;charset=utf-8'}));
 const link = document.createElement('a'); link.href = url; link.download = 'VELA-concept-2026.txt'; document.body.append(link); link.click(); link.remove();
 setTimeout(() => URL.revokeObjectURL(url), 10000);
 document.querySelector('#download-status').textContent = 'Обзор подготовлен в формате TXT.';
});

// Scroll-linked photos: one paint per event, only for sections near the viewport.
(() => {
 const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
 const smallScreen = window.matchMedia('(max-width: 700px)');
 const photos = [
  {section: document.querySelector('.hero'), image: document.querySelector('.hero-image'), kind: 'hero'},
  {section: document.querySelector('.statement'), image: document.querySelector('.statement>img'), kind: 'statement'}
 ];
 const visible = new Set(photos);
 let frame = null;
 const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
 function paint() {
  frame = null;
  if (preference.matches) return;
  const viewport = window.innerHeight;
  const strength = smallScreen.matches ? 0.55 : 1;
  // Read every box before writing transforms to avoid interleaving layout reads and writes.
  const updates = photos.filter(photo => visible.has(photo)).map(photo => {
   const box = photo.section.getBoundingClientRect();
   if (photo.kind === 'hero') {
    const progress = clamp(-box.top / box.height, 0, 1);
    return {photo, offset: progress * 48 * strength, scale: 1.14 + progress * 0.04 * strength};
   }
   const progress = clamp((viewport / 2 - box.top - box.height / 2) / ((viewport + box.height) / 2), -1, 1);
   return {photo, offset: progress * 44 * strength, scale: 1.22 - Math.abs(progress) * 0.025};
  });
  updates.forEach(({photo, offset, scale}) => {
   photo.image.style.setProperty('--photo-y', `${offset.toFixed(2)}px`);
   photo.image.style.setProperty('--photo-scale', scale.toFixed(4));
  });
 }
 function schedule() {
  if (!preference.matches && frame === null) frame = requestAnimationFrame(paint);
 }
 const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(entry => {
   const photo = photos.find(item => item.section === entry.target);
   if (entry.isIntersecting) visible.add(photo); else visible.delete(photo);
  });
  schedule();
 }, {rootMargin:'120px'}) : null;
 if (observer) photos.forEach(photo => observer.observe(photo.section));
 function syncPreference() {
  if (preference.matches) {
   if (frame !== null) cancelAnimationFrame(frame);
   frame = null;
   photos.forEach(({image}) => { image.style.removeProperty('--photo-y'); image.style.removeProperty('--photo-scale'); });
  } else schedule();
 }
 window.addEventListener('scroll', schedule, {passive:true});
 window.addEventListener('resize', schedule, {passive:true});
 window.addEventListener('pageshow', schedule);
 preference.addEventListener('change', syncPreference);
 syncPreference();
})();
