export default function Header() {
  return `
    <header class="site-header">
      <div class="header-container">
        <img src="../public/images/GITVS LOGO.png" alt="Galaxy Institute Logo" class="logo" />
        <h1 class="school-name">GALAXY INSTITUTE OF TECHNOLOGY AND VOCATIONAL STUDIES</h1>
        <button class="menu-toggle" onclick="toggleMenu()">☰</button>
        <nav class="nav-area" id="mobileMenu">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#admissions">Admissions</a></li>
            <li><a href="#programs">Programs</a></li>
            <li><a href="#student-life">Student Life</a></li>
            <li><a href="#news">News & Events</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#apply">Apply Now</a></li>
          </ul>
        </nav>
        <button class="theme-toggle" onclick="toggleTheme()">🌓</button>
      </div>
    </header>
  `;
}