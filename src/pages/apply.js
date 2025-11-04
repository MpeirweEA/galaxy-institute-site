import Header from '../components/header.js';
import Footer from '../components/footer.js';

export default function ApplyPage() {
  return `
    ${Header()}
    <main>
      <h2>Apply Now</h2>
      <p>Ready to join Galaxy Institute? Fill out our application form or visit our admissions office.</p>
      <a href="admissions.html">View Admission Requirements</a>
    </main>
    ${Footer()}
  `;
}