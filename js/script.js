document.addEventListener('DOMContentLoaded', () => {

  // Burger menu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  burger.addEventListener('click', () => nav.classList.toggle('is-open'));
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('is-open'));
  });

  // Tabs (courses & prices)
  const tabButtons = document.querySelectorAll('.tabs__btn');
  const panels = document.querySelectorAll('.tab-panel');

  function activateTab(tabId) {
    tabButtons.forEach(btn => btn.classList.toggle('is-active', btn.dataset.tab === tabId));
    panels.forEach(panel => panel.classList.toggle('is-active', panel.dataset.panel === tabId));
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });

  // Direction cards scroll to matching tab
  document.querySelectorAll('.direction-card').forEach(card => {
    card.addEventListener('click', () => {
      activateTab(card.dataset.tab);
      document.getElementById('courses').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Course "Записаться" buttons -> prefill contact form
  const selectedCourseBox = document.getElementById('selectedCourse');
  const selectedCourseName = document.getElementById('selectedCourseName');
  const directionSelect = document.querySelector('select[name="direction"]');

  const schoolByTab = {
    drones: 'Школа дронов',
    robotics: 'Школа робототехники',
    additive: 'Школа аддитивных технологий',
    electronics: 'Курсы по электронике'
  };

  // Favorite course, shown as a badge on the card and reflected in the header CTA
  const FAVORITE_KEY = 'skillboxFavoriteCourse';
  const headerCta = document.getElementById('headerCta');
  const headerCtaLabel = document.getElementById('headerCtaLabel');
  const headerCtaBadge = document.getElementById('headerCtaBadge');

  function loadFavorite() {
    try { return JSON.parse(localStorage.getItem(FAVORITE_KEY)); } catch { return null; }
  }
  function saveFavorite(data) {
    if (data) localStorage.setItem(FAVORITE_KEY, JSON.stringify(data));
    else localStorage.removeItem(FAVORITE_KEY);
  }

  function setFavoriteCourse(courseName, schoolName) {
    document.querySelectorAll('.course-card.is-favorite').forEach(c => c.classList.remove('is-favorite'));
    if (courseName) {
      const card = document.querySelector(`.course-card[data-course="${CSS.escape(courseName)}"]`);
      if (card) card.classList.add('is-favorite');
    }
    headerCta.classList.toggle('has-favorite', !!courseName);
    headerCtaLabel.textContent = courseName ? `Заявка: ${courseName}` : 'Оставить заявку';
    headerCtaBadge.hidden = !courseName;
    saveFavorite(courseName ? { course: courseName, school: schoolName } : null);
  }

  document.querySelectorAll('.course-card__cta').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.course-card');
      const courseName = card.dataset.course;
      const activePanel = card.closest('.tab-panel');
      const tabId = activePanel ? activePanel.dataset.panel : null;
      const schoolName = tabId && schoolByTab[tabId] ? schoolByTab[tabId] : null;

      selectedCourseName.textContent = courseName;
      selectedCourseBox.hidden = false;

      if (schoolName) {
        directionSelect.value = schoolName;
      }

      setFavoriteCourse(courseName, schoolName);

      document.getElementById('contacts').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Restore favorite course from a previous visit
  const savedFavorite = loadFavorite();
  if (savedFavorite && savedFavorite.course) {
    setFavoriteCourse(savedFavorite.course, savedFavorite.school);
    selectedCourseName.textContent = savedFavorite.course;
    selectedCourseBox.hidden = false;
    if (savedFavorite.school) directionSelect.value = savedFavorite.school;
  }

  // Viewfinder gallery: light & focus controls affect every photo live
  const vfLight = document.getElementById('vfLight');
  const vfFocus = document.getElementById('vfFocus');
  const vfLightValue = document.getElementById('vfLightValue');
  const vfFocusValue = document.getElementById('vfFocusValue');
  const vfImages = document.querySelectorAll('.viewfinder img');

  function focusLabel(value) {
    if (value >= 85) return 'Резко';
    if (value >= 45) return 'Слегка размыто';
    return 'Не в фокусе';
  }

  function applyViewfinderSettings() {
    const brightness = Number(vfLight.value) / 100;
    const focus = Number(vfFocus.value);
    const blurPx = ((100 - focus) / 100) * 8;

    vfImages.forEach(img => {
      img.style.filter = `brightness(${brightness}) blur(${blurPx.toFixed(2)}px) saturate(1.08) contrast(1.04)`;
    });

    vfLightValue.textContent = `${vfLight.value}%`;
    vfFocusValue.textContent = focusLabel(focus);
  }

  if (vfLight && vfFocus) {
    vfLight.addEventListener('input', applyViewfinderSettings);
    vfFocus.addEventListener('input', applyViewfinderSettings);
    applyViewfinderSettings();
  }

  // Contact form (demo submission, no backend)
  const form = document.getElementById('contacts-form');
  const note = document.getElementById('formNote');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    note.textContent = `Спасибо, ${name || 'заявка принята'}! Консультант свяжется с вами в ближайшее время.`;
    form.reset();
    selectedCourseBox.hidden = true;
    setFavoriteCourse(null);
  });

});
