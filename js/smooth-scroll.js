// Smooth Scrolling with Improved Auto-scroll
class AutoScrollManager {
showRunningText(section) {
    const texts = {
        'hero': 'Selamat Datang di Undangan Kami',
        'couple': 'Mempelai Yang Berbahagia',
        'timeline': 'Jadwal Acara Pernikahan',
        'gallery': 'Galeri Kenangan Indah',
        'rsvp': 'Konfirmasi Kehadiran Anda',
        'footer': 'Terima Kasih Atas Doa & Restu'
    };
    
    const sectionId = section.id;
    const text = texts[sectionId] || `Bagian ${sectionId.toUpperCase()}`;
    
    const runningText = document.createElement('div');
    runningText.className = 'running-text';
    runningText.textContent = text;
    
    document.getElementById('running-text-container').innerHTML = '';
    document.getElementById('running-text-container').appendChild(runningText);
    
    // Remove after animation
    setTimeout(() => {
        if (runningText.parentNode) {
            runningText.parentNode.removeChild(runningText);
        }
    }, 3000);
}

// Update scrollToSection method:
scrollToSection(index) {
    if (index < 0 || index >= this.sections.length || this.isScrolling) return;
    
    this.isScrolling = true;
    this.currentIndex = index;
    const section = this.sections[index];
    
    // Show running text animation
    this.showRunningText(section);
    
    // ... kode sebelumnya tetap ...
}

// Tambahkan pause/play control
initScrollControls() {
    const pauseBtn = document.getElementById('pause-scroll');
    const indicator = document.getElementById('auto-scroll-indicator');
    
    if (pauseBtn && indicator) {
        pauseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            
            if (this.isAutoScrolling) {
                this.pauseAutoScroll(60000); // Pause for 1 minute
                pauseBtn.className = 'fas fa-play';
                indicator.innerHTML = '<i class="fas fa-pause"></i> Auto-scroll dijeda (klik untuk lanjut)';
            } else {
                this.isAutoScrolling = true;
                this.startAutoScroll();
                pauseBtn.className = 'fas fa-pause';
                indicator.innerHTML = '<i class="fas fa-chevron-down"></i> Auto-scroll aktif (8 detik/section) <i class="fas fa-pause" style="margin-left: 10px; cursor: pointer;" id="pause-scroll"></i>';
            }
        });
        
        // Click indicator to resume
        indicator.addEventListener('click', () => {
            if (!this.isAutoScrolling) {
                this.isAutoScrolling = true;
                this.startAutoScroll();
                pauseBtn.className = 'fas fa-pause';
                indicator.innerHTML = '<i class="fas fa-chevron-down"></i> Auto-scroll aktif (8 detik/section) <i class="fas fa-pause" style="margin-left: 10px; cursor: pointer;" id="pause-scroll"></i>';
            }
        });
    }
}

