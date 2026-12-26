const headerPlaceholder = document.getElementById('header-placeholder');

fetch('header.html')
  .then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.text();
  })
  .then((html) => {
    headerPlaceholder.innerHTML = html;
    const menuToggle = headerPlaceholder.querySelector('.menu-toggle');
    const navigation = headerPlaceholder.querySelector('#primary-navigation');

    function closeMenu() {
      navigation.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }

    menuToggle.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navigation.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
      }
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', closeMenu);
  })
  .catch((error) => {
    console.error('Error loading navigation:', error);
    headerPlaceholder.textContent = 'Navigation failed to load. Please reload the page.';
  });
