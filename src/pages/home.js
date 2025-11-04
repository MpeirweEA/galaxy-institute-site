import Header from '../components/header.js';
import Footer from '../components/footer.js';

export default function HomePage() {
  return `
    ${Header()}
    <main>
      <h2>Welcome to Galaxy Institute</h2>
      <p>Empowering futures through technology and vocational excellence.</p>
      <p>Explore our programs, meet our faculty, and join a vibrant learning community.</p>
    </main>
    ${Footer()}
  `;
}