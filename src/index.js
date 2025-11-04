import HomePage from './pages/home.js';
import AboutPage from './pages/about.js';
import ProgramsPage from './pages/programs.js';
import AdmissionsPage from './pages/admissions.js';
import StudentLifePage from './pages/student-life.js';
import NewsPage from './pages/news.js';
import ContactPage from './pages/contact.js';
import ApplyPage from './pages/apply.js';

// Highlight Active Nav Link
function highlightActiveLink(route) {
  document.querySelectorAll('nav a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${route}`) {
      link.classList.add('active');
    }
  });
}

function renderPage() {
  const route = window.location.hash.slice(1);
  let content;

  switch (route) {
    case 'about':
      content = AboutPage();
      break;
    case 'programs':
      content = ProgramsPage();
      break;
    case 'admissions':
      content = AdmissionsPage();
      break;
    case 'student-life':
      content = StudentLifePage();
      break;
    case 'news':
      content = NewsPage();
      break;
    case 'contact':
      content = ContactPage();
      break;
    case 'apply':
      content = ApplyPage();
      break;
    default:
      content = HomePage(); // fallback to home
  }

  document.getElementById('app').innerHTML = content;
  highlightActiveLink(route);

}

window.addEventListener('hashchange', renderPage);
window.addEventListener('load', renderPage);
window.toggleMenu = function () {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
};

window.toggleTheme = function () {
  document.body.classList.toggle('light-theme');
};

// Floating Apply Now button
const applyBtn = document.createElement('a');
applyBtn.href = '#apply';
applyBtn.className = 'floating-apply';
applyBtn.textContent = 'Apply Now';
document.body.appendChild(applyBtn);

// Floating Contact button
const contactBtn = document.createElement('a');
contactBtn.href = '#contact';
contactBtn.className = 'floating-contact';
contactBtn.textContent = 'Contact Us';
document.body.appendChild(contactBtn);

