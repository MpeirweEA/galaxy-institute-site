import Header from '../components/header.js';
import Footer from '../components/footer.js';

export default function AboutPage() {
  return `
    ${Header()}
    <main>
      <h2>About Us</h2>
      <p>Founded in 2025, Galaxy Institute is dedicated to practical education in technology and vocational fields.</p>
      <p>We serve students across East Africa with hands-on training, innovation labs, and industry partnerships.</p>
    </main>
    ${Footer()}
  `;
}