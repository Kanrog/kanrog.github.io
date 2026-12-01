// Contact Form Handler
document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formMessage = document.getElementById('formMessage');
    const submitBtn = document.querySelector('.submit-btn');
    const form = e.target;
    
    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    
    try {
        const formData = new FormData(form);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Try FormSubmit.co first
        const response = await fetch('https://formsubmit.co/ajax/kanrogcreations@gmail.com', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message,
                _subject: 'New Contact Form Submission - Kanrog Creations',
                _template: 'table',
                _captcha: 'false'
            })
        });
        
        if (response.ok) {
            const result = await response.json();
            if (result.success) {
                formMessage.className = 'form-message success';
                formMessage.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
                form.reset();
            } else {
                throw new Error('Form submission failed');
            }
        } else {
            throw new Error('Network error');
        }
    } catch (error) {
        const formData = new FormData(form);
        const subject = encodeURIComponent('Contact from Kanrog Creations Website');
        const body = encodeURIComponent(`Name: ${formData.get('name') || ''}\nEmail: ${formData.get('email') || ''}\n\nMessage:\n${formData.get('message') || ''}`);
        
        // Fallback to mailto
        formMessage.className = 'form-message error';
        formMessage.innerHTML = `
            ✗ Unable to send automatically. 
            <a href="mailto:mail@kanrog.com?subject=${subject}&body=${body}" 
               style="color: #e74c3c; text-decoration: underline;">
               Click here to email directly
            </a>
        `;
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        
        // Hide message after 8 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 8000);
    }
});

// Add smooth scroll behavior for in-page anchor links (excluding logo reset)
document.querySelectorAll('a[href^="#"]:not(#home-link)').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href && href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Add intersection observer for fade-in animations
const observerOptions = {
    threshold: 0.05,
    rootMargin: '0px 0px -30px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe contact section (tab sections handle their own display transitions)
document.querySelectorAll('.contact-section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Logo hover glow
const logo = document.querySelector('.logo');
if (logo) {
    logo.addEventListener('mouseenter', function() {
        this.style.filter = 'drop-shadow(0 0 30px rgba(155, 89, 182, 0.8))';
    });
    
    logo.addEventListener('mouseleave', function() {
        this.style.filter = 'drop-shadow(0 0 20px rgba(155, 89, 182, 0.5))';
    });
}