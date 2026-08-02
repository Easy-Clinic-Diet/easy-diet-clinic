/* =====================================================
   MAIN JAVASCRIPT (main.js)
===================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Navigation Toggle
    const navToggle = document.querySelector('.edc-nav-toggle');
    const navList = document.querySelector('.edc-nav-list');
    const navLinks = document.querySelectorAll('.edc-nav-link');

    if (navToggle && navList) {
        // Toggle menu on hamburger click
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navList.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navList.classList.remove('active');
            });
        });
    }

    // 2. Dynamic Copyright Year
    const footerYear = document.querySelector('.edc-footer-bottom p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = `&copy; ${currentYear} Easy Diet Clinic. All Rights Reserved.`;
    }

});