// ============================================
// THERAPIE.CZ REPLICA - MAIN JAVASCRIPT
// ============================================

// Mobile Menu Toggle
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Rules Accordion
function toggleRule(element) {
    const ruleItem = element.parentElement;
    const isActive = ruleItem.classList.contains('active');
    
    // Close all rules
    document.querySelectorAll('.rule-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked rule if it wasn't active
    if (!isActive) {
        ruleItem.classList.add('active');
    }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('active');
    });
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.animate').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Simulate live player count (replace with real API call)
function updatePlayerCount() {
    // In real implementation, fetch from your Minecraft server API
    // fetch('https://api.mcsrvstat.us/2/mc.therapie.cz')
    //     .then(res => res.json())
    //     .then(data => {
    //         document.getElementById('playerCount').textContent = data.players.online;
    //     });
    
    // For demo, just random fluctuation
    const baseCount = 0;
    const variation = Math.floor(Math.random() * 5);
    document.getElementById('playerCount').textContent = baseCount + variation;
}

// Update every 30 seconds
setInterval(updatePlayerCount, 30000);
updatePlayerCount();

// Add scroll effect to navbar
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Console easter egg
console.log('%c Therapie.cz ', 'background: #4ade80; color: #1a1a1a; font-size: 24px; font-weight: bold; padding: 10px; border-radius: 8px;');
console.log('%c Replika vytvořena s ❤️ ', 'color: #4ade80; font-size: 14px;');
