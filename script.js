// Set current year
document.getElementById('year').textContent = new Date().getFullYear();

// Download CV
function downloadResume() {
  const cv = `Sephora - Computer Science Engineer

Email: sephora@example.com
Location: Douala, Cameroon

Skills:
- Web & Mobile Development
- Embedded Systems & IoT
- Python, JavaScript, Java

Projects:
- CHOP_NOW (Food delivery mobile app)
- Hotel Management System
- IoT Environment Monitor
`;
  const blob = new Blob([cv], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Sephora_CV.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Contact form submission
function submitForm(e) {
  e.preventDefault();
  const name = e.target.name.value.trim();
  alert('Thanks, ' + (name || 'there') + '! Your message was captured (demo).');
  e.target.reset();
}
