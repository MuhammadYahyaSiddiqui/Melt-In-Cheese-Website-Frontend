(function() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  const links = [
    { name: 'Home', href: 'index.html' },
    { name: 'About', href: 'about.html' },
    { name: 'Menu', href: 'menu.html' },
    { name: 'Deals', href: 'deals.html' },
    { name: 'Order Now', href: 'order.html', badge: 'Hot' },
    { name: 'Contact', href: 'contact.html' },
    { name: 'Login', href: 'login.html' }
  ];

  const linksHtml = links.map(link => {
    const isActive = currentPath === link.href ? 'active' : '';
    const badgeHtml = link.badge ? ` <span class="badge bg-warning text-dark" style="font-size:0.65rem; padding: 2px 6px; border-radius: 4px;">${link.badge}</span>` : '';
    return `<li><a href="${link.href}" class="${isActive}">${link.name}${badgeHtml}</a></li>`;
  }).join('\n');

  const navContainer = document.getElementById('navbar');
  if (navContainer) {
    navContainer.innerHTML = `
    <!-- TOP BAR -->
    <div class="top-bar">
      <div class="container d-flex flex-wrap justify-content-between align-items-center">
        <div>
          <span class="me-3"><i class="fa fa-location-dot me-1 text-warning"></i> Karachi, Pakistan</span>
          <span class="me-3"><i class="fa fa-envelope me-1 text-warning"></i> meltincheese@gmail.com</span>
          <span><i class="fa fa-clock me-1 text-warning"></i> Open: 6PM – 3:30AM</span>
        </div>
        <div>
          <a href="tel:03341668884" class="text-warning fw-bold text-decoration-none"><i class="fa fa-phone me-1"></i> 0334-1668884</a>
        </div>
      </div>
    </div>

    <!-- NAVBAR -->
    <nav class="navbar-main">
      <div class="container">
        <a href="index.html" class="nav-logo">
          <img src="Assests/Images/logo melt in cheese.png" alt="Melt'in Cheese Logo" onerror="this.src='Assests/Images/Logo.png'">
          <div class="logo-text">
            <div class="brand">Melt'in Cheese</div>
            <div class="sub">Meals on the Wheels</div>
          </div>
        </a>
        <button class="nav-toggle" id="navToggle" aria-label="Toggle Navigation"><i class="fa fa-bars"></i></button>
        <ul class="nav-links" id="navLinks">
          ${linksHtml}
        </ul>
        <div class="nav-social">
          <a href="https://www.facebook.com/MeltIncheesepk" target="_blank" title="Facebook"><i class="fab fa-facebook fs-5 text-white"></i></a>
          <a href="https://www.instagram.com/meltincheesepk/?hl=en" target="_blank" title="Instagram"><i class="fab fa-instagram fs-5 text-white ms-2"></i></a>
          <a href="order.html" class="btn btn-sm btn-warning fw-bold ms-3 px-3 py-1 text-dark d-none d-lg-inline-block">Order Now</a>
        </div>
      </div>
    </nav>
    `;

    // Mobile nav toggle handler
    const toggleBtn = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (toggleBtn && navLinks) {
      toggleBtn.addEventListener('click', function() {
        navLinks.classList.toggle('open');
      });
    }
  }
})();
