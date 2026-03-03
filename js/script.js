/**
 * 班文杰个人作品集 - 粉色可爱版交互
 * 功能：导航、汉堡菜单、平滑滚动、弹窗、视频/图片、滚动渐显（交错）、卡片悬停微交互、按钮反馈
 */

(function () {
  'use strict';

  // ========== 1. 导航栏：滚动时背景 ==========
  var header = document.getElementById('header');
  if (header) {
    function updateHeader() {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  // ========== 2. 汉堡菜单（移动端） ==========
  var menuToggle = document.getElementById('menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  var menuIcon = document.getElementById('menu-icon');
  var closeIcon = document.getElementById('close-icon');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = !mobileNav.classList.contains('hidden');
      mobileNav.classList.toggle('hidden', isOpen);
      if (menuIcon) menuIcon.classList.toggle('hidden', !isOpen);
      if (closeIcon) closeIcon.classList.toggle('hidden', isOpen);
    });
  }

  // ========== 个人经历下拉菜单（桌面端，支持首页与子页） ==========
  document.querySelectorAll('.nav-dropdown').forEach(function (navDropdown) {
    var btn = navDropdown.querySelector('#nav-exp-dropdown, .nav-exp-dropdown-btn');
    var menu = navDropdown.querySelector('.nav-dropdown-menu');
    if (!btn || !menu) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      navDropdown.classList.toggle('open');
      btn.setAttribute('aria-expanded', navDropdown.classList.contains('open'));
    });
    menu.addEventListener('click', function (e) { e.stopPropagation(); });
  });
  document.addEventListener('click', function () {
    document.querySelectorAll('.nav-dropdown.open').forEach(function (el) {
      el.classList.remove('open');
      var btn = el.querySelector('#nav-exp-dropdown, .nav-exp-dropdown-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  });

  var mobileLinks = document.querySelectorAll('.mobile-nav-link');
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      mobileNav.classList.add('hidden');
      if (menuIcon) menuIcon.classList.remove('hidden');
      if (closeIcon) closeIcon.classList.add('hidden');
    });
  });

  // ========== 3. 锚点平滑滚动 ==========
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ========== 4. 竞赛作品卡片 → 打开详情弹窗（带弹出动画） ==========
  var workCards = document.querySelectorAll('.work-card[data-modal]');
  workCards.forEach(function (card) {
    card.addEventListener('click', function (e) {
      var modalId = this.getAttribute('data-modal');
      var modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.remove('hidden');
        document.body.classList.add('modal-open');
        var content = modal.querySelector('.modal-content');
        if (content) {
          content.classList.remove('modal-pop');
          content.offsetHeight;
          content.classList.add('modal-pop');
        }
      }
    });
  });

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('.modal-backdrop').forEach(function (el) {
    el.addEventListener('click', function () {
      var modalId = this.getAttribute('data-close');
      closeModal(document.getElementById(modalId));
    });
  });

  document.querySelectorAll('.modal .modal-close').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var modal = this.closest('.modal');
      if (modal) closeModal(modal);
    });
  });

  // ========== 5. 实习作品：视频弹窗 ==========
  var videoThumbs = document.querySelectorAll('.video-thumb[data-video-src]');
  var videoModal = document.getElementById('video-modal');
  var modalVideo = document.getElementById('modal-video');
  var videoModalClose = document.querySelector('.video-modal-close');

  if (videoModal && modalVideo) {
    videoThumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var src = this.getAttribute('data-video-src');
        if (src) {
          modalVideo.src = src;
          modalVideo.play();
          videoModal.classList.remove('hidden');
          document.body.classList.add('modal-open');
          var vContent = videoModal.querySelector('.modal-content');
          if (vContent) {
            vContent.classList.remove('modal-pop');
            vContent.offsetHeight;
            vContent.classList.add('modal-pop');
          }
        }
      });
    });

    function closeVideoModal() {
      modalVideo.pause();
      modalVideo.removeAttribute('src');
      videoModal.classList.add('hidden');
      document.body.classList.remove('modal-open');
    }
    if (videoModalClose) videoModalClose.addEventListener('click', closeVideoModal);
    document.querySelector('#video-modal .modal-backdrop')?.addEventListener('click', closeVideoModal);
  }

  // ========== 6. 其他作品：摄影图片放大 ==========
  var photoThumbs = document.querySelectorAll('.photo-thumb');
  var imageModal = document.getElementById('image-modal');
  var imageModalImg = document.getElementById('image-modal-img');
  var imageModalClose = document.querySelector('.image-modal-close');

  if (imageModal && imageModalImg) {
    photoThumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var img = thumb.querySelector('img');
        if (img && img.src) {
          imageModalImg.src = img.src;
          imageModalImg.alt = img.alt || '作品大图';
          imageModal.classList.remove('hidden');
          document.body.classList.add('modal-open');
          var iContent = imageModal.querySelector('.modal-content');
          if (iContent) {
            iContent.classList.remove('modal-pop');
            iContent.offsetHeight;
            iContent.classList.add('modal-pop');
          }
        }
      });
    });

    function closeImageModal() {
      imageModal.classList.add('hidden');
      document.body.classList.remove('modal-open');
    }
    if (imageModalClose) imageModalClose.addEventListener('click', closeImageModal);
    document.querySelector('#image-modal .modal-backdrop')?.addEventListener('click', closeImageModal);
  }

  // ========== 华为项目等图片点击放大（.img-enlarge） ==========
  document.querySelectorAll('.img-enlarge').forEach(function (img) {
    img.addEventListener('click', function (e) {
      e.stopPropagation();
      var imageModal = document.getElementById('image-modal');
      var imageModalImg = document.getElementById('image-modal-img');
      if (imageModal && imageModalImg && this.src) {
        imageModalImg.src = this.src;
        imageModalImg.alt = this.alt || '作品大图';
        imageModal.classList.remove('hidden');
        document.body.classList.add('modal-open');
        var content = imageModal.querySelector('.modal-content');
        if (content) {
          content.classList.remove('modal-pop');
          content.offsetHeight;
          content.classList.add('modal-pop');
        }
      }
    });
  });

  // ========== 推文长图展开/收起 ==========
  var photoLongToggle = document.getElementById('photo-long-toggle');
  var photoLongWrap = document.querySelector('.photo-long-wrap');
  if (photoLongToggle && photoLongWrap) {
    photoLongToggle.addEventListener('click', function () {
      var expanded = photoLongWrap.classList.toggle('expanded');
      this.setAttribute('aria-expanded', expanded);
      this.textContent = expanded ? '收起完整长图 ▲' : '展开查看完整长图 ▼';
    });
  }

  // ========== 7. 滚动渐显（交错延迟） ==========
  var sectionTitles = document.querySelectorAll('.section-title');
  var sectionLines = document.querySelectorAll('.section-line');
  var experienceCards = document.querySelectorAll('.experience-card');
  var workCardsAll = document.querySelectorAll('.work-card');
  var videoThumbsAll = document.querySelectorAll('.video-thumb');
  var otherCards = document.querySelectorAll('#others .card-hover');
  var footerEl = document.querySelector('footer');

  function addRevealWithDelay(elements, baseDelay) {
    elements.forEach(function (el, i) {
      el.classList.add('reveal');
      if (baseDelay !== undefined) el.style.transitionDelay = (baseDelay + i * 0.08) + 's';
    });
  }
  addRevealWithDelay(sectionTitles);
  addRevealWithDelay(sectionLines);
  addRevealWithDelay(experienceCards, 0.1);
  addRevealWithDelay(workCardsAll, 0.1);
  addRevealWithDelay(document.querySelectorAll('.video-thumb'), 0.1);
  addRevealWithDelay(otherCards, 0.1);
  if (footerEl) {
    footerEl.classList.add('reveal');
    footerEl.style.transitionDelay = '0.2s';
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });

  // ========== 8. 向下滚动箭头：点击时轻微弹跳反馈 ==========
  var scrollHint = document.querySelector('.scroll-hint');
  if (scrollHint) {
    scrollHint.addEventListener('click', function () {
      this.style.transform = 'scale(0.92)';
      setTimeout(function () {
        scrollHint.style.transform = '';
      }, 150);
    });
  }

  // ========== 9. 回到顶部按钮 ==========
  var backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.remove('opacity-0', 'pointer-events-none');
        backToTop.classList.add('opacity-100');
      } else {
        backToTop.classList.add('opacity-0', 'pointer-events-none');
        backToTop.classList.remove('opacity-100');
      }
    }, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ========== 10. 页脚点赞小心心：点击显示感谢 + 飘心动画 ==========
  var footerHeartBtn = document.getElementById('footer-heart-btn');
  var footerHeartMsg = document.getElementById('footer-heart-msg');
  if (footerHeartBtn && footerHeartMsg) {
    footerHeartBtn.addEventListener('click', function () {
      footerHeartBtn.classList.add('heart-liked');
      footerHeartMsg.classList.remove('opacity-0');
      footerHeartMsg.classList.add('opacity-100');
      spawnFloatingHearts(footerHeartBtn, 6);
      setTimeout(function () {
        footerHeartMsg.classList.add('opacity-0');
      }, 2000);
    });
  }

  // 飘心动画：在元素附近生成向上飘的爱心
  function spawnFloatingHearts(container, count) {
    var colors = ['#EC4899', '#F472B6', '#FB7185'];
    for (var i = 0; i < count; i++) {
      (function (j) {
        setTimeout(function () {
          var heart = document.createElement('span');
          heart.className = 'floating-heart';
          heart.textContent = '♥';
          heart.style.left = (50 + (Math.random() - 0.5) * 40) + '%';
          heart.style.animationDelay = (j * 0.05) + 's';
          heart.style.color = colors[j % colors.length];
          container.appendChild(heart);
          setTimeout(function () {
            if (heart.parentNode) heart.parentNode.removeChild(heart);
          }, 1500);
        }, j * 80);
      })(i);
    }
  }

  // ========== 11. 作品卡片悬停显示「点击查看详情」 ==========
  document.querySelectorAll('.work-card').forEach(function (card) {
    var hint = card.querySelector('.work-card-hint');
    if (hint) {
      card.addEventListener('mouseenter', function () {
        hint.classList.add('work-card-hint-visible');
      });
      card.addEventListener('mouseleave', function () {
        hint.classList.remove('work-card-hint-visible');
      });
    }
  });

  // ========== 12. 播放按钮点击涟漪效果（视觉反馈） ==========
  document.querySelectorAll('.play-btn-ripple').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var x = e.offsetX;
      var y = e.offsetY;
      var ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      this.appendChild(ripple);
      setTimeout(function () {
        if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
      }, 600);
    });
  });

  // ========== 13. 英雄区姓名悬停轻微晃动（可爱） ==========
  var heroName = document.querySelector('.hero-name');
  if (heroName) {
    heroName.addEventListener('mouseenter', function () {
      this.classList.add('hero-name-wiggle');
    });
    heroName.addEventListener('animationend', function () {
      this.classList.remove('hero-name-wiggle');
    });
  }
})();
