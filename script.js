const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const header = document.querySelector('.liquid-glass-nav');
const heroSection = document.querySelector('.hero-section');
const navItems = document.querySelectorAll('.nav-links li a');

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle');
});

// Scroll Event for Header Morphing
window.addEventListener('scroll', () => {
    const triggerPoint = heroSection ? heroSection.offsetHeight - 80 : 100;

    if (window.scrollY > triggerPoint) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Navigation Links Active State
navItems.forEach(item => {
    item.addEventListener('click', function(e) {
        navItems.forEach(link => link.classList.remove('active-link'));
        this.classList.add('active-link');
        
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        }
    });
});

// ==========================================
// SCROLL REVEAL ANIMATION OBSERVER
// ==========================================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); 
        }
    });
}, {
    root: null,
    threshold: 0.15, 
    rootMargin: "0px 0px -50px 0px" 
});

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// ==========================================
// VIDEO LIGHTBOX MODAL LOGIC
// ==========================================
const videoTriggers = document.querySelectorAll('.video-trigger');
const videoModal = document.getElementById('video-modal');
const closeModal = document.getElementById('close-modal');
const youtubeIframe = document.getElementById('youtube-iframe');

// Add click event to every video trigger
videoTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
        const videoId = trigger.getAttribute('data-video-id');
        if (videoId) {
            videoModal.classList.add('active');
            youtubeIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
        }
    });
});

// Closes Modal & Stops Video
const closeVideoModal = () => {
    videoModal.classList.remove('active');
    setTimeout(() => {
        youtubeIframe.src = "";
    }, 400); 
};

if (closeModal) {
    closeModal.addEventListener('click', closeVideoModal);
}

// Close modal if user clicks outside the video
if (videoModal) {
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            closeVideoModal();
        }
    });
}

// ==========================================
// MOUSE FOLLOWER SPOTLIGHT
// ==========================================
const glow = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    // Moves the glow with a slight delay for a smooth "floating" feel
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
});

