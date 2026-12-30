document.addEventListener('DOMContentLoaded', () => {
    const categoryLinks = document.querySelectorAll('.category-link');
    const menuSections = document.querySelectorAll('.menu-section');
    
    // Function to show a specific category
    function showCategory(categoryId) {
        // Remove '#' if present
        const targetId = categoryId.startsWith('#') ? categoryId.substring(1) : categoryId;
        
        menuSections.forEach(section => {
            section.classList.remove('active');
            if (section.id === targetId) {
                section.classList.add('active');
            }
        });

        categoryLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${targetId}`) {
                link.classList.add('active');
            }
        });
    }

    if (categoryLinks.length > 0) {
        categoryLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const id = link.getAttribute('href');
                showCategory(id);
                
                // Scroll to the category nav if on mobile to ensure visibility
                const navWrapper = document.querySelector('.category-nav-wrapper');
                if (window.innerWidth <= 768 && navWrapper) {
                    const offset = 90;
                    const top = navWrapper.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            });
        });

        // Initialize: Show Beverages by default
        showCategory('beverages');
    }
});
