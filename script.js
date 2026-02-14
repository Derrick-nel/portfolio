// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.onclick = () => navLinks.classList.toggle('show');


// Smooth Scroll
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});

// Scroll To Top Button
const scrollTop = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
    scrollTop.style.display = window.scrollY > 300 ? 'block' : 'none';
});
scrollTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });


// Contact Form Validation
document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    alert('Message sent successfully!');
});

// Dark / Light Mode Toggle
const themeToggle = document.getElementById('themeToggle');
let dark = true;


themeToggle.onclick = () => {
    dark = !dark;
    document.body.style.background = dark ? '#0f172a' : '#f8fafc';
    document.body.style.color = dark ? '#e5e7eb' : '#020617';
};

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (!menuToggle || !navLinks) {
        console.error('Menu elements not found');
        return;
    }

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
});


window.addEventListener("scroll", reveal);

function reveal() {
    let section = document.querySelector(".reveal");
    let position = section.getBoundingClientRect().top;
    let screenHeight = window.innerHeight;

    if (position < screenHeight - 150) {
        section.classList.add("active");
    }
}

const upload = document.getElementById("upload");
const profilePic = document.getElementById("profilePic");
const adminBtn = document.getElementById("adminBtn");
const adminPanel = document.getElementById("adminPanel");
const adminPass = document.getElementById("adminPass");
const unlockBtn = document.getElementById("unlockBtn");
const uploadBox = document.getElementById("uploadBox");

// CHANGE PASSWORD
const PASSWORD = "derrick123";

// Load saved image
const savedImage = localStorage.getItem("profileImage");
if (savedImage) {
    profilePic.src = savedImage;
}

// Show password box
adminBtn.addEventListener("click", () => {
    adminPanel.style.display = "block";
});

// Unlock upload
unlockBtn.addEventListener("click", () => {

    if (adminPass.value === PASSWORD) {
        uploadBox.style.display = "inline-block";
        alert("Admin unlocked");
    } else {
        alert("Wrong password");
    }

});

// Upload image
upload.addEventListener("change", function () {

    const file = this.files[0];
    const reader = new FileReader();

    reader.onload = () => {
        profilePic.src = reader.result;
        localStorage.setItem("profileImage", reader.result);
    };

    if (file) {
        reader.readAsDataURL(file);
    }

});

const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    toggle.textContent =
        document.body.classList.contains("light") ? "☀️" : "🌙";
});

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", e => {
    e.preventDefault();
    status.textContent = "✅ Message sent successfully!";
    form.reset();
});
