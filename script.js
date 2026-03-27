// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 500);
});

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li a');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Toggle Hamburger Icon (Bars to X)
    const icon = hamburger.querySelector('i');
    if(navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close Mobile Nav when clicking a link
links.forEach(link => {
    link.addEventListener('click', () => {
        if(navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// Navbar background change on scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.background = 'rgba(17, 17, 17, 0.95)';
        header.style.padding = '0.5rem 0';
    } else {
        header.style.background = 'rgba(17, 17, 17, 0.8)';
        header.style.padding = '0 0';
    }
});

// Testimonial Slider
const slides = document.querySelectorAll('.testimonial-slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentSlideIndex = 0;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    
    if (index >= slides.length) {
        currentSlideIndex = 0;
    } else if (index < 0) {
        currentSlideIndex = slides.length - 1;
    } else {
        currentSlideIndex = index;
    }
    
    slides[currentSlideIndex].classList.add('active');
}

nextBtn.addEventListener('click', () => {
    showSlide(currentSlideIndex + 1);
});

prevBtn.addEventListener('click', () => {
    showSlide(currentSlideIndex - 1);
});

// Auto slide every 5 seconds
setInterval(() => {
    showSlide(currentSlideIndex + 1);
}, 5000);

// Simple Form submission intercept
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = 'Sending...';
    btn.style.opacity = '0.7';
    
    // Simulate form submission
    setTimeout(() => {
        btn.innerText = 'Message Sent Successfully!';
        btn.style.backgroundColor = '#4CAF50';
        btn.style.borderColor = '#4CAF50';
        btn.style.color = 'white';
        btn.style.opacity = '1';
        contactForm.reset();
        
        // Revert button back
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = '';
            btn.style.borderColor = '';
            btn.style.color = '';
        }, 3000);
    }, 1500);
});