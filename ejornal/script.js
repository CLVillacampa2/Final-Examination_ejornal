// Smooth Scrolling for Global Navigation Links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        window.scrollTo({
            top: targetElement.offsetTop - 90, // Header clearance offset
            behavior: 'smooth'
        });
    });
});

// Intersection Observer Engine for Advanced Scroll Effects
const sectionViews = document.querySelectorAll('section');
const scrollObserverOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.12
};

const appearanceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, scrollObserverOptions);

sectionViews.forEach(element => {
    appearanceObserver.observe(element);
});

// Active Link Highlight Feature based on Viewport Position
window.addEventListener('scroll', () => {
    let currentActiveSection = "";
    sectionViews.forEach(section => {
        const positionTop = section.offsetTop;
        // Check if viewport is past the section top (with a slight offset for the header)
        if (pageYOffset >= positionTop - 120) {
            currentActiveSection = section.getAttribute('id');
        }
    });

    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.classList.remove('active');
        if (anchor.getAttribute('href').substring(1) === currentActiveSection) {
            anchor.classList.add('active');
        }
    });
});