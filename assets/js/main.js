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

    document.querySelectorAll('[data-file]').forEach(link => {
      link.onclick = (e) => {
        e.preventDefault();
        load(link.dataset.file);
      };
    });
  };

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