// Smooth scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Tab functionality
document.addEventListener('DOMContentLoaded', function() {
    const tabTriggers = document.querySelectorAll('.tab-trigger');
    
    tabTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all triggers and contents
            tabTriggers.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Add active class to clicked trigger and corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
});

// Photo Gallery Lightbox
const galleryImages = [
    {
        url: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&q=80',
        alt: 'Військова служба'
    },
    {
        url: 'https://images.unsplash.com/photo-1484291470158-b8f8d608850d?w=800&q=80',
        alt: 'З побратимами'
    },
    {
        url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=80',
        alt: 'Сімейне фото'
    },
    {
        url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80',
        alt: 'Молоді роки'
    },
    {
        url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
        alt: 'Навчання'
    },
    {
        url: 'https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=800&q=80',
        alt: 'В дорозі'
    },
    {
        url: 'https://images.unsplash.com/photo-1541271696563-3be2f555fc4e?w=800&q=80',
        alt: 'Відпочинок'
    },
    {
        url: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=800&q=80',
        alt: 'З друзями'
    }
];

function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    
    if (galleryImages[index]) {
        lightboxImage.src = galleryImages[index].url;
        lightboxImage.alt = galleryImages[index].alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// Close lightbox on background click
document.addEventListener('DOMContentLoaded', function() {
    const lightbox = document.getElementById('lightbox');
    
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
    
    // Close lightbox on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
});

// Prevent image click from closing lightbox
document.addEventListener('DOMContentLoaded', function() {
    const lightboxImage = document.getElementById('lightbox-image');
    
    if (lightboxImage) {
        lightboxImage.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
});

// Scroll to Top Button
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show/hide scroll to top button based on scroll position
document.addEventListener('DOMContentLoaded', function() {
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    
    if (scrollToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });
    }
});

// Gallery Slider Functionality
let currentSlide = 0;
let touchStartX = 0;
let touchEndX = 0;

function initGallerySlider() {
    const galleryGrid = document.querySelector('.gallery-grid');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const dotsContainer = document.getElementById('gallery-dots');
    
    if (!galleryGrid || !galleryItems.length || !dotsContainer) return;
    
    // Create dots
    galleryItems.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'gallery-dot';
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    // Touch events for swipe
    galleryGrid.addEventListener('touchstart', handleTouchStart, { passive: true });
    galleryGrid.addEventListener('touchend', handleTouchEnd, { passive: true });
    
    updateSlider();
}

function moveGallerySlide(direction) {
    const galleryItems = document.querySelectorAll('.gallery-item');
    currentSlide += direction;
    
    if (currentSlide < 0) {
        currentSlide = galleryItems.length - 1;
    } else if (currentSlide >= galleryItems.length) {
        currentSlide = 0;
    }
    
    updateSlider();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

function updateSlider() {
    const galleryGrid = document.querySelector('.gallery-grid');
    const galleryWrapper = document.querySelector('.gallery-slider-wrapper');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const dots = document.querySelectorAll('.gallery-dot');
    
    if (!galleryGrid || !galleryWrapper) return;
    
    // Only apply slider on mobile (< 640px)
    if (window.innerWidth < 640) {
        const offset = -currentSlide * 100;
        galleryGrid.style.transform = `translateX(${offset}%)`;
        
        // Set adaptive height based on current slide
        if (galleryItems[currentSlide]) {
            const currentItem = galleryItems[currentSlide];
            const currentHeight = currentItem.offsetHeight;
            galleryWrapper.style.height = `${currentHeight}px`;
        }
        
        // Update dots
        dots.forEach((dot, index) => {
            if (index === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    } else {
        galleryGrid.style.transform = 'none';
        galleryWrapper.style.height = 'auto';
    }
}

function handleTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
}

function handleTouchEnd(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next slide
            moveGallerySlide(1);
        } else {
            // Swipe right - previous slide
            moveGallerySlide(-1);
        }
    }
}

// Initialize slider on page load
document.addEventListener('DOMContentLoaded', initGallerySlider);

// Reset slider on window resize
window.addEventListener('resize', updateSlider);
