/**
 * Chiya and Code - Interactive Logic & Arcade Game Engine
 * Built for GDG Kathmandu Arcade Landing Page
 */

// Track Data Registry
const TRACKS_DATA = [
  {
    id: 'intro-cloud',
    level: 'intro',
    levelLabel: 'Introductory',
    badgeClass: 'badge-intro',
    icon: 'cloud',
    title: 'Conversational Agents: Bot Building Basics',
    description: 'Get hands-on experience with the core infrastructure services on Google Cloud Platform. Perfect for beginners to get a solid foundation in cloud tech.',
    labUrl: 'https://www.skills.google/catalog_lab/4008',
    duration: '45 Mins',
    points: 150,
    badgeName: 'Masala Chai Novice',
    tags: ['Compute Engine', 'Cloud Storage', 'IAM & Security', 'VPC Networking'],
    syllabus: [
      'Create and manage Compute Engine VM instances',
      'Deploy resilient Cloud Storage buckets with multi-region replication',
      'Configure IAM roles, service accounts, and least-privilege security',
      'Connect cloud services via Virtual Private Cloud (VPC) subnets'
    ]
  },
  {
    id: 'data-science',
    level: 'intermediate',
    levelLabel: 'Intermediate',
    badgeClass: 'badge-intermediate',
    icon: 'analytics',
    title: 'Build and Deploy an Agent with Agent Engine in Agent Platform',
    description: 'Learn to clean, analyze, and visualize complex datasets using BigQuery and Vertex AI. Dive deeper into data manipulation and analytics.',
    labUrl: 'https://www.skills.google/catalog_lab/31761',
    duration: '60 Mins',
    points: 250,
    badgeName: 'Karak Cloud Architect',
    tags: ['BigQuery SQL', 'Vertex AI', 'Dataflow', 'Looker Studio'],
    syllabus: [
      'Query petabyte-scale datasets with optimized BigQuery SQL routines',
      'Cleanse and stream event data using Google Cloud Dataflow',
      'Train predictive machine learning models directly in BigQuery ML',
      'Build executive real-time dashboards with Looker Studio'
    ]
  },
  {
    id: 'ml-infrastructure',
    level: 'advanced',
    levelLabel: 'Advanced',
    badgeClass: 'badge-advanced',
    icon: 'model_training',
    title: 'Google DeepMind: Train a Small Language Model (Challenge Lab)',
    description: 'Architect and deploy scalable machine learning models and pipelines for production. Emphasize building production-ready, scalable machine learning models.',
    labUrl: 'https://www.skills.google/catalog_lab/32599',
    duration: '75 Mins',
    points: 400,
    badgeName: 'Himalayan ML Master',
    tags: ['Kubeflow', 'Vertex Endpoints', 'TensorFlow', 'Cloud GPUs'],
    syllabus: [
      'Architect production ML pipelines using Kubeflow and Vertex AI Pipelines',
      'Containerize deep learning models with custom Docker training environments',
      'Deploy scalable Vertex AI prediction endpoints with autoscaling GPUs',
      'Implement model monitoring for feature drift and latency anomalies'
    ]
  },
  {
    id: 'genai-essentials',
    level: 'bonus',
    levelLabel: '★ Special Topic',
    badgeClass: 'badge-bonus',
    icon: 'psychology',
    title: 'Build Agent Search Apps using AI Applications',
    description: 'Unlock the power of LLMs and prompt engineering to build intelligent applications. Focus on mastering the latest LLM techniques and prompt engineering.',
    labUrl: 'https://www.skills.google/catalog_lab/6725',
    duration: '90 Mins',
    points: 500,
    badgeName: 'Cyber Chiya AI Champion',
    tags: ['Gemini 1.5 Pro', 'Multimodal Prompting', 'Vector Search', 'Function Calling'],
    syllabus: [
      'Master structured prompt engineering and zero-shot reasoning with Gemini',
      'Integrate Multimodal inputs (audio, video, code) into real-time apps',
      'Implement Retrieval-Augmented Generation (RAG) using Vertex Vector Search',
      'Build tool-calling AI agents with Python and Google Gen AI SDK'
    ]
  }
];

