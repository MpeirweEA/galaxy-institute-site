import Header from '../components/header.js';
import Footer from '../components/footer.js';

export default function ProgramsPage() {
  return `
    ${Header()}
    <main>
      <h2>Our Programs</h2>
      <ul>
        <li>Computer Hardware & Networking</li>
        <li>Automotive Engineering</li>
        <li>Electrical Installation</li>
        <li>Agricultural Mechanization</li>
        <li>Business & Entrepreneurship</li>
      </ul>
    </main>
    ${Footer()}
  `;
}