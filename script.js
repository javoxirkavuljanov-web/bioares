  // Enhanced hover effects and interactions
  document.addEventListener('DOMContentLoaded', function() {
    // Add interactive effects to friend elements
    const friends = document.querySelectorAll('.friend');
    
    friends.forEach(friend => {
        friend.addEventListener('mouseenter', function() {
            // Add glow effect
            this.style.boxShadow = '0 0 30px rgba(0, 191, 255, 0.4)';
            
            // Slight scale effect
            this.style.transform = 'translateX(15px) scale(1.02)';
        });
        
        friend.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
            this.style.transform = '';
        });
        
        // Add click effect
        friend.addEventListener('click', function() {
            const username = this.dataset.username;
            // Create temporary highlight effect
            this.style.background = 'rgba(0, 191, 255, 0.2)';
            setTimeout(() => {
                this.style.background = '';
            }, 200);
        });
    });

    // Add subtle parallax effect to sections
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('.section');
        const scrolled = window.pageYOffset;
        
        sections.forEach((section, index) => {
            const rate = scrolled * -0.1 * (index + 1);
            section.style.transform = `translateY(${rate}px)`;
        });
    });

    // Add typing effect to title
    const title = document.querySelector('.title');
    const originalText = 'Bio Ares';
    let index = 0;
    
    function typeWriter() {
        if (index < originalText.length) {
            title.innerHTML = originalText.substring(0, index + 1) + '<span class="cursor"></span>';
            index++;
            setTimeout(typeWriter, 150);
        } else {
            title.innerHTML = originalText + '<span class="cursor"></span>';
        }
    }
    
    // Start typing effect after a short delay
    setTimeout(() => {
        title.innerHTML = '<span class="cursor"></span>';
        index = 0;
        typeWriter();
    }, 500);

    // Add random glitch effect occasionally
    setInterval(() => {
        if (Math.random() < 0.05) { // 5% chance every interval
            document.body.style.filter = 'hue-rotate(45deg) brightness(1.1)';
            setTimeout(() => {
                document.body.style.filter = '';
            }, 100);
        }
    }, 2000);
});

// Add mouse trail effect
const coords = { x: 0, y: 0 };
const circles = document.querySelectorAll('.circle');

document.addEventListener('mousemove', function(e) {
    coords.x = e.clientX;
    coords.y = e.clientY;
});

// Create subtle mouse follower
let mouseTrail = null;
document.addEventListener('mousemove', function(e) {
    if (mouseTrail) {
        mouseTrail.remove();
    }
    
    mouseTrail = document.createElement('div');
    mouseTrail.style.position = 'fixed';
    mouseTrail.style.left = e.clientX + 'px';
    mouseTrail.style.top = e.clientY + 'px';
    mouseTrail.style.width = '4px';
    mouseTrail.style.height = '4px';
    mouseTrail.style.background = 'rgba(0, 255, 65, 0.6)';
    mouseTrail.style.borderRadius = '50%';
    mouseTrail.style.pointerEvents = 'none';
    mouseTrail.style.zIndex = '9999';
    mouseTrail.style.transition = 'opacity 0.5s ease';
    
    document.body.appendChild(mouseTrail);
    
    setTimeout(() => {
        if (mouseTrail) {
            mouseTrail.style.opacity = '0';
            setTimeout(() => {
                if (mouseTrail) mouseTrail.remove();
            }, 500);
        }
    }, 100);
});