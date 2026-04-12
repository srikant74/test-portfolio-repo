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
const formspreeEndpoint = "https://formspree.io/f/meevjjrl"; // Replace with your actual Formspree form ID

if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {
            showMessage("Please fill in all fields.", "error");
            return;
        }

        if (!isValidEmail(email)) {
            showMessage("Please enter a valid email address.", "error");
            return;
        }

        const submitButton = contactForm.querySelector(".btn-submit");
        const originalText = submitButton.textContent;
        submitButton.textContent = "Sending...";
        submitButton.disabled = true;

        try {
            const formData = new FormData(contactForm);
            formData.set("message", `This man wants to connect with you.\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`);
            formData.set("subject", subject);

            const response = await fetch(formspreeEndpoint, {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Formspree submission failed");
            }

            showMessage("Message sent! Thank you — I will get back to you soon.", "success");
            contactForm.reset();
        } catch (error) {
            showMessage("Unable to send message. Please try again later.", "error");
        } finally {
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










