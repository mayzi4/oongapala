// Photo Upload with Protection
document.addEventListener('DOMContentLoaded', function() {
  // Theme toggle with persistence
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.classList.add('dark');
      if (themeToggle) themeToggle.textContent = '☀️';
    } else {
      root.classList.remove('dark');
      if (themeToggle) themeToggle.textContent = '🌙';
    }
  }

  // Load saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  } else {
    applyTheme('light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const isDark = root.classList.contains('dark');
      const next = isDark ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('theme', next);
    });
  }
});

// Photo Upload with Protection
document.addEventListener('DOMContentLoaded', function() {
  const uploadPic = document.getElementById('uploadPic');
  const profilePic = document.getElementById('profilePic');
  const photoStatus = document.getElementById('photoStatus');
  let photoUploaded = false;

  // Check if photo was already uploaded (stored in localStorage)
  const savedPhoto = localStorage.getItem('profilePhoto');
  if (savedPhoto) {
    profilePic.src = savedPhoto;
    photoUploaded = true;
    photoStatus.style.display = 'block';
    uploadPic.style.display = 'none'; // Hide upload after photo is set
  }

  // Photo upload handler
  uploadPic.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(e) {
        // Update the profile picture
        profilePic.src = e.target.result;
        
        // Save to localStorage to persist the photo
        localStorage.setItem('profilePhoto', e.target.result);
        
        // Mark as uploaded and show status
        photoUploaded = true;
        photoStatus.style.display = 'block';
        
        // Hide the upload input to prevent further changes
        uploadPic.style.display = 'none';
        
      };
      reader.readAsDataURL(file);
    }
  });

  // Prevent right-click context menu on profile picture
  profilePic.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    return false;
  });

  // Prevent drag and drop on profile picture
  profilePic.addEventListener('dragstart', function(e) {
    e.preventDefault();
    return false;
  });

  // Add visual protection indicator
  if (photoUploaded) {
    profilePic.style.position = 'relative';
    profilePic.style.border = '4px solid #28a745'; // Green border for protected photo
  }
});

// Skills Button Click Handler
document.addEventListener('DOMContentLoaded', function() {
  const skillsButton = document.getElementById('skillsButton');
  
  skillsButton.addEventListener('click', function() {
    const url = this.getAttribute('data-url');
    
    if (url && url.trim() !== '') {
      // If a URL is provided, open it in a new tab
      window.open(url, '_blank');
    } else {
      // If no URL is set, show a message to set one
      alert('Skills button is ready! Please add your link in the HTML file.\n\nTo add a link:\n1. Find the Skills section in index.html\n2. Add your URL to the data-url attribute\n\nExample: data-url="https://your-link-here.com"');
    }
  });
});

// Optional: Skills Modal Function (uncomment to use)
/*
function showSkillsModal() {
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background: rgba(0,0,0,0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  `;
  
  const content = document.createElement('div');
  content.style.cssText = `
    background: white;
    padding: 40px;
    border-radius: 20px;
    max-width: 500px;
    text-align: center;
  `;
  
  content.innerHTML = `
    <h2 style="color: #667eea; margin-bottom: 20px;">My Skills</h2>
    <p style="margin-bottom: 20px;">Here are my key skills and abilities:</p>
    <ul style="text-align: left; margin-bottom: 20px;">
      <li>Web Design (slight)</li>
      <li>Creative Writing</li>
      <li>Photo Editing</li>
      <li>Communication</li>
      <li>Can Cook</li>
      <li>Can Be a Good Friend</li>
    </ul>
    <button onclick="this.parentElement.parentElement.remove()" style="background: #667eea; color: white; border: none; padding: 10px 20px; border-radius: 10px; cursor: pointer;">Close</button>
  `;
  
  modal.appendChild(content);
  document.body.appendChild(modal);
  
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.remove();
    }
  });
}
*/

// Social Media Button Click Handlers
document.addEventListener('DOMContentLoaded', function() {
  const socialButtons = document.querySelectorAll('.social-btn');
  
  socialButtons.forEach(button => {
    button.addEventListener('click', function() {
      const url = this.getAttribute('data-url');
      if (url && url !== 'https://www.instagram.com/your_instagram_username') {
        window.open(url, '_blank');
      } else if (url === 'https://www.instagram.com/your_instagram_username') {
        alert('Please update the Instagram URL in the HTML file with your actual Instagram username.');
      }
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const gmailBtn = document.querySelector('.social-btn .social-icon') ? document.getElementById('gmailBtn') : document.querySelector('.social-links button[data-url*="myaccount"]');
  // fallbacks: prefer explicit #gmailBtn if present, otherwise find the Gmail button by data-url
  const explicitBtn = document.getElementById('gmailBtn');
  const gmailButton = explicitBtn || gmailBtn;
  const gmailNote = document.getElementById('gmailNote');

  if (!gmailButton || !gmailNote) return;

  // ensure the button has an id and proper type for accessibility
  if (!gmailButton.id) gmailButton.id = 'gmailBtn';
  gmailButton.setAttribute('type', 'button');

  gmailButton.addEventListener('click', (e) => {
    const visible = gmailNote.classList.toggle('visible');
    gmailNote.setAttribute('aria-hidden', String(!visible));
    gmailButton.setAttribute('aria-expanded', String(visible));
  });

  document.addEventListener('click', (e) => {
    if (!gmailNote.classList.contains('visible')) return;
    if (gmailButton.contains(e.target) || gmailNote.contains(e.target)) return;
    gmailNote.classList.remove('visible');
    gmailNote.setAttribute('aria-hidden', 'true');
    gmailButton.setAttribute('aria-expanded', 'false');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      gmailNote.classList.remove('visible');
      gmailNote.setAttribute('aria-hidden', 'true');
      gmailButton.setAttribute('aria-expanded', 'false');
    }
  });
});
