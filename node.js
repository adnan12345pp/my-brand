// Premium Modal Logic
const contactModal = document.getElementById('contactModal');
const getStartedBtn = document.getElementById('getStartedBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const contactBtn = document.getElementById('contactBtn');

function openModal() {
    if (contactModal) {
        contactModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    if (contactModal) {
        contactModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

if (contactBtn) {
    contactBtn.addEventListener('click', openModal);
}

if (getStartedBtn) {
    getStartedBtn.addEventListener('click', openModal);
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
}

if (contactModal) {
    contactModal.addEventListener('click', (e) => {
        if (e.target === contactModal) {
            closeModal();
        }
    });
}

// Mobile Menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth Scroll Effect
const buttons = document.querySelectorAll('button');

buttons.forEach((button) => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-4px)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0px)';
    });
});

// --- Scroll-Based Hero Animation ---
const canvas = document.getElementById('hero-canvas');
const context = canvas.getContext('2d');

// Check if device is mobile
const isMobile = window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

if (!isMobile) {
    canvas.width = 1920;
    canvas.height = 1080;

    const frameCount = 171;
    const currentFrame = index => (
        `images/ezgif-frame-${(index + 70).toString().padStart(3, '0')}.png`
    );

    const images = [];
    const heroFrames = {
        frame: 0
    };

    // Preload images
    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.push(img);
    }

    images[0].onload = () => {
        context.drawImage(images[0], 0, 0, canvas.width, canvas.height);
    };

    function renderFrame() {
        const frame = heroFrames.frame;
        if (images[frame] && images[frame].complete) {
            context.drawImage(images[frame], 0, 0, canvas.width, canvas.height);
        }
    }

    // GSAP Animations
    document.addEventListener("DOMContentLoaded", (event) => {
        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.scroll-hero-container',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1
            }
        });

        // 1. Scrub through the 171 image frames (total duration: 4)
        tl.to(heroFrames, {
            frame: frameCount - 1,
            snap: 'frame',
            ease: 'none',
            onUpdate: renderFrame,
            duration: 4
        }, 0);

        // 2. Feature text fade in/out timings
        // Timeline total duration is 4.

        // 0.5 to 1.2: Feature 2 fades in and out.
        tl.fromTo('.feature-2', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 }, 0.5);
        tl.to('.feature-2', { opacity: 0, scale: 0.9, duration: 0.5 }, 1.2);

        // 1.8 to 2.5: Feature 3 fades in and out.
        tl.fromTo('.feature-3', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 }, 1.8);
        tl.to('.feature-3', { opacity: 0, scale: 0.9, duration: 0.5 }, 2.5);

        // 3.1 onwards: Feature 4 fades in and stays.
        tl.fromTo('.feature-4', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 }, 3.1);
    });
} else {
    // On mobile, set smaller canvas and show static image or no animation
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight * 0.8; // Adjust as needed

    // Optionally, load a single static image or leave blank
    const staticImg = new Image();
    staticImg.src = 'public/images/hero section/ezgif-frame-100.png'; // Middle frame as static
    staticImg.onload = () => {
        context.drawImage(staticImg, 0, 0, canvas.width, canvas.height);
    };

    // Still animate the feature cards without the heavy animation
    document.addEventListener("DOMContentLoaded", (event) => {
        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.scroll-hero-container',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1
            }
        });

        // Only animate feature cards, no frame scrubbing
        tl.fromTo('.feature-2', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 }, 0.5);
        tl.to('.feature-2', { opacity: 0, scale: 0.9, duration: 0.5 }, 1.2);

        tl.fromTo('.feature-3', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 }, 1.8);
        tl.to('.feature-3', { opacity: 0, scale: 0.9, duration: 0.5 }, 2.5);

        tl.fromTo('.feature-4', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 }, 3.1);
    });
}

// Theme Toggle
const themeToggleBtn = document.getElementById('theme-toggle');
const moonIcon = document.getElementById('moon-icon');
const sunIcon = document.getElementById('sun-icon');

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');

        if (document.body.classList.contains('dark-theme')) {
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'block';
        } else {
            moonIcon.style.display = 'block';
            sunIcon.style.display = 'none';
        }
    });
}

// --- EmailJS Form Handling ---
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

if (contactForm && submitBtn) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get button text element
        const btnText = submitBtn.querySelector('.btn-text') || submitBtn;
        const originalText = btnText.innerText;

        // UI Loading state
        btnText.innerText = 'Sending...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        submitBtn.style.cursor = 'wait';

        // Collect form data
        const templateParams = {
            user_name: document.getElementById('modalName').value,
            user_email: document.getElementById('modalEmail').value,
            user_phone: document.getElementById('modalPhone').value,
            message: document.getElementById('modalMessage').value,
            to_email: 'adnoxweb@gmail.com'
        };

        // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual EmailJS Service ID and Template ID
        emailjs.send('service_c7d7pu2', 'template_9ct7sg1', templateParams)
            .then(function () {
                // Success state
                btnText.innerText = 'Sent Successfully!';
                submitBtn.style.backgroundColor = '#10B981'; // Success Green
                submitBtn.style.color = '#fff';
                submitBtn.style.border = 'none';

                // Reset the form fields
                contactForm.reset();

                // Revert button and close modal after 3 seconds
                setTimeout(() => {
                    btnText.innerText = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.style.cursor = 'pointer';
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.color = '';
                    submitBtn.style.border = '';
                    closeModal(); // Close modal upon success
                }, 3000);

            }, function (error) {
                // Error state
                console.error('FAILED...', error);
                btnText.innerText = 'Failed to Send';
                submitBtn.style.backgroundColor = '#EF4444'; // Error Red
                submitBtn.style.color = '#fff';
                submitBtn.style.border = 'none';

                // Revert button after 3 seconds
                setTimeout(() => {
                    btnText.innerText = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.style.cursor = 'pointer';
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.color = '';
                    submitBtn.style.border = '';
                }, 3000);
            });
    });
}

// Loading Screen
window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
    }
});