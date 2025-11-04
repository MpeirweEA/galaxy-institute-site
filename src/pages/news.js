import Header from '../components/header.js';
import Footer from '../components/footer.js';

export default function NewsPage() {
  return `
    ${Header()}
    <main>
      <h2>News & Events</h2>
      <p>Stay updated with our latest announcements and upcoming activities.</p>
      <ul>
        <li>Open Day – July 20, 2025</li>
        <li>Innovation Expo – September 10, 2025</li>
        <li>Graduation Ceremony – December 5, 2025</li>
      </ul>
    </main>
    ${Footer()}
  `;
}