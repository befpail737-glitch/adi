/*
 * ADI代理网站主JavaScript文件
 * 现代化交互功能，包括悬停效果、导航、动画等
 */

document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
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

// 移动端菜单切换
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav ul');

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            mainNav.classList.toggle('show');
            mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);

            // 更新图标
            const icon = mobileMenuToggle.querySelector('i');
            if (mainNav.classList.contains('show')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                mobileMenuToggle.setAttribute('aria-label', '关闭菜单');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                mobileMenuToggle.setAttribute('aria-label', '打开菜单');
            }
        });

        // 初始化按钮状态
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileMenuToggle.setAttribute('aria-label', '打开菜单');
    }
}

// 平滑滚动到锚点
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

// 固定导航栏效果（现代化版本）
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

// 卡片悬停效果（现代化版本）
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

// 表单处理功能
function initFormHandling() {
    const contactForms = document.querySelectorAll('form');

    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
            if (submitBtn) {
                const originalText = submitBtn.textContent;
                submitBtn.disabled = true;
                submitBtn.textContent = '提交中...';
                submitBtn.classList.add('btn-loading');

                // 模拟表单提交
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                    submitBtn.classList.remove('btn-loading');

                    // 显示成功消息
                    showMessage('表单提交成功！我们会尽快与您联系。', 'success');
                }, 2000);
            }
        });
    });
}

// 图片懒加载功能 - 性能优化版本
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;

                    // 预加载图片以避免闪烁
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
            // 增加上下文以提前加载
            rootMargin: '50px 0px'
        });

        images.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // 降级处理：直接加载图片
        images.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
}

// 返回顶部按钮
function initBackToTop() {
    // 创建返回顶部按钮
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopButton.className = 'back-to-top';
    backToTopButton.setAttribute('aria-label', '返回顶部');

    // 添加样式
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

    // 监听滚动显示/隐藏按钮
    window.addEventListener('scroll', Util.throttle(() => {
        if (window.scrollY > 400) {
            backToTopButton.style.display = 'flex';
        } else {
            backToTopButton.style.display = 'none';
        }
    }, 100));
}

// 滚动动画效果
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
            }, index * 100); // 依次延迟显示
        });
    }
}

// 主题切换功能（可选）
function initThemeToggle() {
    // 未来可扩展主题切换功能
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
        });
    }
}

// 消息提示功能
function showMessage(message, type = 'info') {
    // 创建消息元素
    const messageEl = document.createElement('div');
    messageEl.className = `message message-${type}`;
    messageEl.textContent = message;
    messageEl.setAttribute('role', 'alert');
    messageEl.setAttribute('aria-live', 'polite');

    // 添加样式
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

    // 显示消息
    setTimeout(() => {
        messageEl.classList.add('show');
    }, 10);

    // 自动隐藏
    setTimeout(() => {
        messageEl.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(messageEl);
        }, 300);
    }, 3000);
}

// 键盘导航增强
function initKeyboardNavigation() {
    // 为所有可点击元素添加键盘事件
    document.addEventListener('keydown', function(e) {
        // 检查是否按下Enter或Space键
        if (e.key === 'Enter' || e.key === ' ') {
            const target = e.target;

            // 如果目标是链接或按钮，阻止默认行为并模拟点击
            if (target.tagName && (target.tagName === 'A' || target.tagName === 'BUTTON')) {
                e.preventDefault();
                if (typeof target.click === 'function') {
                    target.click();
                } else {
                    // 降级处理：触发click事件
                    const event = document.createEvent('MouseEvents');
                    event.initEvent('click', true, true);
                    target.dispatchEvent(event);
                }
            }
        }
    });

    // 为导航菜单添加键盘支持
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

// 工具函数
const Util = {
    // 防抖函数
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

    // 节流函数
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

// 搜索功能（如果需要）
function initSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    let searchTimeout;
    searchInput.addEventListener('input', Util.debounce(function() {
        const searchTerm = this.value.trim();
        if (searchTerm.length >= 2) {
            // 这里可以实现搜索功能
            console.log('搜索:', searchTerm);
        }
    }, 300));
}

// 检测WebP支持
function checkWebPSupport() {
    // 确保浏览器支持Image构造函数
    if (typeof Image === 'undefined') {
        document.body.classList.add('webp-not-support');
        return;
    }

    // 检查是否用户偏好减少动画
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

// 字体加载优化
function initFontLoading() {
    // 添加字体加载类以避免FOIT
    const fontObserver = document.createElement('link');
    fontObserver.rel = 'preload';
    fontObserver.as = 'font';
    fontObserver.type = 'font/woff2';
    fontObserver.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
    fontObserver.crossOrigin = 'anonymous';
    document.head.appendChild(fontObserver);

    // 添加字体加载完成的处理
    document.body.classList.add('fonts-loading');

    // 简单的字体加载检测
    const checkFonts = setInterval(() => {
        if (window.document && document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                document.body.classList.remove('fonts-loading');
                document.body.classList.add('fonts-loaded');
                clearInterval(checkFonts);
            }).catch(() => {
                // 如果字体加载失败，也移除加载类
                document.body.classList.remove('fonts-loading');
                document.body.classList.add('fonts-loaded');
                clearInterval(checkFonts);
            });
        } else {
            // 如果浏览器不支持Font Loading API，则等待一段时间后移除加载类
            setTimeout(() => {
                document.body.classList.remove('fonts-loading');
                document.body.classList.add('fonts-loaded');
            }, 2000); // 2秒后假定字体加载完成
            clearInterval(checkFonts);
        }
    }, 100);
}

// 页面加载和切换过渡效果
function initPageTransitions() {
    // 页面加载过渡
    window.addEventListener('beforeunload', function() {
        document.body.classList.add('page-loading');
    });

    // 监听链接点击，实现平滑过渡
    document.querySelectorAll('a[href^="/"], a[href^="index.html"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // 添加过渡类
            document.body.classList.add('page-loading');

            // 延迟跳转以显示过渡效果
            setTimeout(() => {
                window.location.href = this.href;
            }, 300);
        });
    });

    // 页面显示效果
    window.addEventListener('pageshow', function() {
        document.body.classList.remove('page-loading');
    });
}

// FAQ模块交互功能
function initFAQAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question h3');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.closest('.faq-item');
            const isOpen = faqItem.classList.contains('open');

            // 如果当前是展开状态，则收起
            if (isOpen) {
                faqItem.classList.remove('open');
            } else {
                // 否则展开当前项，同时收起其他项
                const allFaqItems = document.querySelectorAll('.faq-item');
                allFaqItems.forEach(item => item.classList.remove('open'));
                faqItem.classList.add('open');
            }
        });
    });
}

// 页面加载完成后的额外初始化
window.addEventListener('load', function() {
    initSearch();

    // 添加页面加载完成的事件
    document.body.classList.add('loaded');

    // 检测WebP支持
    checkWebPSupport();

    // 初始化字体加载优化
    initFontLoading();

    // 初始化页面过渡
    initPageTransitions();
});