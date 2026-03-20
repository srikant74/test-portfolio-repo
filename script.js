// ========================================
// THEME TOGGLE
// ========================================

const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    // Save preference to localStorage
    localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
});

// Load saved theme preference
window.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.add("light");
    }
});

// ========================================
// HAMBURGER MENU TOGGLE
// ========================================

function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    navLinks.classList.toggle("show");
}

// Close menu when a link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("show");
    });
});

// ========================================
// COUNTER ANIMATION
// ========================================

const counters = document.querySelectorAll(".counter");
const animatedCounters = new Set();

function animateCounter(counter) {
    if (animatedCounters.has(counter)) return;
    
    animatedCounters.add(counter);
    const target = +counter.dataset.target;
    let count = 0;
    const step = target / 100;
    const interval = setInterval(() => {
        count += step;
        if (count >= target) {
            if (target === 1000000) {
                counter.textContent = "1M+";
            } else {
                counter.textContent = target.toLocaleString();
            }
            clearInterval(interval);
        } else {
            counter.textContent = Math.floor(count).toLocaleString();
        }
    }, 20);
}

function checkCountersInView() {
    counters.forEach(counter => {
        if (animatedCounters.has(counter)) return;
        
        const rect = counter.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            animateCounter(counter);
        }
    });
}

// Check on page load
window.addEventListener("DOMContentLoaded", checkCountersInView);

// Check on scroll
window.addEventListener("scroll", checkCountersInView);

// ========================================
// CONTACT FORM HANDLING
// ========================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // Validation
        if (!name || !email || !subject || !message) {
            showMessage("Please fill in all fields.", "error");
            return;
        }

        if (!isValidEmail(email)) {
            showMessage("Please enter a valid email address.", "error");
            return;
        }

        // Simulate form submission (in production, send to backend API)
        const submitButton = contactForm.querySelector(".btn-submit");
        const originalText = submitButton.textContent;
        submitButton.textContent = "Sending...";
        submitButton.disabled = true;

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Compose mailto body and Gmail compose URL
            const recipient = "srikantaswain74@gmail.com";
            const mailSubject = encodeURIComponent(subject || "Portfolio Contact Request");
            const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

            // Open Gmail compose in new tab (preferred)
            const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${mailSubject}&body=${mailBody}`;
            window.open(gmailUrl, '_blank');

            // Fallback to default email client if Gmail is not available
            setTimeout(() => {
                window.location.href = `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;
            }, 500);

            // Success response
            showMessage("✓ Opening Gmail compose window (fallback to mailto if blocked).", "success");
            contactForm.reset();

            // Re-enable button after success
            setTimeout(() => {
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2000);
        } catch (error) {
            showMessage("An error occurred. Please try again.", "error");
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    });
}

function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = "block";

    if (type === "success") {
        setTimeout(() => {
            formMessage.style.display = "none";
        }, 4000);
    }
}

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ========================================
// SMOOTH SCROLL BEHAVIOR
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});










