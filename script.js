// Theme Toggle
const toggleBtn = document.getElementById('toggleTheme');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Smooth Scroll
document.querySelectorAll('.nav a, .btn').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({behavior:'smooth'});
  });
});

// Animate Skills
window.addEventListener('scroll', () => {
  const skills = document.querySelectorAll('.skill-bar span');
  skills.forEach(skill => {
    const rect = skill.getBoundingClientRect();
    if(rect.top < window.innerHeight - 50){ 
      skill.style.width = skill.getAttribute('style'); 
    }
  });
});
