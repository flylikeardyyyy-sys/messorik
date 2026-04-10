// Execute after DOM loads
document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------------------------------
    // Mobile Menu Toggle
    // -------------------------------------------------------------
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-item');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // update lucide icon
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.setAttribute('data-lucide', 'x');
            } else {
                icon.setAttribute('data-lucide', 'menu');
            }
            lucide.createIcons(); // Re-render icon
        });

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }

    // -------------------------------------------------------------
    // Cursor Proximity & Interactable Border Beams
    // -------------------------------------------------------------
    const interactables = document.querySelectorAll('.interactable');
    const cursorGlow = document.getElementById('cursorGlow');
    
    // Handle global mouse move for generic cursor glow
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        
        // Update general glow
        if(cursorGlow) {
            cursorGlow.style.left = `${x}px`;
            cursorGlow.style.top = `${y}px`;
            cursorGlow.style.opacity = '1';
        }

        // Specific calculations for cards with border beam
        interactables.forEach((el) => {
            const rect = el.getBoundingClientRect();
            // Calculate mouse position relative to the element
            const relX = x - rect.left;
            const relY = y - rect.top;
            
            // Set css variables for the hover sweep effect
            el.style.setProperty('--x', `${relX}px`);
            el.style.setProperty('--y', `${relY}px`);
        });
    });

    document.addEventListener('mouseleave', () => {
        if(cursorGlow) cursorGlow.style.opacity = '0';
    });


    // -------------------------------------------------------------
    // Parallax Shapes
    // -------------------------------------------------------------
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        const shape1 = document.querySelector('.shape-1');
        const shape2 = document.querySelector('.shape-2');
        
        if (shape1) shape1.style.transform = `translateY(${scrolled * 0.1}px) scale(1.1)`;
        if (shape2) shape2.style.transform = `translateY(${scrolled * 0.05}px) scale(1.2)`;
    });

    // -------------------------------------------------------------
    // Subtle Canvas Particle Drift
    // -------------------------------------------------------------
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let numParticles = 50;
        
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            // Adjust particles count based on screen width roughly
            numParticles = Math.floor(window.innerWidth / 30);
            initParticles();
        };

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5; // very small
                this.speedX = Math.random() * 0.3 - 0.15; // slow drift
                this.speedY = Math.random() * 0.3 - 0.15;
                this.opacity = Math.random() * 0.5 + 0.1;
                this.color = `rgba(255, 255, 255, ${this.opacity})`;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Wrap around logic
                if (this.x > canvas.width) this.x = 0;
                else if (this.x < 0) this.x = canvas.width;
                
                if (this.y > canvas.height) this.y = 0;
                else if (this.y < 0) this.y = canvas.height;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        const initParticles = () => {
            particles = [];
            for(let i = 0; i < numParticles; i++) {
                particles.push(new Particle());
            }
        }

        const animateParticles = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animateParticles);
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        animateParticles();
    }
});
