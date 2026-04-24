const themeToggle = document.querySelector('[data-theme-toggle]');
const root = document.documentElement;
let theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
root.setAttribute('data-theme', theme);
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme);
  });
}

async function loadWeek() {
  try {
    const response = await fetch('./content/weeks/week-01.json');
    const data = await response.json();
    renderWeek(data);
  } catch (error) {
    console.error('Не удалось загрузить данные недели', error);
  }
}

function renderList(id, items, type = 'link') {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = '';
  items.forEach(item => {
    const li = document.createElement('li');
    if (type === 'file') {
      li.innerHTML = `<a href="${item.file}" target="_blank" rel="noopener noreferrer">${item.title}</a>`;
    } else {
      li.innerHTML = `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.title}</a>`;
    }
    el.appendChild(li);
  });
}

function renderWeek(data) {
  document.getElementById('weekLabel').textContent = `Неделя №${data.weekNumber}`;
  document.getElementById('weekTitle').textContent = data.title;
  document.getElementById('weekSummary').textContent = data.summary;
  document.getElementById('weekDates').textContent = data.dateRange;
  document.getElementById('theoryContent').innerHTML = data.theory.map(p => `<p>${p}</p>`).join('');
  document.getElementById('caseContent').innerHTML = data.caseStudy.map(p => `<p>${p}</p>`).join('');
  document.getElementById('practiceList').innerHTML = data.practice.map(item => `<li>${item}</li>`).join('');
  document.getElementById('archiveList').innerHTML = data.archive.map(item => `<li>${item}</li>`).join('');
  document.getElementById('newsList').innerHTML = data.news.map(item => `
    <article class="news-item">
      <h3><a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.title}</a></h3>
      <p>${item.summary}</p>
      <span class="eyebrow">${item.category}</span>
    </article>
  `).join('');
  renderList('articlesList', data.articles);
  renderList('videosList', data.videos);
  renderList('toolsList', data.tools);
  renderList('filesList', data.files, 'file');
}

loadWeek();
