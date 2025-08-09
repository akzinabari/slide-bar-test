document.querySelectorAll('.to-dropdown > a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const parentLi = this.parentElement;
    const dropdown = parentLi.querySelector('.dropdown');

    const isOpen = dropdown.classList.contains('show');

    // Close all dropdowns
    document.querySelectorAll('.to-dropdown').forEach(item => {
      item.classList.remove('open');
      const d = item.querySelector('.dropdown');
      if (d) d.classList.remove('show');
    });

    // Reopen the clicked one if it was closed
    if (!isOpen) {
      dropdown.classList.add('show');
      parentLi.classList.add('open');
    }
  });
});