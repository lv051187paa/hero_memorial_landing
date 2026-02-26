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
    const tabSelect = document.getElementById('tab-select');
    
    // Function to switch tabs
    function switchTab(targetTab) {
        // Remove active class from all triggers and contents
        tabTriggers.forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Add active class to corresponding trigger and content
        const targetTrigger = document.querySelector(`.tab-trigger[data-tab="${targetTab}"]`);
        if (targetTrigger) {
            targetTrigger.classList.add('active');
        }
        
        const targetContent = document.getElementById(targetTab);
        if (targetContent) {
            targetContent.classList.add('active');
        }
        
        // Update dropdown if exists
        if (tabSelect) {
            tabSelect.value = targetTab;
        }
    }
    
    // Desktop tab click handlers
    tabTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            switchTab(targetTab);
        });
    });
    
    // Mobile dropdown handler
    if (tabSelect) {
        tabSelect.addEventListener('change', function() {
            switchTab(this.value);
        });
    }
});

// Photo Gallery - Dynamic Loading with Video Support
let galleryItems = [];

// List of media filenames in img/gallery folder
// Supports images (jpg, jpeg, png, gif, webp) and videos (mp4, webm, ogg)
const galleryMediaFiles = [
    'kolesnik_oleksandr.jpeg',
    '1.jpeg',
    '2.jpeg',
    '3.jpeg',
    '4.jpeg',
    '5.jpeg',
    '6.jpeg',
    '7.jpg',
    // 'Djin.mp4'
];

// Helper function to detect if file is a video
function isVideoFile(filename) {
    const videoExtensions = ['.mp4', '.webm', '.ogg', '.mov'];
    return videoExtensions.some(ext => filename.toLowerCase().endsWith(ext));
}

// Load gallery media (images and videos) dynamically
function loadGalleryImages() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    
    // Clear existing content
    galleryGrid.innerHTML = '';
    galleryItems = [];
    
    // Load media from the gallery folder
    galleryMediaFiles.forEach((filename, index) => {
        const mediaPath = `img/gallery/${filename}`;
        const isVideo = isVideoFile(filename);
        const mediaAlt = isVideo ? `Відео ${index + 1}` : `Фото ${index + 1}`;
        
        // Create gallery item link for GLightbox
        const link = document.createElement('a');
        link.href = mediaPath;
        link.className = 'glightbox gallery-item';
        link.setAttribute('data-gallery', 'hero-gallery');
        
        if (isVideo) {
            // Video item
            link.setAttribute('data-type', 'video');
            
            // Create video element for thumbnail
            const video = document.createElement('video');
            video.className = 'gallery-video-preview';
            video.muted = true;
            video.preload = 'metadata';
            
            const source = document.createElement('source');
            source.src = mediaPath;
            source.type = 'video/mp4';
            video.appendChild(source);
            
            // Create play button overlay
            const playOverlay = document.createElement('div');
            playOverlay.className = 'video-play-overlay';
            playOverlay.innerHTML = `
                <svg width="64" height="64" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2">
                    <circle cx="12" cy="12" r="10" fill="rgba(0,0,0,0.5)" stroke="white"></circle>
                    <polygon points="10 8 16 12 10 16" fill="white"></polygon>
                </svg>
            `;
            
            link.appendChild(video);
            link.appendChild(playOverlay);
        } else {
            // Image item
            const img = document.createElement('img');
            img.src = mediaPath;
            img.alt = mediaAlt;
            img.loading = 'lazy';
            link.appendChild(img);
        }
        
        galleryGrid.appendChild(link);
    });
    
    // Initialize GLightbox
    initGLightbox();
    
    // Initialize slider after media is loaded
    initGallerySlider();
}

// Initialize GLightbox
let lightboxInstance = null;

function initGLightbox() {
    // Destroy previous instance if exists
    if (lightboxInstance) {
        lightboxInstance.destroy();
    }
    
    // Initialize GLightbox with configuration
    lightboxInstance = GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        loop: true,
        autoplayVideos: false,
        plyr: {
            config: {
                ratio: '16:9',
                muted: false,
                hideControls: true,
                youtube: {
                    noCookie: true,
                    rel: 0,
                    showinfo: 0,
                    iv_load_policy: 3
                },
                vimeo: {
                    byline: false,
                    portrait: false,
                    title: false,
                    speed: true,
                    transparent: false
                }
            }
        }
    });
}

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
    
    // Load video metadata for thumbnails
    setTimeout(() => {
        const videos = document.querySelectorAll('.gallery-video-preview');
        videos.forEach(video => {
            video.currentTime = 1; // Seek to 1 second for thumbnail
        });
    }, 100);
});

// Reset slider on window resize
window.addEventListener('resize', updateSlider);
