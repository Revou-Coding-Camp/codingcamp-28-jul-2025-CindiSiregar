window.addEventListener('DOMContentLoaded', () => {
  // Greeting dinamis
  const userName = prompt('Masukkan nama Anda:', '');
  const greeting = document.getElementById('greeting');
  if (userName) greeting.textContent = `Hi, ${userName}`;

  // Tampilkan waktu berjalan
  function updateTime() {
    const now = new Date();
    document.getElementById('currentTime').textContent = now.toLocaleTimeString();
  }
  updateTime();
  setInterval(updateTime, 1000);

  // Form validation & output
  const form = document.getElementById('contactForm');
  const output = document.getElementById('formOutput');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const dob = form.dob.value;
    const gender = form.gender.value;
    const msg = form.message.value.trim();
    if (!name || !dob || !gender || !msg) {
      output.textContent = 'All fields are required!';
      output.style.color = 'red';
      return;
    }
    output.style.color = 'green';
    output.innerHTML = `Name: ${name}<br>Tanggal Lahir: ${dob}<br>Jenis Kelamin: ${gender}<br>Pesan: ${msg}`;
    form.reset();
  });
});