
// Welcome message
alert("Welcome to Poornima's Portfolio!");

// Home section greeting
console.log("Hello! Welcome to my portfolio.");

// Smooth scrolling
document.querySelectorAll('nav a, .btn').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Contact message
console.log("Thank you for visiting my portfolio!");