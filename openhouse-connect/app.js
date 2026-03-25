document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Logic
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');

  const openMobileMenu = () => {
    mobileMenu.classList.add('open');
    mobileMenuOverlay.classList.add('open');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  };

  const closeMobileMenu = () => {
    mobileMenu.classList.remove('open');
    mobileMenuOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', openMobileMenu);
  }
  
  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMobileMenu);
  }

  if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener('click', closeMobileMenu);
  }

  // Dual-toggle Search Bar (Buy/Rent)
  const buyToggle = document.getElementById('toggle-buy');
  const rentToggle = document.getElementById('toggle-rent');

  if (buyToggle && rentToggle) {
    buyToggle.addEventListener('click', () => {
      buyToggle.classList.add('active');
      rentToggle.classList.remove('active');
    });

    rentToggle.addEventListener('click', () => {
      rentToggle.classList.add('active');
      buyToggle.classList.remove('active');
    });
  }

  // Highlight active nav links based on current page
  const updateActiveNavLinks = () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav-links a');
    
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };
  
  updateActiveNavLinks();
});
