import Header from '../components/header.js';
import Footer from '../components/footer.js';

export default function ContactPage() {
  return `
    ${Header()}
    <main>
      <h2>Contact Us</h2>
      <p>Email: info@galaxyinstitute.edu</p>
      <p>Phone: +256 700 123456</p>
      <p>Location: Kininya, Uganda</p>
    </main>
    ${Footer()}
  `;
}