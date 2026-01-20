// LOGO TOGGLE
const paths = {
  logoLight: "images/logo-light.png",
  logoDark: "images/logo-dark.png"
};

const toggle = document.getElementById('toggle');
const body = document.body;
const navbarLogo = document.getElementById('logo');
const heroLogo = document.getElementById('heroLogo');

toggle.addEventListener('click', () => {
  body.classList.toggle('dark');

  if(body.classList.contains('dark')) {
    navbarLogo.src = paths.logoLight;
    heroLogo.src = paths.logoLight;

    document.documentElement.style.setProperty('--header-color-light', '#ffffff'); // dark mode headers
  } else {
    navbarLogo.src = paths.logoLight;
    heroLogo.src = paths.logoDark;

    document.documentElement.style.setProperty('--header-color-light', '#000000'); // light mode headers
  }
});

// SMOOTH SCROLL NAVIGATION
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    
    // Check if this is the Projects link (empty href or href="#")
    if((href === '#' || href === '') && link.textContent.trim() === 'Projects') {
      e.preventDefault();
      const projectsSection = document.querySelector('.projects');
      if(projectsSection) {
        projectsSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
    // Handle other navigation links
    else if(href.startsWith('#') && href !== '#') {
      const targetID = href.substring(1);
      const targetSection = document.getElementById(targetID);
      
      if(targetSection) {
        e.preventDefault();
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});