// Panggil di init():
init() {
    // ... kode sebelumnya ...
    
    // Initialize scroll controls
    this.initScrollControls();
}
    constructor() {
        this.sections = [];
        this.currentIndex = 0;
        this.isAutoScrolling = true;
        this.scrollInterval = null;
        this.scrollDuration = 8000; // 8 detik per section - optimal untuk baca
        this.userInteracted = false;
        this.isScrolling = false;
        
        this.init();
    }
    
    init() {
        // Get all sections
        this.sections = Array.from(document.querySelectorAll('.section'));
        
        // Initialize navigation dots
        this.initNavDots();
        
        // Start auto-scroll after page loads
        setTimeout(() => {
            this.startAutoScroll();
        }, 3000); // Start 3 seconds after page load
        
        // Handle user interaction
        this.handleUserInteraction();
        
        // Handle scroll events
        this.handleScroll();
        
        // Initialize section animations
        this.initSectionAnimations();
    }
    
    initNavDots() {
        const navContainer = document.getElementById('nav-dots');
        if (!navContainer) return;
        
        // Clear existing dots
        navContainer.innerHTML = '';
        
        // Create dots for each section
        this.sections.forEach((section, index) => {
            const dot = document.createElement('div');
            dot.className = `nav-dot ${index === 0 ? 'active' : ''}`;
            dot.dataset.section = section.id;
            dot.dataset.index = index;
            
            dot.addEventListener('click', (e) => {
                e.preventDefault();
                this.userInteracted = true;
                this.scrollToSection(index);
                this.pauseAutoScroll(20000); // Pause for 20 seconds after user interaction
            });
            
            navContainer.appendChild(dot);
        });
    }
    
    startAutoScroll() {
        if (this.scrollInterval) clearInterval(this.scrollInterval);
        
        this.scrollInterval = setInterval(() => {
            if (this.isAutoScrolling && !this.userInteracted && !this.isScrolling) {
                this.currentIndex = (this.currentIndex + 1) % this.sections.length;
                this.scrollToSection(this.currentIndex);
            }
        }, this.scrollDuration);
    }
    
    pauseAutoScroll(duration = 20000) {
        this.isAutoScrolling = false;
        
        if (this.scrollInterval) clearInterval(this.scrollInterval);
        
        // Resume after duration
        setTimeout(() => {
            this.isAutoScrolling = true;
            this.startAutoScroll();
        }, duration);
    }
    
    scrollToSection(index) {
        if (index < 0 || index >= this.sections.length || this.isScrolling) return;
        
        this.isScrolling = true;
        this.currentIndex = index;
        const section = this.sections[index];
        
        // Get section position with offset for better view
        const sectionTop = section.offsetTop;
        const windowHeight = window.innerHeight;
        const sectionHeight = section.offsetHeight;
        
        // Calculate scroll position - center the section
        let scrollTo = sectionTop;
        
        // If section is taller than viewport, show top part
        if (sectionHeight > windowHeight) {
            scrollTo = sectionTop - 100; // Add small offset for better visibility
        } else {
            // Center the section in viewport
            scrollTo = sectionTop - ((windowHeight - sectionHeight) / 2);
        }
        
        // Ensure scroll position is valid
        scrollTo = Math.max(0, scrollTo);
        
        // Smooth scroll to section
        window.scrollTo({
            top: scrollTo,
            behavior: 'smooth'
        });
        
        // Update active dot
        this.updateActiveDot(index);
        
        // Show section title animation
        this.showSectionTitleAnimation(section);
        
        // Trigger AOS refresh for the section
        setTimeout(() => {
            this.animateSectionElements(section);
            AOS.refresh();
        }, 500);
        
        // Reset scrolling flag after animation completes
        setTimeout(() => {
            this.isScrolling = false;
        }, 1000);
    }
    
    updateActiveDot(index) {
        const dots = document.querySelectorAll('.nav-dot');
        dots.forEach((dot, i) => {
            if (i === index) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    showSectionTitleAnimation(section) {
        // Find section title
        const title = section.querySelector('.section-title');
        if (!title) return;
        
        // Create floating title animation
        const floatingTitle = document.createElement('div');
        floatingTitle.className = 'floating-section-title';
        floatingTitle.textContent = title.textContent;
        floatingTitle.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-family: 'Dancing Script', cursive;
            font-size: 3.5rem;
            color: var(--rose-gold);
            opacity: 0;
            z-index: 9999;
            pointer-events: none;
            text-shadow: 0 5px 15px rgba(0,0,0,0.3);
            white-space: nowrap;
        `;
        
        document.body.appendChild(floatingTitle);
        
        // Animate in
        setTimeout(() => {
            floatingTitle.style.opacity = '1';
            floatingTitle.style.transform = 'translate(-50%, -50%) scale(1.1)';
            floatingTitle.style.transition = 'all 0.8s ease-out';
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            floatingTitle.style.opacity = '0';
            floatingTitle.style.transform = 'translate(-50%, -50%) scale(0.9)';
            
            setTimeout(() => {
                if (floatingTitle.parentNode) {
                    floatingTitle.parentNode.removeChild(floatingTitle);
                }
            }, 800);
        }, 1500);
    }
    
    animateSectionElements(section) {
        // Animate all elements with data-aos attribute
        const animatedElements = section.querySelectorAll('[data-aos]');
        animatedElements.forEach((el, index) => {
            // Reset animation
            el.classList.remove('aos-animate');
            
            // Re-trigger animation
            setTimeout(() => {
                el.classList.add('aos-animate');
            }, index * 200); // Stagger animations
        });
        
        // Special animation for couple cards
        const coupleCards = section.querySelectorAll('.couple-card');
        if (coupleCards.length > 0) {
            coupleCards.forEach((card, index) => {
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = `fadeInUp 0.8s ease ${index * 0.2}s forwards`;
                }, 300);
            });
        }
        
        // Special animation for gallery items
        const galleryItems = section.querySelectorAll('.gallery-item');
        if (galleryItems.length > 0) {
            galleryItems.forEach((item, index) => {
                item.style.animation = 'none';
                setTimeout(() => {
                    item.style.animation = `flip-up 0.8s ease ${index * 0.1}s forwards`;
                }, 300);
            });
        }
    }
    
    initSectionAnimations() {
        // Add CSS for floating title
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatInOut {
                0% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.8);
                }
                20% {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1.1);
                }
                80% {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1.1);
                }
                100% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.9);
                }
            }
            
            .floating-section-title {
                animation: floatInOut 2s ease-in-out forwards;
            }
            
            /* Fix section height for mobile */
            @media (max-width: 768px) {
                .section {
                    min-height: 100vh !important;
                    padding: 80px 20px !important;
                }
                
                .section-content {
                    padding: 40px 25px !important;
                }
            }
            
            /* Prevent section cutting */
            .section {
                scroll-margin-top: 50px;
            }
        `;
        document.head.appendChild(style);
    }
    
    handleUserInteraction() {
        // Pause auto-scroll on user interaction
        const events = ['mousedown', 'mousemove', 'keydown', 'touchstart', 'wheel', 'click'];
        
        events.forEach(event => {
            document.addEventListener(event, () => {
                this.userInteracted = true;
                this.pauseAutoScroll(20000);
            }, { once: true });
        });
        
        // Resume auto-scroll after 20 seconds of inactivity
        let inactivityTimer;
        
        function resetInactivityTimer() {
            clearTimeout(inactivityTimer);
            inactivityTimer = setTimeout(() => {
                this.userInteracted = false;
            }, 20000);
        }
        
        events.forEach(event => {
            document.addEventListener(event, () => {
                resetInactivityTimer.call(this);
            });
        });
        
        resetInactivityTimer.call(this);
    }
    
    handleScroll() {
        let ticking = false;
        let lastScrollPosition = window.scrollY;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const currentScrollPosition = window.scrollY;
                    const scrollDirection = currentScrollPosition > lastScrollPosition ? 'down' : 'up';
                    lastScrollPosition = currentScrollPosition;
                    
                    // Find current section based on scroll position
                    const scrollPosition = window.scrollY + (window.innerHeight / 3);
                    
                    for (let i = 0; i < this.sections.length; i++) {
                        const section = this.sections[i];
                        const sectionTop = section.offsetTop - 100; // Offset for better detection
                        const sectionBottom = sectionTop + section.offsetHeight;
                        
                        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                            if (this.currentIndex !== i) {
                                this.currentIndex = i;
                                this.updateActiveDot(i);
                            }
                            break;
                        }
                    }
                    
                    ticking = false;
                });
                
                ticking = true;
            }
        });
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    new AutoScrollManager();
});

// Export for custom usage
window.AutoScrollManager = AutoScrollManager;