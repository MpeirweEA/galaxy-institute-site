import Header from '../components/header.js';
import Footer from '../components/footer.js';

export default function StudentLifePage() {
  return `
    ${Header()}
    <main>
      <h2>Student Life</h2>
      <p>Join clubs, participate in innovation challenges, and enjoy campus events.</p>
      <ul>
        <li>Tech Club</li>
        <li>Entrepreneurship Hub</li>
        <li>Sports & Recreation</li>
      </ul>
    </main>
    ${Footer()}
  `;
}