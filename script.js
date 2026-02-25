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

// Photo Gallery - Dynamic Loading
let galleryImages = [];

// List of image filenames in img/gallery folder
// This array should be updated when adding/removing images
const galleryImageFiles = [
    'kolesnik_oleksandr.jpg',
    '2.jpg',
    '3.jpg',
    '4.jpg',
    '5.jpg',
    '6.jpg',
    '7.jpg',
    '8.jpg'
];

// Load gallery images dynamically
function loadGalleryImages() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    
    // Clear existing content
    galleryGrid.innerHTML = '';
    galleryImages = [];
    
    // Load images from the gallery folder
    galleryImageFiles.forEach((filename, index) => {
        const imagePath = `img/gallery/${filename}`;
        const imageAlt = `Фото ${index + 1}`;
        
        // Add to galleryImages array
        galleryImages.push({
            url: imagePath,
            alt: imageAlt
        });
        
        // Create gallery item
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.onclick = () => openLightbox(index);
        
        const img = document.createElement('img');
        img.src = imagePath;
        img.alt = imageAlt;
        img.loading = 'lazy';
        
        galleryItem.appendChild(img);
        galleryGrid.appendChild(galleryItem);
    });
    
    // Initialize slider after images are loaded
    initGallerySlider();
}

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
    
    // Clear existing dots
    dotsContainer.innerHTML = '';
    
    // Reset current slide
    currentSlide = 0;
    
    // Create dots
    galleryItems.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'gallery-dot';
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    // Remove old touch listeners if they exist
    galleryGrid.removeEventListener('touchstart', handleTouchStart);
    galleryGrid.removeEventListener('touchend', handleTouchEnd);
    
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

// Initialize gallery and slider on page load
document.addEventListener('DOMContentLoaded', function() {
    loadGalleryImages();
});

// Reset slider on window resize
window.addEventListener('resize', updateSlider);
