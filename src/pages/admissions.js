import Header from '../components/header.js';
import Footer from '../components/footer.js';

export default function AdmissionsPage() {
  return `
    ${Header()}
    <main>
      <h2>Admissions</h2>
      <p>We welcome applicants from all backgrounds. Admission is open for the August 2025 intake.</p>
      <ul>
        <li>Minimum: O-Level Certificate</li>
        <li>Application Deadline: August 15, 2025</li>
        <li>Apply online or visit our campus</li>
      </ul>
    </main>
    ${Footer()}
  `;
}