// ==========================================
// 3D TILT EFFECT FOR GLASS CARDS
// ==========================================
const cards = document.querySelectorAll('.glass-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // Mouse X inside element
        const y = e.clientY - rect.top;  // Mouse Y inside element
        
        // Calculate rotation (max 15 degrees)
        const xRotation = -((y - rect.height / 2) / 10); 
        const yRotation = (x - rect.width / 2) / 10;
        
        // Apply the transform
        card.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale(1.02)`;
        card.style.transition = 'transform 0.1s ease'; // Fast transition for responsiveness
    });

    card.addEventListener('mouseleave', () => {
        // Reset position smoothly when mouse leaves
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        card.style.transition = 'transform 0.5s ease';
    });
});


// ==========================================
// SALVATION FORM SUBMISSION (Real Email Sending)
// ==========================================
const salvationForm = document.getElementById('salvation-form');
const decisionContent = document.querySelector('.decision-content');

if (salvationForm) {
    salvationForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Stop page reload

        const submitBtn = salvationForm.querySelector('.submit-btn');
        const originalBtnText = submitBtn.innerText;
        
        // 1. Show loading state
        submitBtn.innerText = "Sending...";
        submitBtn.style.opacity = "0.7";

        // 2. Gather the data
        const formData = new FormData(salvationForm);
        const firstName = formData.get('firstName'); // Gets the name for the thank you message

        try {
            // 3. Send data to Formspree
            // REPLACE THIS URL BELOW WITH YOUR UNIQUE FORMSPREE URL
            const response = await fetch("https://formspree.io/f/xzdakqjy", {
                method: "POST",
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // 4. If successful, show the success animation
                salvationForm.style.opacity = '0';
                
                setTimeout(() => {
                    decisionContent.innerHTML = `
                        <div class="success-message">
                            <div class="success-icon">
                                <i class="fas fa-check-circle"></i>
                            </div>
                            <h2>Hallelujah, ${firstName}!</h2>
                            <p>We are rejoicing with you! Your decision today is the beginning of a brand new life.</p>
                            <p>We have received your details and sent a free gift to your email to help you start your walk with God.</p>
                            <button class="glass-btn" onclick="location.reload()">Back to Form</button>
                        </div>
                    `;
                    
                    const successMsg = decisionContent.querySelector('.success-message');
                    successMsg.style.opacity = '0';
                    successMsg.style.transition = 'opacity 0.5s ease';
                    
                    // Trigger reflow
                    void successMsg.offsetWidth; 
                    
                    successMsg.style.opacity = '1';
                }, 300);
            } else {
                // Handle errors (optional)
                alert("There was a problem submitting your form. Please try again.");
                submitBtn.innerText = originalBtnText;
                submitBtn.style.opacity = "1";
            }
        } catch (error) {
            alert("Network error. Please check your connection.");
            submitBtn.innerText = originalBtnText;
            submitBtn.style.opacity = "1";
        }
    });
}


// ==========================================
// CONNECT FORM SUBMISSION (Mock/UI handling)
// ==========================================
const contactForm = document.getElementById('contact-form');
const contactSuccess = document.getElementById('contact-success');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop page reload

        const submitBtn = contactForm.querySelector('.submit-btn');
        submitBtn.innerText = "Sending...";
        submitBtn.style.opacity = "0.7";

        // Simulate network request delay
        setTimeout(() => {
            // Fade out form
            contactForm.style.opacity = '0';
            
            setTimeout(() => {
                contactForm.style.display = 'none';
                
                // Show success message
                contactSuccess.style.display = 'block';
                // Trigger reflow for fade in
                void contactSuccess.offsetWidth;
                
                contactSuccess.style.opacity = '1';
                contactSuccess.style.animation = 'fadeUp 0.5s ease forwards';
            }, 300); // match CSS transition time
            
        }, 1000); // 1 second fake delay
    });
}

// ==========================================
// 1. MAGNETIC GLASS BUTTONS
// ==========================================
const magneticBtns = document.querySelectorAll('.glass-btn');

magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        // Calculate distance of mouse from the center of the button
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        // Move the button slightly towards the mouse
        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        btn.style.transition = 'transform 0.1s ease-out';
    });

    btn.addEventListener('mouseleave', () => {
        // Snap back to original position
        btn.style.transform = `translate(0px, 0px)`;
        btn.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
});

// ==========================================
// 2. ANIMATED NUMBER COUNTER
// ==========================================
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // When the counter scrolls into view
        if (entry.isIntersecting) {
            const target = +entry.target.getAttribute('data-target');
            let count = 0;
            const increment = target / 60; // Adjust speed (lower is slower)
            
            const updateCount = () => {
                count += increment;
                if (count < target) {
                    entry.target.innerText = Math.ceil(count);
                    requestAnimationFrame(updateCount);
                } else {
                    entry.target.innerText = target; // Ensure it ends on exact number
                }
            };
            
            updateCount();
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, { threshold: 0.5 }); // Trigger when 50% visible

counters.forEach(counter => counterObserver.observe(counter));


// ==========================================
// 4. APP-LIKE PAGE TRANSITIONS
// ==========================================
// A. Slide away overlay when page loads
window.addEventListener('load', () => {
    const transitionEl = document.querySelector('.page-transition');
    if (transitionEl) {
        // We set a tiny timeout to ensure the browser paints it first
        setTimeout(() => {
            transitionEl.classList.add('fade-out');
        }, 50);
    }
});

// B. Slide up overlay when a link is clicked
const navLinksAnchors = document.querySelectorAll('a[href]');
navLinksAnchors.forEach(link => {
    link.addEventListener('click', (e) => {
        const target = link.getAttribute('href');
        
        // Ignore links that just scroll down the same page (#) or open in new tabs
        if (target.startsWith('#') || target.startsWith('http') || link.target === '_blank') {
            return;
        }
        
        e.preventDefault(); // Stop instant jump
        const transitionEl = document.querySelector('.page-transition');
        
        if (transitionEl) {
            transitionEl.classList.remove('fade-out');
            transitionEl.classList.add('active'); // Slide up
            
            // Wait for animation to finish, then go to new page
            setTimeout(() => {
                window.location.href = target;
            }, 600); // Matches CSS transition duration
        } else {
            window.location.href = target;
        }
    });
});


// ==========================================
// 5. PARALLAX FLOATING BACKGROUND SHAPES
// ==========================================
const shapes = document.querySelectorAll('.shape');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    shapes.forEach((shape, index) => {
        // Each shape moves at a slightly different speed based on its index
        const speed = (index + 1) * 0.15; 
        shape.style.transform = `translateY(${scrollY * speed}px)`;
    });
});