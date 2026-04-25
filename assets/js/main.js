document.addEventListener("DOMContentLoaded", () => {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
      return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
      return new bootstrap.Popover(popoverTriggerEl);
    });
  
    const forms = document.querySelectorAll('.needs-validation');
    Array.prototype.slice.call(forms).forEach(function (form) {
      form.addEventListener('submit', function (event) {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }
        form.classList.add('was-validated');
      }, false);
    });
  
    const addToCartBtns = document.querySelectorAll('.btn-add-to-cart');
    const cartBadge = document.getElementById('cart-badge');
    
    if (addToCartBtns && cartBadge) {
      addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          let currentCount = parseInt(cartBadge.innerText);
          if(isNaN(currentCount)) currentCount = 0;
          cartBadge.innerText = currentCount + 1;
          
          const originalText = btn.innerHTML;
          btn.innerHTML = '<i class="bi bi-check2"></i> Dodano';
          btn.classList.replace('btn-accent', 'btn-success');
          
          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.classList.replace('btn-success', 'btn-accent');
          }, 2000);
        });
      });
    }
  
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
      card.addEventListener('click', () => {
        const link = card.querySelector('a.card-title');
        if (link && link.href) {
          window.location.href = link.href;
        }
      });
    });

    const itemsPerPageSelect = document.getElementById('itemsPerPage');
    if (itemsPerPageSelect) {
      const savedPerPage = localStorage.getItem('itemsPerPage');
      if (savedPerPage && [...itemsPerPageSelect.options].some(o => o.value === savedPerPage)) {
        itemsPerPageSelect.value = savedPerPage;
      }

      itemsPerPageSelect.addEventListener('change', function() {
        const selectedValue = this.value;
        localStorage.setItem('itemsPerPage', selectedValue);
        
        const url = new URL(window.location);
        url.searchParams.set('per_page', selectedValue);
        window.location.href = url.toString();
      });
    }

    const filtersPanel = document.getElementById('filtersPanel');
    const filterToggleBtn = document.getElementById('filterToggleBtn');
    const filterChevron = filterToggleBtn ? filterToggleBtn.querySelector('.filter-chevron') : null;

    if (filtersPanel && filterToggleBtn) {
      filtersPanel.addEventListener('show.bs.collapse', () => {
        if (filterChevron) filterChevron.classList.remove('collapsed');
        filterToggleBtn.setAttribute('aria-expanded', 'true');
      });
      filtersPanel.addEventListener('hide.bs.collapse', () => {
        if (filterChevron) filterChevron.classList.add('collapsed');
        filterToggleBtn.setAttribute('aria-expanded', 'false');
      });

      function handleFilterResponsive() {
        const isDesktop = window.innerWidth >= 992;
        if (isDesktop) {
          filtersPanel.classList.add('show');
          filterToggleBtn.style.display = 'none';
        } else {
          filterToggleBtn.style.display = '';
        }
      }

      handleFilterResponsive();
      window.addEventListener('resize', handleFilterResponsive);
    }
  });
