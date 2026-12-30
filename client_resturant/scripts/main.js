
document.addEventListener('DOMContentLoaded', () => {
    // Avoid autoplaying decorative video for reduced-motion users
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('.hero-video').forEach(video => {
            video.pause();
            video.removeAttribute('autoplay');
        });
    }

    // Accessible mobile navigation
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const closeNavigation = () => {
        if (!mobileToggle || !navLinks) return;
        navLinks.classList.remove('active');
        mobileToggle.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.setAttribute('aria-label', 'Open navigation');
    };
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            mobileToggle.classList.toggle('active', isOpen);
            mobileToggle.setAttribute('aria-expanded', String(isOpen));
            mobileToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
        });
        navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNavigation));
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') closeNavigation();
        });
    }

    // Scroll Header Effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Scroll Fade Animation using Intersection Observer
    const fadeElems = document.querySelectorAll('.fade-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    fadeElems.forEach(el => observer.observe(el));

    // Menu Download Animation - triggers every time section is visible
    const menuDownloadBtn = document.querySelector('.menu-download-text .btn');
    const menuDownloadImg = document.querySelector('.menu-download-image img');
    
    const menuDownloadObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);
    
    if (menuDownloadBtn) menuDownloadObserver.observe(menuDownloadBtn);
    if (menuDownloadImg) menuDownloadObserver.observe(menuDownloadImg);

    // Smooth scrolling for valid in-page links
    document.querySelectorAll('a[href^="#"]:not(.category-link)').forEach(anchor => {
        anchor.addEventListener('click', function (event) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (!target) return;
            event.preventDefault();
            closeNavigation();
            target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        });
    });

    // Single-video gallery modal
    const videoModal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    const closeModal = document.getElementById('closeModal');
    const videoThumbnail = document.querySelector('.video-thumbnail');
    const galleryVideo = 'assets/videos/hero_section_bg_video.mp4';
    let previousBodyOverflow = '';

    function openVideoModal() {
        if (!videoModal || !modalVideo) return;
        previousBodyOverflow = document.body.style.overflow;
        modalVideo.src = galleryVideo;
        videoModal.classList.add('active');
        videoModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        const playRequest = modalVideo.play();
        if (playRequest && typeof playRequest.catch === 'function') playRequest.catch(() => {});
        if (closeModal) closeModal.focus();
    }

    function closeVideoModal() {
        if (!videoModal || !modalVideo) return;
        videoModal.classList.remove('active');
        videoModal.setAttribute('aria-hidden', 'true');
        modalVideo.pause();
        modalVideo.removeAttribute('src');
        modalVideo.load();
        document.body.style.overflow = previousBodyOverflow;
        if (videoThumbnail) videoThumbnail.focus();
    }

    if (videoThumbnail) videoThumbnail.addEventListener('click', openVideoModal);
    if (closeModal) closeModal.addEventListener('click', closeVideoModal);
    if (videoModal) {
        videoModal.setAttribute('aria-hidden', 'true');
        videoModal.addEventListener('click', event => {
            if (event.target === videoModal) closeVideoModal();
        });
    }
    document.addEventListener('keydown', event => {
        if (videoModal && videoModal.classList.contains('active') && event.key === 'Escape') closeVideoModal();
    });

    // Restaurant location search and filters (locations page only)
    const locationCards = Array.from(document.querySelectorAll('.location-card'));
    if (locationCards.length) {
        const searchInput = document.getElementById('location-search');
        const emirateFilter = document.getElementById('emirate-filter');
        const amenityFilter = document.getElementById('amenity-filter');
        const viewAllButton = document.querySelector('.btn-view-all');
        const positionButton = document.querySelector('.btn-position');
        const status = document.querySelector('.location-status');
        const mapFrame = document.querySelector('#location-map iframe');

        function filterLocations() {
            const term = (searchInput?.value || '').trim().toLowerCase();
            const emirate = emirateFilter?.value || '';
            const amenity = amenityFilter?.value || '';
            let visibleCount = 0;
            locationCards.forEach(card => {
                const matchesText = card.textContent.toLowerCase().includes(term);
                const matchesEmirate = !emirate || card.dataset.emirate === emirate;
                const amenities = (card.dataset.amenities || '').split(',').map(value => value.trim());
                const matchesAmenity = !amenity || amenities.includes(amenity);
                const visible = matchesText && matchesEmirate && matchesAmenity;
                card.hidden = !visible;
                if (visible) visibleCount++;
            });
            if (status && !status.textContent.startsWith('Your position')) {
                status.textContent = visibleCount ? `${visibleCount} restaurant location${visibleCount === 1 ? '' : 's'} found.` : 'No locations match your search. Try changing your filters.';
            }
        }
        [searchInput, emirateFilter, amenityFilter].forEach(control => {
            if (control) control.addEventListener(control === searchInput ? 'input' : 'change', filterLocations);
        });
        if (viewAllButton) viewAllButton.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            if (emirateFilter) emirateFilter.selectedIndex = 0;
            if (amenityFilter) amenityFilter.selectedIndex = 0;
            filterLocations();
            if (status) status.textContent = 'Showing all restaurant locations.';
        });
        if (positionButton) positionButton.addEventListener('click', () => {
            if (!navigator.geolocation) {
                if (status) status.textContent = 'Your browser does not support location access. You can still choose a branch and open directions.';
                return;
            }
            if (status) status.textContent = 'Requesting permission to access your position…';
            navigator.geolocation.getCurrentPosition(position => {
                const { latitude, longitude } = position.coords;
                if (mapFrame) mapFrame.src = `https://www.google.com/maps?q=${latitude},${longitude}&z=14&output=embed`;
                if (status) status.textContent = 'Your position is shown on the map. Choose a branch and use Get directions for a route.';
            }, error => {
                if (status) status.textContent = error.code === 1
                    ? 'Location permission was denied. Allow location access in your browser settings, or choose a branch to get directions.'
                    : 'Your position is currently unavailable. Please try again or choose a branch to get directions.';
            }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 });
        });
        filterLocations();
    }

    // Language Switcher Logic
    const langSwitcher = document.getElementById('lang-switcher');
    const translations = {
        en: {
            page_title: "Gazebo Restaurant – The Royal Indian Journey",
            nav_home: "Home",
            nav_menu: "Menu",
            nav_about: "About Us",
            nav_catering: "Catering",
            nav_locations: "Locations",
            nav_order: "Order",
            lang_btn: "عربي",
            hero_subtitle: "Welcome to",
            hero_title: "The Royal Indian Journey",
            hero_btn: "View Menu",
            about_title: "Born In The UAE",
            about_desc: "Established in the year 2000, Gazebo has become the UAE’s trusted name for exquisite Indian delicacies and exceptional service, delighting gourmands for 25 years and counting.",
            about_btn: "About Us",
            menu_title_section: "A Glorious Spread",
            menu_desc_section: "Gazebo offers an extensive menu, consisting of an array of delectable delicacies inspired by timeless recipes. Each dish takes you on a journey through the yesteryears, meticulously prepared with the freshest ingredients and irresistible Indian spices, ensuring a truly regal dining experience for our loyal patrons.",
            menu_btn_section: "View Menu",
            cta_title: "Discover our mouthwatering delicacies",
            cta_btn: "Download Menu",
            footer_feedback: "Feedback",
            footer_gift: "Gift Voucher",
            footer_copyright: "© Gazebo Restaurant",
            footer_back_to_top: "BACK TO TOP",
            reach_title: "Your Reach",
            reach_desc: "Established in the year 2000, Gazebo has become the UAE’s trusted name for exquisite Indian delicacies and exceptional service, delighting gourmands for 25 years and counting.",
            journey_title: "Journey",
            journey_desc: "Gazebo offers an extensive menu, consisting of an array of delectable delicacies inspired by timeless recipes. Each dish takes you on a journey through the yesteryears, meticulously prepared with the freshest ingredients and irresistible Indian spices, ensuring a truly regal dining experience for our loyal patrons.",
            catering_intro_subtitle: "HOST A PARTY THAT WILL BE",
            catering_intro_title: "THE TALK OF THE TOWN"
        },
        ar: {
            page_title: "مطعم غازيبو – الرحلة الهندية الملكية",
            nav_home: "الرئيسية",
            nav_menu: "القائمة",
            nav_about: "من نحن",
            nav_catering: "خدمة الضيافة",
            nav_locations: "مواقعنا",
            nav_order: "طلب",
            lang_btn: "ENG",
            hero_subtitle: "أهلاً بكم في",
            hero_title: "الرحلة الهندية الملكية",
            hero_btn: "عرض القائمة",
            about_title: "وُلِدَ في الإمارات",
            about_desc: "تأسس مطعم غازيبو في عام 2000، وأصبح الاسم الموثوق في الإمارات للأطباق الهندية الرائعة والخدمة الاستثنائية، مما يسعد الذواقة منذ 25 عاماً.",
            about_btn: "من نحن",
            menu_title_section: "تشكيلة رائعة",
            menu_desc_section: "يقدم غازيبو قائمة طعام واسعة، تتكون من مجموعة من الأطباق الشهية المستوحاة من وصفات خالدة. تأخذك كل وجبة في رحلة عبر السنين الماضية، محضرة بعناية من طازج المكونات والتوابل الهندية التي لا تقاوم، لضمان تجربة طعام ملكية حقاً لروادنا المخلصين.",
            menu_btn_section: "عرض القائمة",
            cta_title: "اكتشف أطباقنا الشهية",
            cta_btn: "تحميل القائمة",
            footer_feedback: "الملاحظات",
            footer_gift: "قسيمة الهدايا",
            footer_copyright: "© مطعم غازيبو",
            footer_back_to_top: "العودة للأعلى",
            reach_title: "نطاقنا",
            reach_desc: "تأسس مطعم غازيبو في عام 2000، وأصبح الاسم الموثوق في الإمارات للأطباق الهندية الرائعة والخدمة الاستثنائية، مما يسعد الذواقة منذ 25 عاماً.",
            journey_title: "رحلتنا",
            journey_desc: "يقدم غازيبو قائمة طعام واسعة، تتكون من مجموعة من الأطباق الشهية المستوحاة من وصفات خالدة. تأخذك كل وجبة في رحلة عبر السنين الماضية، محضرة بعناية من طازج المكونات والتوابل الهندية التي لا تقاوم، لضمان تجربة طعام ملكية حقاً لروادنا المخلصين.",
            catering_intro_subtitle: "استضف حفلة ستكون",
            catering_intro_title: "حديث المدينة"
        }
    };

    function updateLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                if (el.tagName === 'TITLE') {
                    document.title = translations[lang][key];
                } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translations[lang][key];
                } else {
                    el.textContent = translations[lang][key];
                }
            }
        });

        // Update language switcher text
        if (langSwitcher) {
            // Already handled by data-i18n check in the loop above, 
            // but we can explicitly set it if needed for the first time.
            const langBtnText = translations[lang].lang_btn;
            langSwitcher.textContent = langBtnText;
        }
        
        // Update HTML lang attribute
        document.documentElement.setAttribute('lang', lang);
        
        // Save preference
        localStorage.setItem('preferredLanguage', lang);
    }

    if (langSwitcher) {
        langSwitcher.addEventListener('click', () => {
            const currentLang = document.documentElement.getAttribute('lang') || 'en';
            const newLang = currentLang === 'en' ? 'ar' : 'en';
            updateLanguage(newLang);
        });
    }

    // Initialize from localStorage
    const savedLang = localStorage.getItem('preferredLanguage') || 'en';
    updateLanguage(savedLang);
});

