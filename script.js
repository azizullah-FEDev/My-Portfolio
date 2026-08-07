// ============================================
// AZIZ ULLAH - PORTFOLIO JAVASCRIPT
// Every line is explained so you understand it!
// ============================================


// ===== 1. TYPING ANIMATION =====
// This makes the text type itself letter by letter

// Array = a list of items
const words = ["Front-End Developer", "Web Designer", "Problem Solver", "Quick Learner"];

let wordIndex = 0;    // which word we are on (starts at 0 = first word)
let letterIndex = 0;  // which letter we are on
let isDeleting = false; // are we typing or deleting?

// This function runs again and again to create typing effect
function typeEffect() {
  // Get the HTML element where we show the text
  const typingEl = document.getElementById("typing");

  // Get the current word from the list
  const currentWord = words[wordIndex];

  // If deleting: remove one letter. If typing: add one letter
  if (isDeleting) {
    typingEl.textContent = currentWord.substring(0, letterIndex - 1);
    letterIndex--;
  } else {
    typingEl.textContent = currentWord.substring(0, letterIndex + 1);
    letterIndex++;
  }

  // If word is fully typed, start deleting after 1.5 seconds
  if (!isDeleting && letterIndex === currentWord.length) {
    setTimeout(() => { isDeleting = true; }, 1500);
  }

  // If word is fully deleted, move to next word
  if (isDeleting && letterIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length; // goes back to 0 after last word
  }

  // Speed: deleting is faster (60ms) than typing (120ms)
  const speed = isDeleting ? 60 : 120;

  // setTimeout = run this function again after [speed] milliseconds
  setTimeout(typeEffect, speed);
}

// Start the typing animation when page loads
typeEffect();


// ===== 2. NAVBAR SHRINK ON SCROLL =====
// When user scrolls down, navbar becomes smaller

// window.addEventListener = "listen for this event on the window"
window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");

  // window.scrollY = how many pixels the user has scrolled
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");    // add "scrolled" class = smaller navbar
  } else {
    navbar.classList.remove("scrolled"); // remove it = normal size
  }
});


// ===== 3. SCROLL REVEAL ANIMATION =====
// Elements fade in and slide up when user scrolls to them

// IntersectionObserver watches elements and tells us when they appear on screen
const observer = new IntersectionObserver(function (entries) {

  // entries = all the elements we are watching
  entries.forEach(function (entry) {

    // entry.isIntersecting = true when element is visible on screen
    if (entry.isIntersecting) {
      entry.target.classList.add("visible"); // adds "visible" class = element appears

      // Also animate skill bars if they are inside this element
      const fills = entry.target.querySelectorAll(".skill-fill");
      fills.forEach(function (fill) {
        // data-width is the % we set in HTML (e.g. data-width="80")
        const width = fill.getAttribute("data-width");
        fill.style.width = width + "%"; // animate bar to that width
      });
    }
  });
}, {
  threshold: 0.1 // trigger when 10% of element is visible
});

// Find all elements with class "reveal" and watch them
const revealElements = document.querySelectorAll(".reveal");
revealElements.forEach(function (el) {
  observer.observe(el); // start watching each element
});


// ===== 4. MOBILE HAMBURGER MENU =====
// Shows/hides nav links on mobile when hamburger is clicked

function toggleMenu() {
  const navLinks = document.querySelector(".nav-links");
  // toggle = add class if not there, remove if already there
  navLinks.classList.toggle("mobile-open");
}

// Close menu when a nav link is clicked
const navItems = document.querySelectorAll(".nav-links a");
navItems.forEach(function (item) {
  item.addEventListener("click", function () {
    document.querySelector(".nav-links").classList.remove("mobile-open");
  });
});


// ===== 5. ACTIVE NAV LINK HIGHLIGHT =====
// Highlights the nav link of the section currently on screen

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
  let currentSection = "";

  // Check which section is currently in view
  sections.forEach(function (section) {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  // Add "active" style to the matching nav link
  navLinks.forEach(function (link) {
    link.style.color = ""; // reset all
    if (link.getAttribute("href") === "#" + currentSection) {
      link.style.color = "#ff6b00"; // orange for active link
    }
  });
});
