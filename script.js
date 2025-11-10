document.addEventListener('DOMContentLoaded', () => {

    // --- UTILITY FUNCTION ---
    // Throttles a function to limit how often it can be called.
    const throttle = (func, limit) => {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };

    // --- MOBILE NAVIGATION ---
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close mobile menu when a link is clicked
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }

    // --- SCROLLED HEADER & PARALLAX EFFECT ---
    // Use a single throttled listener for scroll effects that need pageYOffset
    const handleScrollEffects = () => {
        // Parallax effect for hero section
        const heroImage = document.querySelector('.hero-image');
        if (heroImage) {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3; // Adjust rate for a more subtle effect
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    };
    
    // Add the single, throttled scroll listener
    window.addEventListener('scroll', throttle(handleScrollEffects, 100));
    
    // Use IntersectionObserver for the header background change
    const header = document.querySelector('.header');
    const headerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // When the top of the page is not intersecting (i.e., scrolled down), add the class
            if (!entry.isIntersecting) {
                header.classList.add('header--scrolled');
            } else {
                header.classList.remove('header--scrolled');
            }
        });
    }, { rootMargin: '100px 0px 0px 0px' }); // Observe a point 100px below the top
    
    // To observe the top of the page, we can observe the hero section
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        headerObserver.observe(heroSection);
    }

    // --- ACTIVE NAVIGATION LINK ON SCROLL ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const activeNavObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    // Check if the link's href matches the section's id
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-40% 0px -60% 0px' // Activates when section is in the middle 20% of the screen
    });

    sections.forEach(section => activeNavObserver.observe(section));

    // --- FADE-IN ANIMATIONS ON SCROLL ---
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    const elementsToAnimate = document.querySelectorAll('.program-card, .instructor-card, .gallery-item, .about-text, .about-stats, .stat');
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in');
        fadeObserver.observe(el);
    });
    
    // --- COUNTER ANIMATION ---
    const animateCounters = () => {
        const counters = document.querySelectorAll('.stat h3');
        counters.forEach(counter => {
            const updateCounter = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText.replace(/\D/g, '');
                const increment = target / 100;

                if (count < target) {
                    counter.innerText = `${Math.ceil(count + increment)}+`;
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = `${target}+`;
                }
            };

            const counterObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        // Add data-target from original text content to prevent re-reads
                        if (!counter.hasAttribute('data-target')) {
                            counter.setAttribute('data-target', counter.innerText.replace(/\D/g, ''));
                            counter.innerText = '0+';
                        }
                        updateCounter();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.8 });

            counterObserver.observe(counter);
        });
    };
    animateCounters();
    
    // --- CONTACT FORM HANDLING ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;

            // Simulate sending data
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;

            setTimeout(() => {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }

    // --- GALLERY LIGHTBOX ---
    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('click', () => {
            // Create elements with classes instead of inline styles
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox-overlay';

            const enlargedImg = document.createElement('img');
            enlargedImg.className = 'lightbox-image';
            enlargedImg.src = img.src;

            lightbox.appendChild(enlargedImg);
            document.body.appendChild(lightbox);
            
            // Function to close the lightbox
            const closeLightbox = () => {
                document.body.removeChild(lightbox);
                document.removeEventListener('keydown', handleEscape);
            };

            // Close on click
            lightbox.addEventListener('click', closeLightbox);
            
            // Close on escape key
            const handleEscape = (e) => {
                if (e.key === 'Escape') closeLightbox();
            };
            document.addEventListener('keydown', handleEscape);
        });
    });
        // --- LOCATION CARD INTERACTIVITY ---
    const locationCards = document.querySelectorAll('.location-card');
    const locationDetails = document.getElementById('locationDetails');

    const branchData = {
        main: {
            name: "Main Branch",
            master: "Sensei Rakesh",
            image: "Public/IMG-20251015-WA0014.jpg",
            address: "#3994 7th Cross, 1st Main Road, Bengaluru, Karnataka 560021",
            contact: "+91 85534 40100",
            map: "https://www.google.com/maps?sca_esv=e03ed720f0fdf65a&output=search&q=Aryan+Martial+Arts+Bangalore&source=lnms&fbs=AIIjpHxU7SXXniUZfeShr2fp4giZ1Y6MJ25_tmWITc7uy4KIetxLMeWi1u_d0OMRvkClUba76WL62NDKV-tuv6_wPYBCQ_izzuyJPycJyJkI2VDlEb7_-rGWzmKh9xzGT6yfPJ4wTb5oB8eDIq-AmU2sM_mdc8GEGxMLqp7owfobGkGd_h3GdOnsxC0OP3YFIsNm5eB3YaK3wXpn6LxGI_5VW7cXaAVdXA&entry=mc&ved=1t:200715&ictx=111"
        },
        nandini: {
            name: "Nandini Layout",
            master: "Sensei Shivaprasad",
            image: "Public/nandini.jpg",
            address: "97/A, near susheela naidu kalyana mantapa, AGB 2nd Stage, JC Nagar, Stage 2, Nandini Layout, Bengaluru, Karnataka 560096",
            contact: "+91 98440 63530",
            map: "https://www.google.com/maps/place/Aryan+Martial+Arts+Nandini+Layout/@13.007745,77.5349321,17z/data=!4m14!1m7!3m6!1s0x3bae3d0011fbe277:0x63906174e77ae5d2!2sAryan+Martial+Arts+Nandini+Layout!8m2!3d13.007745!4d77.537507!16s%2Fg%2F11wvfjd1v8!3m5!1s0x3bae3d0011fbe277:0x63906174e77ae5d2!8m2!3d13.007745!4d77.537507!16s%2Fg%2F11wvfjd1v8?entry=ttu&g_ep=EgoyMDI1MTAxMi4wIKXMDSoASAFQAw%3D%3D"
        },
        basaveshwar: {
            name: "Basaveshwaranagar",
            master: "Sensei Monish",
            image: "Public/netaji.jpg",
            address: "Netaji Subhash Chandra Bose Ground, Saneguruvanahalli, Basaveshwar Nagar, Bengaluru, Karnataka 560079",
            contact: "+91 91080 88945",
            map: "https://www.google.com/maps/place/Netaji+Subhash+Chandra+Bosh+ground/@12.9906687,77.5414429,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae3d006f5d08fb:0xda355e37b11d507b!8m2!3d12.9906635!4d77.5440178!16s%2Fg%2F11w7jfdb6n?entry=ttu&g_ep=EgoyMDI1MTAxMi4wIKXMDSoASAFQAw%3D%3D"
        }
    };

    locationCards.forEach(card => {
        card.addEventListener('click', () => {
            const branchKey = card.getAttribute('data-branch');
            const branch = branchData[branchKey];

            if (branch) {
                locationDetails.innerHTML = `
                    <h4>${branch.name}</h4>
                    <p><strong>Master:</strong> ${branch.master}</p>
                    <img src="${branch.image}" alt="${branch.name}">
                    <p><strong>Address:</strong> ${branch.address}</p>
                    <p><strong>Master:</strong> ${branch.master}</p>
                    <p><strong>Contact:</strong> ${branch.contact}</p>
                    <p><a href="${branch.map}" target="_blank">📍 Open in Maps</a></p>
                `;
                locationDetails.style.display = 'block';
                locationDetails.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

});