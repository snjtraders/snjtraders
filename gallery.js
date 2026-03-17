// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Gallery Pagination with Zoom Animation
let currentPage = 1;
const totalPages = 3;
let isAnimating = false;

const galleryPages = document.querySelectorAll('.gallery-page');
const pageNumbers = document.querySelectorAll('.page-number');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Show specific page with zoom animation
function showPage(pageNum) {
    if (isAnimating || pageNum === currentPage) return;
    
    isAnimating = true;
    const currentPageElement = document.querySelector(`[data-page="${currentPage}"]`);
    const targetPageElement = document.querySelector(`[data-page="${pageNum}"]`);
    
    // Zoom out current page
    if (currentPageElement) {
        currentPageElement.classList.add('zoom-out');
        
        setTimeout(() => {
            currentPageElement.classList.remove('active', 'zoom-out');
            currentPageElement.style.display = 'none';
        }, 300);
    }
    
    // Zoom in new page
    setTimeout(() => {
        if (targetPageElement) {
            targetPageElement.style.display = 'block';
            targetPageElement.classList.add('zoom-in');
            
            setTimeout(() => {
                targetPageElement.classList.remove('zoom-in');
                targetPageElement.classList.add('active');
                isAnimating = false;
            }, 50);
        }
    }, 300);
    
    // Update page numbers with animation
    pageNumbers.forEach(num => {
        num.classList.remove('active');
        if (parseInt(num.dataset.page) === pageNum) {
            setTimeout(() => {
                num.classList.add('active');
            }, 400);
        }
    });
    
    // Update button states
    setTimeout(() => {
        prevBtn.disabled = pageNum === 1;
        nextBtn.disabled = pageNum === totalPages;
    }, 300);
    
    currentPage = pageNum;
    
    // Re-initialize card animations for new page
    setTimeout(() => {
        initializeCardAnimations();
    }, 600);
}

// Page number click handlers with animation delay
pageNumbers.forEach(pageNum => {
    pageNum.addEventListener('click', () => {
        if (!isAnimating) {
            const page = parseInt(pageNum.dataset.page);
            showPage(page);
        }
    });
});

// Previous button with animation check
prevBtn.addEventListener('click', () => {
    if (!isAnimating && currentPage > 1) {
        showPage(currentPage - 1);
    }
});

// Next button with animation check
nextBtn.addEventListener('click', () => {
    if (!isAnimating && currentPage < totalPages) {
        showPage(currentPage + 1);
    }
});

// Gallery card animations with staggered effect
function initializeCardAnimations() {
    const currentPageElement = document.querySelector(`[data-page="${currentPage}"]`);
    if (!currentPageElement) return;
    
    const cards = currentPageElement.querySelectorAll('.gallery-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.9)';
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
        }, index * 100 + 200);
    });
}

// Initialize first page
showPage(1);

// Add hover effects for gallery cards
document.addEventListener('mouseover', (e) => {
    if (e.target.closest('.gallery-card')) {
        const card = e.target.closest('.gallery-card');
        card.style.transform = 'translateY(-15px) scale(1.03)';
    }
});

document.addEventListener('mouseout', (e) => {
    if (e.target.closest('.gallery-card')) {
        const card = e.target.closest('.gallery-card');
        card.style.transform = 'translateY(0) scale(1)';
    }
});

// Keyboard navigation with animation check
document.addEventListener('keydown', (e) => {
    if (isAnimating) return;
    
    if (e.key === 'ArrowLeft' && currentPage > 1) {
        showPage(currentPage - 1);
    } else if (e.key === 'ArrowRight' && currentPage < totalPages) {
        showPage(currentPage + 1);
    }
});

// Touch/swipe support for mobile
let startX = 0;
let endX = 0;

document.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
});

document.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
});

function handleSwipe() {
    if (isAnimating) return;
    
    const swipeThreshold = 50;
    const diff = startX - endX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0 && currentPage < totalPages) {
            // Swipe left - next page
            showPage(currentPage + 1);
        } else if (diff < 0 && currentPage > 1) {
            // Swipe right - previous page
            showPage(currentPage - 1);
        }
    }
}

// Add loading animation for images
document.querySelectorAll('.gallery-card img').forEach(img => {
    img.addEventListener('load', () => {
        img.style.opacity = '1';
    });
    
    img.addEventListener('error', () => {
        img.style.opacity = '0.5';
        img.alt = 'Image not available';
    });
});