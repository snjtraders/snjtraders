// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Form Submission via EmailJS
const form = document.getElementById('contact-form');
const submitBtn = form.querySelector('.submit-btn');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    emailjs.sendForm('service_4513agw', 'template_qf8euhp', form)
        .then(() => {
            alert('Thank you for contacting SNJ Traders! We will get back to you within 24 hours.');
            form.reset();
        })
        .catch((error) => {
            alert('Failed to send message. Please try again or call us directly.');
            console.error('EmailJS error:', error);
        })
        .finally(() => {
            submitBtn.textContent = 'Send Message';
            submitBtn.disabled = false;
        });
});

// Scroll Animation for Info Items
const infoItems = document.querySelectorAll('.info-item');
const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.1 });

infoItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = 'all 0.6s ease-out';
    observer.observe(item);
});

// Form Animation
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.style.opacity = '0';
    contactForm.style.transform = 'translateY(30px)';
    contactForm.style.transition = 'all 0.8s ease-out';
    
    const formObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            contactForm.style.opacity = '1';
            contactForm.style.transform = 'translateY(0)';
        }
    }, { threshold: 0.1 });
    
    formObserver.observe(contactForm);
}
