// Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Interactive FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach(item => {
    const btn = item.querySelector(".faq-question");
    btn.addEventListener("click", () => {
        item.classList.toggle("active");
        const symbol = btn.querySelector("span");
        symbol.textContent = item.classList.contains("active") ? "−" : "+";
    });
});

// CTA Form Submission Feedback
const applyForm = document.getElementById("apply-form");
const applyMsg = document.getElementById("apply-msg");

applyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("applicant-email").value;
    applyMsg.textContent = `Thank you! Cohort details have been sent to ${email}.`;
    applyMsg.style.color = "#22c55e";
    applyForm.reset();
});