document.addEventListener('DOMContentLoaded', () => {

  const container = document.getElementById('site-sections');

// ------------------------
// LOAD COMPONENT
// ------------------------
  function load(file) {
    fetch(`components/${file}`)
      .then(res => res.text())
      .then(html => {
        container.innerHTML = html;
        window.scrollTo(0, 0);
        initGallery();
        initGalleryPage();
        initLandingGallery();
        initContactForm();
        initDataFileLinks();
      });
  }

  // ------------------------
  // INIT NAV (after header loads)
  // ------------------------
  window.initNav = () => {
    const burger = document.getElementById('burger');
    const menu = document.getElementById('navMenu');

    if (burger && menu) {
      burger.onclick = () => {
        burger.classList.toggle('is-active');
        menu.classList.toggle('is-active');
      };
    }

      initDataFileLinks();
    };

  function initDataFileLinks() {
  document.querySelectorAll('[data-file]').forEach(link => {
    link.onclick = (e) => {
      e.preventDefault();
      load(link.dataset.file);
    };
  });
  }

  // ------------------------
  // GALLERY PAGE INIT
  // ------------------------
  function initGalleryPage() {
  const grid = document.getElementById('gallery-grid');

  if (!grid) return;

  galleryImages.forEach(image => {
    grid.innerHTML += `
      <div class="column is-3">
        <figure class="image">
          <img src="${image}" alt="">
        </figure>
      </div>
    `;
   });
  }
  
  // ------------------------
  // GALLERY LANDING INIT
  // ------------------------
  function initLandingGallery() {
    const track = document.getElementById('landing-gallery');

    if (!track) return;

    galleryImages.forEach(image => {
      track.innerHTML += `
        <figure class="gallery-item image">
          <img src="${image}" alt="">
        </figure>
      `;
    });
  }

  // ------------------------
  // GALLERY SCROLL
  // ------------------------
  function initGallery() {
    const track = document.querySelector('.gallery-track');
    const leftButton = document.querySelector('.gallery-nav.left');
    const rightButton = document.querySelector('.gallery-nav.right');

    if (!track || !leftButton || !rightButton) return;

    leftButton.onclick = () => {
      track.scrollBy({
        left: -300,
        behavior: 'smooth'
      });
    };

    rightButton.onclick = () => {
      track.scrollBy({
        left: 300,
        behavior: 'smooth'
      });
    };
  }

  // ------------------------
  // LOAD STATIC PARTS
  // ------------------------
  fetch('components/header.html')
    .then(res => res.text())
    .then(html => {
      document.getElementById('site-header').innerHTML = html;
      window.initNav();
    });

  fetch('components/footer.html')
    .then(res => res.text())
    .then(html => {
      document.getElementById('site-footer').innerHTML = html;
    });

  // Initial page
  load('1_landing.html');

});

// ------------------------
// CONTACT FORM HANDLER
// ------------------------
function initContactForm() {
  const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzdtlr3Ldc13ffahtZXRQ-g8oH1Lj7WdSfbxNM-BPt0aWjWIwpPSNniOLMXcwwuo-6i/exec"; // paste your /exec URL here
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('contact-form-status');
    const data = new FormData(form);

    fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      body: data
    })
      .then(() => {
        status.textContent = "Thanks — your message was sent!";
        form.reset();
      })
      .catch(() => {
        status.textContent = "Something went wrong. Please try again.";
      });
  });
}