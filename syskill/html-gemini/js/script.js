
    document.addEventListener('DOMContentLoaded', function () {
      var menuBtn = document.getElementById('menu-btn');
      var mobileMenu = document.getElementById('mobile-menu');
      var overlay = document.getElementById('menu-overlay');

      function toggleMenu() {
        mobileMenu.classList.toggle('-translate-x-full');
        mobileMenu.classList.toggle('translate-x-0');
        overlay.classList.toggle('hidden');
      }

      if (menuBtn) menuBtn.addEventListener('click', toggleMenu);
      if (overlay) overlay.addEventListener('click', toggleMenu);
    });

    // tailwind init script

     tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'system-ui', 'sans-serif'],
          },
          colors: {
            gemBg: '#050814',
            gemBgSoft: '#0b1220',
            gemBlue: '#2563eb',
            gemBlueSoft: '#dbeafe',
            gemBorder: '#e4e8f5',
            gemCard: '#f8fafc',
          },
        },
      },
    };
  