/*
 * ADI Distributor Main JavaScript File
 * Modern interactive features, including hover effects, navigation, animations, etc.
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initMobileMenu();
    initSmoothScrolling();
    initStickyHeader();
    initCardHoverEffects();
    initFormHandling();
    initLazyLoading();
    initBackToTop();
    initScrollAnimations();
    initThemeToggle();
    initKeyboardNavigation();
    initFAQAccordion();
});

// Mobile menu toggle
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav ul');

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            mainNav.classList.toggle('show');
            mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);

            // Update icon
            const icon = mobileMenuToggle.querySelector('i');
            if (mainNav.classList.contains('show')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                mobileMenuToggle.setAttribute('aria-label', 'Close menu');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                mobileMenuToggle.setAttribute('aria-label', 'Open menu');
            }
        });

        // Initialize button state
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileMenuToggle.setAttribute('aria-label', 'Open menu');
    }
}

// Smooth scroll to anchor points
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = document.querySelector('.header').offsetHeight;
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Sticky header effect (modern version)
function initStickyHeader() {
    const header = document.querySelector('.header');
    let isScrolling = false;

    window.addEventListener('scroll', Util.throttle(() => {
        if (!isScrolling) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                isScrolling = false;
            });
            isScrolling = true;
        }
    }, 100));
}

// Card hover effects (modern version)
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.advantage-card, .product-category, .solution-card, .news-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('lift-on-hover');
        });

        card.addEventListener('mouseleave', function() {
            this.classList.remove('lift-on-hover');
        });
    });
}

// Form handling function
function initFormHandling() {
    const contactForms = document.querySelectorAll('form');

    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
            if (submitBtn) {
                const originalText = submitBtn.textContent;
                submitBtn.disabled = true;
                submitBtn.textContent = 'Submitting...';
                submitBtn.classList.add('btn-loading');

                // Simulate form submission
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                    submitBtn.classList.remove('btn-loading');

                    // Show success message
                    showMessage('Form submitted successfully! We will contact you soon.', 'success');
                }, 2000);
            }
        });
    });
}

// Image lazy loading function - Performance optimization version
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;

                    // Preload image to avoid flickering
                    const newImg = new Image();
                    newImg.onload = function() {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        img.classList.remove('lazy');
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    };
                    newImg.src = img.dataset.src;
                }
            });
        }, {
            // Add context to preload earlier
            rootMargin: '50px 0px'
        });

        images.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback: directly load images
        images.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
}

// Back to top button
function initBackToTop() {
    // Create back to top button
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopButton.className = 'back-to-top';
    backToTopButton.setAttribute('aria-label', 'Back to top');

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .back-to-top {
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            width: 3rem;
            height: 3rem;
            background-color: var(--primary-color);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            font-size: 1.2rem;
            box-shadow: var(--shadow-lg);
            transition: all var(--transition-normal);
        }

        .back-to-top:hover {
            background-color: var(--primary-dark);
            transform: translateY(-3px);
            box-shadow: var(--shadow-xl);
        }

        .back-to-top:active {
            transform: translateY(-1px);
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(backToTopButton);

    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Listen to scroll to show/hide button
    window.addEventListener('scroll', Util.throttle(() => {
        if (window.scrollY > 400) {
            backToTopButton.style.display = 'flex';
        } else {
            backToTopButton.style.display = 'none';
        }
    }, 100));
}

// Scroll animation effects
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-on-scroll, .advantage-card, .product-category, .solution-card, .news-card');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });

        fadeElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            setTimeout(() => {
                observer.observe(el);
            }, index * 100); // Sequentially delay display
        });
    }
}

// Theme toggle function (optional)
function initThemeToggle() {
    // Future expansion: theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
        });
    }
}

// Message notification function
function showMessage(message, type = 'info') {
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `message message-${type}`;
    messageEl.textContent = message;
    messageEl.setAttribute('role', 'alert');
    messageEl.setAttribute('aria-live', 'polite');

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .message {
            position: fixed;
            top: 2rem;
            right: 2rem;
            padding: 1rem 1.5rem;
            border-radius: var(--radius-md);
            color: white;
            font-weight: var(--font-weight-medium);
            box-shadow: var(--shadow-lg);
            z-index: 2000;
            transform: translateX(200%);
            transition: transform var(--transition-normal);
        }

        .message.success {
            background-color: #10b981;
        }

        .message.error {
            background-color: #ef4444;
        }

        .message.info {
            background-color: var(--primary-color);
        }

        .message.show {
            transform: translateX(0);
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(messageEl);

    // Show message
    setTimeout(() => {
        messageEl.classList.add('show');
    }, 10);

    // Auto hide
    setTimeout(() => {
        messageEl.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(messageEl);
        }, 300);
    }, 3000);
}

// Keyboard navigation enhancement
function initKeyboardNavigation() {
    // Add keyboard events to all clickable elements
    document.addEventListener('keydown', function(e) {
        // Check if Enter or Space key is pressed
        if (e.key === 'Enter' || e.key === ' ') {
            const target = e.target;

            // If target is a link or button, prevent default and simulate click
            if (target.tagName && (target.tagName === 'A' || target.tagName === 'BUTTON')) {
                e.preventDefault();
                if (typeof target.click === 'function') {
                    target.click();
                } else {
                    // Fallback: trigger click event
                    const event = document.createEvent('MouseEvents');
                    event.initEvent('click', true, true);
                    target.dispatchEvent(event);
                }
            }
        }
    });

    // Add keyboard support for navigation menu
    const navLinks = document.querySelectorAll('.main-nav a');
    if (navLinks.length > 0) {
        for (let i = 0; i < navLinks.length; i++) {
            const link = navLinks[i];
            link.setAttribute('tabindex', '0');

            link.addEventListener('keydown', function(e) {
                let nextIndex, prevIndex;

                switch(e.key) {
                    case 'ArrowRight':
                        e.preventDefault();
                        nextIndex = (i + 1) % navLinks.length;
                        if (navLinks[nextIndex] && typeof navLinks[nextIndex].focus === 'function') {
                            navLinks[nextIndex].focus();
                        }
                        break;

                    case 'ArrowLeft':
                        e.preventDefault();
                        prevIndex = (i - 1 + navLinks.length) % navLinks.length;
                        if (navLinks[prevIndex] && typeof navLinks[prevIndex].focus === 'function') {
                            navLinks[prevIndex].focus();
                        }
                        break;

                    case 'Home':
                        e.preventDefault();
                        if (navLinks[0] && typeof navLinks[0].focus === 'function') {
                            navLinks[0].focus();
                        }
                        break;

                    case 'End':
                        e.preventDefault();
                        if (navLinks[navLinks.length - 1] && typeof navLinks[navLinks.length - 1].focus === 'function') {
                            navLinks[navLinks.length - 1].focus();
                        }
                        break;
                }
            });
        }
    }
}

// Utility functions
const Util = {
    // Debounce function
    debounce: function(func, wait, immediate) {
        let timeout;
        return function() {
            const context = this, args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    },

    // Throttle function
    throttle: function(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
};

// Search function (if needed)
function initSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    let searchTimeout;
    searchInput.addEventListener('input', Util.debounce(function() {
        const searchTerm = this.value.trim();
        if (searchTerm.length >= 2) {
            // Here you can implement search functionality
            console.log('Search:', searchTerm);
        }
    }, 300));
}

// Detect WebP support
function checkWebPSupport() {
    // Ensure browser supports Image constructor
    if (typeof Image === 'undefined') {
        document.body.classList.add('webp-not-support');
        return;
    }

    // Check if user prefers reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.body.classList.add('reduce-motion');
    }

    const webP = new Image();
    webP.onload = webP.onerror = function () {
        const hasSupport = (webP.height === 2);
        if (hasSupport) {
            document.body.classList.add('webp-support');
        } else {
            document.body.classList.add('webp-not-support');
        }
    };
    webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
}

// Font loading optimization
function initFontLoading() {
    // Add font loading class to avoid FOIT
    const fontObserver = document.createElement('link');
    fontObserver.rel = 'preload';
    fontObserver.as = 'font';
    fontObserver.type = 'font/woff2';
    fontObserver.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
    fontObserver.crossOrigin = 'anonymous';
    document.head.appendChild(fontObserver);

    // Add font loading completion handling
    document.body.classList.add('fonts-loading');

    // Simple font loading detection
    const checkFonts = setInterval(() => {
        if (window.document && document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                document.body.classList.remove('fonts-loading');
                document.body.classList.add('fonts-loaded');
                clearInterval(checkFonts);
            }).catch(() => {
                // If font loading fails, also remove loading class
                document.body.classList.remove('fonts-loading');
                document.body.classList.add('fonts-loaded');
                clearInterval(checkFonts);
            });
        } else {
            // If browser doesn't support Font Loading API, wait a while then remove loading class
            setTimeout(() => {
                document.body.classList.remove('fonts-loading');
                document.body.classList.add('fonts-loaded');
            }, 2000); // Assume font loading completed after 2 seconds
            clearInterval(checkFonts);
        }
    }, 100);
}

// Page loading and transition effects
function initPageTransitions() {
    // Page loading transition
    window.addEventListener('beforeunload', function() {
        document.body.classList.add('page-loading');
    });

    // Listen to link clicks to implement smooth transitions
    document.querySelectorAll('a[href^="/"], a[href^="index.html"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Add transition class
            document.body.classList.add('page-loading');

            // Delay navigation to show transition effect
            setTimeout(() => {
                window.location.href = this.href;
            }, 300);
        });
    });

    // Page display effect
    window.addEventListener('pageshow', function() {
        document.body.classList.remove('page-loading');
    });
}

// FAQ module interaction function
function initFAQAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question h3');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.closest('.faq-item');
            const isOpen = faqItem.classList.contains('open');

            // If currently expanded, collapse
            if (isOpen) {
                faqItem.classList.remove('open');
            } else {
                // Otherwise expand current item and collapse others
                const allFaqItems = document.querySelectorAll('.faq-item');
                allFaqItems.forEach(item => item.classList.remove('open'));
                faqItem.classList.add('open');
            }
        });
    });
}

// Additional initialization after page load
window.addEventListener('load', function() {
    initSearch();

    // Add page load completion event
    document.body.classList.add('loaded');

    // Detect WebP support
    checkWebPSupport();

    // Initialize font loading optimization
    initFontLoading();

    // Initialize page transitions
    initPageTransitions();

    // Initialize image optimization features
    initImageOptimization();
});

// 图片优化功能
function initImageOptimization() {
    // 检查并设置WebP支持
    checkWebPSupport();

    // 初始化懒加载
    initLazyLoading();

    // 预加载关键图片
    preloadCriticalImages();
}

// 检测WebP支持
function checkWebPSupport() {
    const webP = new Image();
    webP.onload = webP.onerror = function () {
        const hasSupport = (webP.height === 2);
        if (hasSupport) {
            document.documentElement.classList.add('webp-support');
        } else {
            document.documentElement.classList.add('webp-not-support');
        }
    };
    webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
}

// 图片懒加载功能
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;

                    // 保存原始src
                    const originalSrc = img.src;

                    // 设置加载状态
                    img.classList.add('loading');

                    // 预加载图片
                    const newImg = new Image();
                    newImg.onload = function() {
                        // 替换为实际图片
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        img.classList.remove('loading');
                        img.classList.add('loaded');

                        // 触发自定义事件
                        img.dispatchEvent(new CustomEvent('imageLoaded', {
                            detail: { success: true, originalSrc: originalSrc }
                        }));

                        // 停止观察此元素
                        imageObserver.unobserve(img);
                    };

                    newImg.onerror = function() {
                        // 如果加载失败，使用占位图片
                        img.src = '/images/placeholders/image-error.svg';
                        img.classList.remove('loading');
                        img.classList.add('error');

                        // 触发自定义事件
                        img.dispatchEvent(new CustomEvent('imageLoaded', {
                            detail: { success: false, originalSrc: originalSrc }
                        }));

                        // 停止观察此元素
                        imageObserver.unobserve(img);
                    };

                    newImg.src = img.dataset.src;
                }
            });
        }, {
            rootMargin: '100px 0px 100px 0px' // 提前100px开始加载
        });

        images.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // 降级处理：直接加载所有图片
        images.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
}

// 预加载关键图片
function preloadCriticalImages() {
    const criticalImages = [
        '/images/placeholders/adi-logo.svg',
        '/images/placeholders/product-placeholder.svg',
        '/images/placeholders/tech-diagram.svg'
    ];

    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// 响应式图片助手
function getResponsiveImageSrc(basename, options = {}) {
    const defaults = {
        format: 'auto',
        width: null,
        quality: null
    };

    const opts = { ...defaults, ...options };
    const devicePixelRatio = window.devicePixelRatio || 1;

    // 构建响应式图片URL
    let url = `/images/products/${basename}`;

    if (opts.width) {
        url += `-${opts.width}w`;
    }

    if (devicePixelRatio > 1.5) {
        url += `@${Math.round(devicePixelRatio)}x`;
    }

    // 根据浏览器支持决定格式
    if (opts.format === 'auto') {
        url += '.jpg'; // 默认格式
    } else {
        url += `.${opts.format}`;
    }

    return url;
}