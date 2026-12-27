/* Osama Mustafa Dammag — Stage Navigation Engine */

(function () {
  'use strict';

  const ITEM_SELECTOR = [
    '.section-header',
    '.hero-content',
    '.architect-frame',
    '.about-bio-card',
    '.stat-card',
    '.achievement-item',
    '.projects-toolbar',
    '.project-card',
    '.competency-card',
    '.exp-work-col',
    '.exp-side-col',
    '.timeline-item',
    '.credential-card',
    '.edu-card',
    '.skill-domain-card',
    '.tools-filter-bar',
    '.tool-card',
    '.contact-direct-card',
    '.contact-form-card',
    '.site-footer',
    '.section-next-cue'
  ].join(', ');

  class GuidedStageEngine {
    constructor(options = {}) {
      this.sections = Array.from(document.querySelectorAll('.stage-section'));
      this.dockLinks = Array.from(document.querySelectorAll('.dock-link[data-section]'));
      this.railDots = Array.from(document.querySelectorAll('.rail-dot[data-section]'));
      this.scrollProgress = document.getElementById('scrollProgress');
      this.onSectionChange =
        typeof options.onSectionChange === 'function' ? options.onSectionChange : null;

      this.currentIndex = 0;
      this.isTransitioning = false;
      this.transitionMs = 560;
      this.transitionTimer = null;
      this.wheelAccum = 0;
      this.wheelResetTimer = null;
      this.touchStartY = 0;
      this.touchStartX = 0;
      this.lastScrollTop = new WeakMap();

      if (!this.sections.length) return;

      this.injectSectionCues();
      this.prepareAllItems();
      this.bindEvents();

      const initialId = (window.location.hash || '').replace('#', '');
      const initialIdx = this.sections.findIndex((s) => s.id === initialId);
      this.goTo(initialIdx >= 0 ? initialIdx : 0, { immediate: true, direction: 'down' });
    }

    injectSectionCues() {
      this.sections.forEach((sec, idx) => {
        const container = sec.querySelector('.container');
        if (!container) return;

        const existing = container.querySelector('.section-next-cue');
        if (existing) existing.remove();

        const isLast = idx === this.sections.length - 1;
        const cue = document.createElement('div');
        cue.className = 'section-next-cue';

        const iconSvg = isLast
          ? `<svg class="cue-glyph-up" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
               <polyline class="chev-a" points="18 15 12 9 6 15"></polyline>
               <polyline class="chev-b" points="18 20 12 14 6 20"></polyline>
             </svg>`
          : `<svg class="cue-glyph-down" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
               <polyline class="chev-a" points="6 5 12 11 18 5"></polyline>
               <polyline class="chev-b" points="6 11 12 17 18 11"></polyline>
             </svg>`;

        cue.innerHTML = `
          <span class="cue-rule" aria-hidden="true"></span>
          <button type="button" class="cue-icon-btn ${isLast ? 'is-return' : ''}" aria-label="${isLast ? 'Back to top' : 'Next section'}">
            ${iconSvg}
          </button>
          <span class="cue-rule" aria-hidden="true"></span>
        `;

        const btn = cue.querySelector('button');
        btn.addEventListener('click', () => {
          if (isLast) {
            this.goTo(0, { direction: 'up' });
          } else {
            this.next();
          }
        });

        container.appendChild(cue);
      });
    }

    prepareAllItems() {
      this.sections.forEach((sec) => this.prepareSectionItems(sec));
    }

    prepareSectionItems(section) {
      if (!section) return;
      const items = section.querySelectorAll(ITEM_SELECTOR);
      items.forEach((el) => {
        if (!el.classList.contains('stage-item')) {
          el.classList.add('stage-item');
        }
      });
    }

    refreshSection(sectionId) {
      const sec = this.sections.find((s) => s.id === sectionId);
      if (!sec) return;
      this.prepareSectionItems(sec);
      if (this.sections[this.currentIndex] === sec) {
        this.revealVisibleItems(sec, 'down', true);
        this.updateProgress();
      }
    }

    revealVisibleItems(section, direction = 'down', resetHidden = false) {
      if (!section) return;
      const items = Array.from(section.querySelectorAll('.stage-item'));
      const secRect = section.getBoundingClientRect();
      const viewTop = secRect.top - 44;
      const viewBottom = secRect.bottom + 84;

      let staggerSlot = 0;
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const isVisible = rect.bottom >= viewTop && rect.top <= viewBottom;

        if (isVisible) {
          if (!el.classList.contains('in-view')) {
            el.setAttribute('data-from', direction === 'up' ? 'top' : 'bottom');
            const delay = Math.min(staggerSlot * 78, 520);
            el.style.transitionDelay = `${delay}ms`;
            staggerSlot += 1;
            requestAnimationFrame(() => {
              el.classList.add('in-view');
            });
          }
        } else if (resetHidden) {
          el.classList.remove('in-view');
          el.style.transitionDelay = '0ms';
          el.setAttribute('data-from', rect.top < viewTop ? 'top' : 'bottom');
        }
      });

      const codeLines = section.querySelectorAll('.blueprint-code .code-line');
      if (codeLines.length) {
        codeLines.forEach((line, i) => {
          if (resetHidden) line.classList.remove('code-in');
          line.style.transitionDelay = `${140 + i * 52}ms`;
          requestAnimationFrame(() => line.classList.add('code-in'));
        });
      }
    }

    isModalOpen() {
      return Boolean(document.querySelector('.modal-backdrop.open'));
    }

    canScrollInside(section, deltaY) {
      if (!section) return false;
      const maxScroll = section.scrollHeight - section.clientHeight;
      if (maxScroll <= 6) return false;
      const top = section.scrollTop;
      if (deltaY > 0) return top < maxScroll - 4;
      if (deltaY < 0) return top > 4;
      return false;
    }

    updateProgress() {
      if (!this.scrollProgress || !this.sections.length) return;
      const total = Math.max(this.sections.length - 1, 1);
      const active = this.sections[this.currentIndex];
      const maxScroll = Math.max(active.scrollHeight - active.clientHeight, 0);
      const internalRatio = maxScroll > 6 ? active.scrollTop / maxScroll : 0;
      const base = this.currentIndex / total;
      const span = 1 / total;
      const pct = Math.min(100, Math.max(0, (base + internalRatio * span * 0.85) * 100));
      this.scrollProgress.style.width = `${pct.toFixed(1)}%`;
    }

    updateNavStates() {
      const activeId = this.sections[this.currentIndex].id;
      this.dockLinks.forEach((link) => {
        const isCurrent = link.dataset.section === activeId;
        link.classList.toggle('active', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
      this.railDots.forEach((dot) => {
        const isCurrent = dot.dataset.section === activeId;
        dot.classList.toggle('active', isCurrent);
        if (isCurrent) dot.setAttribute('aria-current', 'page');
        else dot.removeAttribute('aria-current');
      });
    }

    goTo(targetIndex, opts = {}) {
      const clamped = Math.max(0, Math.min(this.sections.length - 1, targetIndex));
      if (!opts.immediate && (this.isTransitioning || clamped === this.currentIndex)) return;

      const prevIndex = this.currentIndex;
      const direction = opts.direction || (clamped >= prevIndex ? 'down' : 'up');
      this.currentIndex = clamped;
      this.wheelAccum = 0;

      if (!opts.immediate) {
        this.isTransitioning = true;
        clearTimeout(this.transitionTimer);
        this.transitionTimer = setTimeout(() => {
          this.isTransitioning = false;
        }, this.transitionMs);
      }

      this.sections.forEach((sec, idx) => {
        sec.classList.remove('is-active', 'is-above', 'is-below');
        if (idx < clamped) {
          sec.classList.add('is-above');
        } else if (idx > clamped) {
          sec.classList.add('is-below');
        } else {
          sec.classList.add('is-active');
        }
      });

      const activeSec = this.sections[clamped];
      this.prepareSectionItems(activeSec);

      activeSec.scrollTop = 0;
      this.lastScrollTop.set(activeSec, 0);

      const items = activeSec.querySelectorAll('.stage-item');
      items.forEach((el) => {
        el.classList.remove('in-view');
        el.style.transitionDelay = '0ms';
        el.setAttribute('data-from', direction === 'up' ? 'top' : 'bottom');
      });

      activeSec.querySelectorAll('.blueprint-code .code-line').forEach((l) => {
        l.classList.remove('code-in');
        l.style.transitionDelay = '0ms';
      });
      requestAnimationFrame(() => {
        this.revealVisibleItems(activeSec, direction, false);
      });
      setTimeout(() => {
        if (this.sections[this.currentIndex] === activeSec) {
          this.revealVisibleItems(activeSec, direction, false);
        }
      }, 320);

      this.updateNavStates();
      this.updateProgress();

      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', `#${activeSec.id}`);
      }

      if (this.onSectionChange) {
        this.onSectionChange(activeSec.id, clamped, this.sections.length);
      }
    }

    goToId(sectionId) {
      const idx = this.sections.findIndex((s) => s.id === sectionId);
      if (idx >= 0) this.goTo(idx);
    }

    next() {
      if (this.currentIndex < this.sections.length - 1) {
        this.goTo(this.currentIndex + 1, { direction: 'down' });
      }
    }

    prev() {
      if (this.currentIndex > 0) {
        this.goTo(this.currentIndex - 1, { direction: 'up' });
      }
    }

    bindEvents() {

      this.sections.forEach((sec) => {
        sec.addEventListener(
          'scroll',
          () => {
            if (this.sections[this.currentIndex] !== sec) return;
            const prevTop = this.lastScrollTop.get(sec) || 0;
            const curTop = sec.scrollTop;
            const dir = curTop >= prevTop ? 'down' : 'up';
            this.lastScrollTop.set(sec, curTop);
            this.revealVisibleItems(sec, dir, false);
            this.updateProgress();
          },
          { passive: true }
        );
      });

      this.railDots.forEach((dot) => {
        dot.addEventListener('click', (e) => {
          e.preventDefault();
          const targetId = dot.dataset.section;
          if (targetId) this.goToId(targetId);
        });
      });

      window.addEventListener(
        'wheel',
        (e) => {
          if (this.isModalOpen()) return;
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

          const activeSec = this.sections[this.currentIndex];
          if (this.canScrollInside(activeSec, e.deltaY)) {
            this.wheelAccum = 0;
            return;
          }

          if (this.isTransitioning) {
            e.preventDefault();
            return;
          }

          this.wheelAccum += e.deltaY;
          clearTimeout(this.wheelResetTimer);
          this.wheelResetTimer = setTimeout(() => {
            this.wheelAccum = 0;
          }, 150);

          if (this.wheelAccum > 56) {
            e.preventDefault();
            this.wheelAccum = 0;
            this.next();
          } else if (this.wheelAccum < -56) {
            e.preventDefault();
            this.wheelAccum = 0;
            this.prev();
          }
        },
        { passive: false }
      );

      window.addEventListener(
        'touchstart',
        (e) => {
          if (this.isModalOpen() || !e.touches.length) return;
          this.touchStartY = e.touches[0].clientY;
          this.touchStartX = e.touches[0].clientX;
        },
        { passive: true }
      );

      window.addEventListener(
        'touchend',
        (e) => {
          if (this.isModalOpen() || this.isTransitioning || !e.changedTouches.length) return;
          const dy = this.touchStartY - e.changedTouches[0].clientY;
          const dx = this.touchStartX - e.changedTouches[0].clientX;
          if (Math.abs(dy) < 54 || Math.abs(dy) < Math.abs(dx) * 1.2) return;

          const activeSec = this.sections[this.currentIndex];
          if (this.canScrollInside(activeSec, dy)) return;

          if (dy > 0) this.next();
          else this.prev();
        },
        { passive: true }
      );

      window.addEventListener('keydown', (e) => {
        if (this.isModalOpen()) return;
        const tag = (document.activeElement && document.activeElement.tagName) || '';
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;

        const activeSec = this.sections[this.currentIndex];
        if (e.key === 'PageDown' || (e.key === 'ArrowDown' && !this.canScrollInside(activeSec, 1))) {
          e.preventDefault();
          this.next();
        } else if (e.key === 'PageUp' || (e.key === 'ArrowUp' && !this.canScrollInside(activeSec, -1))) {
          e.preventDefault();
          this.prev();
        } else if (e.key === 'Home') {
          e.preventDefault();
          this.goTo(0, { direction: 'up' });
        } else if (e.key === 'End') {
          e.preventDefault();
          this.goTo(this.sections.length - 1, { direction: 'down' });
        }
      });

      document.addEventListener('click', (e) => {
        const anchor = e.target.closest('a[href^="#"]');
        if (!anchor) return;
        const targetId = anchor.getAttribute('href').slice(1);
        if (!targetId) return;
        const idx = this.sections.findIndex((s) => s.id === targetId);
        if (idx >= 0) {
          e.preventDefault();
          this.goTo(idx);
        }
      });

      window.addEventListener('hashchange', () => {
        const id = (window.location.hash || '').replace('#', '');
        const idx = this.sections.findIndex((s) => s.id === id);
        if (idx >= 0 && idx !== this.currentIndex) {
          this.goTo(idx);
        }
      });

      window.addEventListener(
        'resize',
        () => {
          const activeSec = this.sections[this.currentIndex];
          if (activeSec) {
            this.revealVisibleItems(activeSec, 'down', false);
            this.updateProgress();
          }
        },
        { passive: true }
      );
    }
  }

  window.GuidedStageEngine = GuidedStageEngine;
})();