// State Management
const state = {
  soundEnabled: true,
  activeFilter: 'all',
  completedLabs: JSON.parse(localStorage.getItem('chiya_completed_labs') || '[]'),
  totalPoints: parseInt(localStorage.getItem('chiya_total_points') || '0', 10)
};

// Web Audio API Synthesizer
class SoundFx {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
  }

  playClick() {
    if (!state.soundEnabled) return;
    try {
      this.init();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, this.ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.05); // A5
      
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch (e) {
      // Audio context might be restricted
    }
  }

  playSuccess() {
    if (!state.soundEnabled) return;
    try {
      this.init();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        
        gain.gain.setValueAtTime(0.15, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.25);
      });
    } catch (e) {}
  }
}

const sfx = new SoundFx();

// Ambient Canvas Particle & Steam Engine
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(width > 768 ? 45 : 20, 60);

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 10;
      this.size = Math.random() * 2.5 + 1;
      this.speedY = Math.random() * 0.6 + 0.2;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.5 + 0.2;
      this.color = Math.random() > 0.6 
        ? 'rgba(173, 198, 255,' 
        : (Math.random() > 0.5 ? 'rgba(235, 194, 54,' : 'rgba(255, 64, 129,');
      this.steamWiggle = Math.random() * 100;
    }

    update() {
      this.y -= this.speedY;
      this.steamWiggle += 0.02;
      this.x += Math.sin(this.steamWiggle) * 0.5 + this.speedX;

      if (this.y < -10) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `${this.color} ${this.opacity})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color + ' 0.8)';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let p of particles) {
      p.update();
      p.draw();
    }
    requestAnimationFrame(animate);
  }

  animate();
}

// Toast Notifications
function showToast(message, icon = 'check_circle') {
  const toast = document.getElementById('toast-notification');
  const toastText = document.getElementById('toast-text');
  const toastIcon = document.getElementById('toast-icon');
  
  if (!toast) return;
  
  toastText.textContent = message;
  toastIcon.textContent = icon;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// Update Arcade Progress UI
function updateArcadeProgress() {
  const completedCount = state.completedLabs.length;
  const totalCount = TRACKS_DATA.length;
  const percentage = Math.round((completedCount / totalCount) * 100);

  const progressFill = document.getElementById('progress-bar-fill');
  const progressText = document.getElementById('progress-percent-text');
  const arcadePointsVal = document.getElementById('arcade-points-val');
  const navPointsVal = document.getElementById('nav-points-val');

  if (progressFill) progressFill.style.width = `${Math.max(percentage, 10)}%`;
  if (progressText) progressText.textContent = `${completedCount}/${totalCount} Tracks Completed (${percentage}%)`;
  if (arcadePointsVal) arcadePointsVal.textContent = `${state.totalPoints} XP`;
  if (navPointsVal) navPointsVal.textContent = `${state.totalPoints} XP`;

  // Update Badges
  TRACKS_DATA.forEach((track, idx) => {
    const badgeEl = document.getElementById(`badge-item-${idx}`);
    if (badgeEl) {
      if (state.completedLabs.includes(track.id)) {
        badgeEl.classList.add('unlocked');
      } else {
        badgeEl.classList.remove('unlocked');
      }
    }
  });

  localStorage.setItem('chiya_completed_labs', JSON.stringify(state.completedLabs));
  localStorage.setItem('chiya_total_points', state.totalPoints.toString());
}

// Modal Details Handler
function openLabModal(trackId) {
  sfx.playClick();
  const track = TRACKS_DATA.find(t => t.id === trackId);
  if (!track) return;

  const modal = document.getElementById('lab-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalLevel = document.getElementById('modal-level-badge');
  const modalSyllabus = document.getElementById('modal-syllabus-list');
  const modalLaunchBtn = document.getElementById('modal-launch-btn');
  const modalCompleteBtn = document.getElementById('modal-complete-btn');

  modalTitle.textContent = track.title;
  modalDesc.textContent = track.description;
  modalLevel.textContent = `${track.levelLabel} • ${track.duration} • +${track.points} XP`;
  modalLevel.className = `level-badge ${track.badgeClass}`;
  
  modalLaunchBtn.href = track.labUrl;

  // Render syllabus
  modalSyllabus.innerHTML = track.syllabus.map(item => `
    <li class="modal-syllabus-item">
      <span class="material-symbols-outlined">check_circle</span>
      <span>${item}</span>
    </li>
  `).join('');

  // Is completed
  const isCompleted = state.completedLabs.includes(track.id);
  modalCompleteBtn.innerHTML = isCompleted 
    ? `<span class="material-symbols-outlined">restart_alt</span> Mark Incomplete` 
    : `<span class="material-symbols-outlined">verified</span> Mark as Completed (+${track.points} XP)`;

  modalCompleteBtn.onclick = () => {
    if (state.completedLabs.includes(track.id)) {
      state.completedLabs = state.completedLabs.filter(id => id !== track.id);
      state.totalPoints = Math.max(0, state.totalPoints - track.points);
      showToast(`Removed from completed: ${track.title}`, 'info');
    } else {
      state.completedLabs.push(track.id);
      state.totalPoints += track.points;
      sfx.playSuccess();
      showToast(`🎉 Level Up! Earned +${track.points} XP & Unlocked ${track.badgeName}!`, 'military_tech');
    }
    updateArcadeProgress();
    openLabModal(track.id);
  };

  modal.classList.add('open');
}

function closeLabModal() {
  sfx.playClick();
  const modal = document.getElementById('lab-modal');
  if (modal) modal.classList.remove('open');
}

// Track Filter Handler
function setupFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.track-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      sfx.playClick();
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      state.activeFilter = filter;

      cards.forEach(card => {
        const level = card.getAttribute('data-level');
        if (filter === 'all' || level === filter) {
          card.style.display = 'flex';
          card.style.animation = 'modalFadeIn 0.3s ease-out';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  initAmbientCanvas();
  setupFilters();
  updateArcadeProgress();

  // Sound Toggle
  const soundBtn = document.getElementById('sound-toggle-btn');
  const soundIcon = document.getElementById('sound-icon');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      soundIcon.textContent = state.soundEnabled ? 'volume_up' : 'volume_off';
      if (state.soundEnabled) sfx.playClick();
      showToast(state.soundEnabled ? 'Arcade Audio: Enabled' : 'Arcade Audio: Muted', state.soundEnabled ? 'volume_up' : 'volume_off');
    });
  }

  // Mobile Menu Toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      sfx.playClick();
      mobileDrawer.classList.toggle('open');
    });
  }

  // Scroll detection for Navbar
  const navbar = document.querySelector('.top-navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  // Modal Close Button & Backdrop Click
  const modal = document.getElementById('lab-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeLabModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLabModal();
    });
  }

  // Attach quick view triggers to track cards
  document.querySelectorAll('.btn-quick-view').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const trackId = btn.getAttribute('data-track-id');
      openLabModal(trackId);
    });
  });

  // Attach lab start clicks to sound & toast
  document.querySelectorAll('.btn-start-lab').forEach(link => {
    link.addEventListener('click', () => {
      sfx.playClick();
      const title = link.getAttribute('data-title') || 'Cloud Lab';
      showToast(`Launching Google Cloud Skill Boost: ${title}`, 'rocket_launch');
    });
  });

  // Hero Start Learning smooth scroll
  const heroCta = document.getElementById('hero-start-cta');
  if (heroCta) {
    heroCta.addEventListener('click', (e) => {
      e.preventDefault();
      sfx.playClick();
      document.getElementById('learning-tracks')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Skills Boost Form buttons sound & toast
  const navFormBtn = document.getElementById('nav-skills-boost-cta');
  if (navFormBtn) {
    navFormBtn.addEventListener('click', () => {
      sfx.playClick();
      showToast('Opening Skills Boost access form (Submit your email for free lab credits!)', 'mail');
    });
  }

  const heroRegBtn = document.getElementById('hero-register-cta');
  if (heroRegBtn) {
    heroRegBtn.addEventListener('click', () => {
      sfx.playClick();
      showToast('Opening Skills Boost access form...', 'mail');
    });
  }
});

