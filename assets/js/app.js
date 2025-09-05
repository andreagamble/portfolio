// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

const themeToggle = document.getElementById('themeToggle');

themeToggle?.addEventListener('click', () => {
  window.open('https://word-search-puzzles.appspot.com/', '_blank', 'noopener,noreferrer');
});


// Build background letter grid 
const L = document.getElementById('letters');
const rows = 40, cols = 60; // adjust density if desired
for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const s = document.createElement('span');
    s.textContent = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    L.appendChild(s);
  }
}

// Projects modes
function applyProjectsMode() {
  const inProjects = location.hash === '#projects';
  document.body.classList.toggle('projects-mode', inProjects);
}
window.addEventListener('hashchange', applyProjectsMode);
window.addEventListener('DOMContentLoaded', applyProjectsMode);

// Instant toggle on nav click (before hashchange)
document.querySelectorAll('[data-nav]')?.forEach(el => {
  el.addEventListener('click', () => {
    const dest = el.getAttribute('data-nav');
    const isProjects = dest === 'projects';
    document.body.classList.toggle('projects-mode', isProjects);
  });
});


function showProjectById(id){
    document.querySelectorAll('.project-section').forEach(s=>s.classList.remove('active'));
    document.querySelector(id)?.classList.add('active');
    document.querySelectorAll('.projects-nav a').forEach(a=>{
      a.classList.toggle('active', a.getAttribute('data-proj') === id);
    });
  }
  function syncProjectFromHash(){
    const h = location.hash || '';
    const isProj = h.startsWith('#proj-');
    const first = document.querySelector('.projects-nav a')?.getAttribute('data-proj') || '#proj-agv-hsd';
    showProjectById(isProj ? h : first);
  }
  window.addEventListener('DOMContentLoaded', ()=>{
    document.querySelectorAll('.projects-nav a').forEach(a=>{
      a.addEventListener('click', ()=> setTimeout(syncProjectFromHash, 0));
    });
    window.addEventListener('hashchange', syncProjectFromHash);
    syncProjectFromHash();
  });

// Overview cards: open the correct project tab and scroll to Projects
document.querySelectorAll('.overview-card')?.forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = card.getAttribute('data-scroll');   // e.g., "#proj-agv-hsd"
      if (!targetId) return;
  
      // Set hash to the project id (so our tab logic picks it up)
      location.hash = targetId;
  
      // Ensure the Projects section is in view
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  
  function setViewFromHash() {
    const h = location.hash || '';
    const inProjects = h === '#projects' || h.startsWith('#proj-');
    document.body.classList.toggle('projects-mode', inProjects);
    document.body.classList.toggle('home-mode', !inProjects);
  }
  
  window.addEventListener('DOMContentLoaded', setViewFromHash);
  window.addEventListener('hashchange', setViewFromHash);
  

  
