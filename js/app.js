/* Osama Mustafa Dammag — Portfolio Application */

(function () {
  'use strict';

  const UI_STRINGS = {
    ar: {
      'nav.home': 'الرئيسية',
      'nav.about': 'نبذة وإنجازات',
      'nav.projects': 'المشاريع',
      'nav.competencies': 'الكفاءات',
      'nav.experience': 'الخبرات',
      'nav.skills': 'المهارات',
      'nav.tools': 'الأدوات والنماذج',
      'nav.contact': 'التواصل',
      'header.tagline': 'الملف الهندسي والسيرة الذاتية',
      'header.cv': 'السيرة الذاتية',
      'hero.ctaProjects': 'استعرض المشاريع',
      'hero.ctaContact': 'تواصل معي',
      'hero.ctaCv': 'عرض / طباعة السيرة الذاتية',
      'hero.badgeTrained': '+300 طالب ومتدرب · +15 مشروعًا تحت الإشراف · المركز الثالث (CSP)',
      'about.kicker': 'الملف المهني والأثر الموثّق',
      'projects.kicker': 'محفظة الأعمال والمنظومات',
      'projects.title': 'المشاريع والأنظمة الهندسية',
      'projects.subtitle':
        'انقر على أي مشروع لاستعراض المواصفات الهندسية الكاملة، المعمارية، الأثر الموثّق، ومعرض اللقطات التوضيحية.',
      'projects.searchPh': 'ابحث باسم المشروع أو التقنية...',
      'projects.all': 'الكل',
      'projects.viewDetails': 'استعراض التفاصيل الهندسية',
      'projects.inspect': 'معاينة التفاصيل',
      'projects.empty': 'لا توجد مشاريع مطابقة للبحث الحالي.',
      'competencies.kicker': 'مجالات التخصص',
      'competencies.title': 'الكفاءات الهندسية الأساسية',
      'experience.kicker': 'المسيرة المهنية والأكاديمية',
      'experience.title': 'الخبرات، القيادة، والمؤهلات',
      'experience.workHeading': 'الخبرات المهنية',
      'experience.leadershipHeading': 'القيادة والتدريب التقني',
      'experience.eduHeading': 'المؤهل العلمي والدورات والجوائز واللغات',
      'experience.academicHeading': 'الخبرات الأكاديمية والتدريسية',
      'competencies.methodologiesHeading': 'منهجيات العمل والممارسات الهندسية',
      'competencies.researchHeading': 'مجالات البحث والتطوير التقني',
      'competencies.profCompHeading': 'الكفاءات المهنية والقيادية',
      'about.careerTitle': 'الاهتمامات والتوجهات المهنية',
      'edu.awardsTitle': 'الجوائز والتكريم والتقدير المؤسسي',
      'edu.providersLabel': 'جهات التعلم والتدريب:',
      'exp.coursesLabel': 'المقررات والتخصصات التدريسية',
      'skills.kicker': 'البيئة التقنية',
      'skills.title': 'المهارات والأدوات الهندسية',
      'tools.kicker': 'محفظة الأعمال الإضافية (+30 أداة ونموذج)',
      'tools.title': 'مختبر الأدوات والنماذج البرمجية',
      'tools.subtitle':
        'عينة من الأدوات والنماذج البرمجية في الذكاء الاصطناعي والأنظمة المالية والأتمتة، قابلة للتوسعة مباشرة عبر ملف data/portfolio.json.',
      'tools.all': 'الكل',
      'contact.kicker': 'ابدأ مشروعًا أو تواصل للتوظيف',
      'contact.title': 'لنبنِ منظومة هندسية متكاملة',
      'contact.subtitle':
        'متاح للفرص الوظيفية بدوام كامل في المملكة العربية السعودية، والاستشارات الهندسية وتطوير الأنظمة المؤسسية.',
      'contact.directTitle': 'قنوات الاتصال المباشر',
      'contact.formName': 'الاسم الكامل',
      'contact.formNamePh': 'مثال: م. خالد العتيبي',
      'contact.formEmail': 'البريد الإلكتروني',
      'contact.formSubject': 'الموضوع',
      'contact.formSubjectPh': 'فرصة وظيفية / استشارة هندسية / نظام ERP',
      'contact.formMessage': 'الرسالة',
      'contact.formMessagePh': 'اكتب تفاصيل العرض الوظيفي أو المشروع هنا...',
      'contact.formSend': 'إرسال الرسالة',
      'contact.emailLabel': 'البريد الإلكتروني',
      'contact.phoneLabel': 'الهاتف / واتساب',
      'contact.locationLabel': 'الموقع الحالي',
      'contact.copy': 'نسخ',
      'contact.copied': 'تم النسخ إلى الحافظة',
      'contact.fillAll': 'يرجى تعبئة جميع الحقول المطلوبة.',
      'contact.openedMail': 'تم تجهيز الرسالة وفتح تطبيق البريد الإلكتروني.',
      'footer.built': 'مصمم ومبني بهندسة نظم قياسية · HTML5 / CSS3 / Vanilla JS / JSON',
      'modal.role': 'الدور الهندسي:',
      'modal.overview': 'الملخص التنفيذي ونطاق النظام',
      'modal.problem': 'التحدي الهندسي',
      'modal.architecture': 'المواصفات والمعمارية الفنية',
      'modal.impact': 'الأثر والنتائج الموثّقة',
      'modal.stack': 'التقنيات والأدوات المستخدمة',
      'cv.modalTitle': 'السيرة الذاتية التنفيذية — نسخة A4 قابلة للطباعة',
      'cv.print': 'طباعة / حفظ PDF',
      'cv.openTab': 'صفحة مستقلة',
      'edu.degreeTitle': 'المؤهل الجامعي',
      'edu.certsTitle': 'الدورات والشهادات التقنية',
      'edu.langsTitle': 'اللغات'
    },
    en: {
      'nav.home': 'Home',
      'nav.about': 'About & Impact',
      'nav.projects': 'Projects',
      'nav.competencies': 'Competencies',
      'nav.experience': 'Experience',
      'nav.skills': 'Skills',
      'nav.tools': 'Tools Lab',
      'nav.contact': 'Contact',
      'header.tagline': 'Engineering Portfolio & Executive CV',
      'header.cv': 'Executive CV',
      'hero.ctaProjects': 'Explore Projects',
      'hero.ctaContact': 'Contact Me',
      'hero.ctaCv': 'View / Print CV',
      'hero.badgeTrained': '300+ Students Trained · 15+ Projects Supervised · 3rd Place (CSP)',
      'about.kicker': 'Executive Profile & Verified Impact',
      'projects.kicker': 'Systems & Software Portfolio',
      'projects.title': 'Flagship Engineering Projects',
      'projects.subtitle':
        'Click any project to inspect full architectural specifications, verified impact metrics, and multi-view screenshots.',
      'projects.searchPh': 'Search project or technology...',
      'projects.all': 'All',
      'projects.viewDetails': 'Inspect Architecture',
      'projects.inspect': 'Inspect Specs',
      'projects.empty': 'No projects match the current filter.',
      'competencies.kicker': 'Core Specializations',
      'competencies.title': 'Core Engineering Competencies',
      'experience.kicker': 'Career & Academic Journey',
      'experience.title': 'Experience, Leadership & Credentials',
      'experience.workHeading': 'Professional Experience',
      'experience.leadershipHeading': 'Leadership & Technical Training',
      'experience.eduHeading': 'Education, Certifications, Awards & Languages',
      'experience.academicHeading': 'Academic & Teaching Experience',
      'competencies.methodologiesHeading': 'Engineering Methodologies & Professional Practices',
      'competencies.researchHeading': 'Research & Development Interests',
      'competencies.profCompHeading': 'Professional & Leadership Competencies',
      'about.careerTitle': 'Professional Interests & Career Objectives',
      'edu.awardsTitle': 'Awards, Honors & Institutional Recognition',
      'edu.providersLabel': 'Learning & Training Providers:',
      'exp.coursesLabel': 'Courses & Teaching Specializations',
      'skills.kicker': 'Technology Matrix',
      'skills.title': 'Engineering Skills & Tooling',
      'tools.kicker': 'Additional Engineering Lab (30+ Tools & Prototypes)',
      'tools.title': 'Software Tools & Prototypes Lab',
      'tools.subtitle':
        'Selected applied AI, financial, and automation utilities — directly extensible via data/portfolio.json.',
      'tools.all': 'All',
      'contact.kicker': 'Hiring & Architecture Consulting',
      'contact.title': 'Let’s Engineer Something Enduring',
      'contact.subtitle':
        'Available for full-time roles in Saudi Arabia, enterprise systems architecture, and Full-Stack engineering.',
      'contact.directTitle': 'Direct Channels',
      'contact.formName': 'Full Name',
      'contact.formNamePh': 'e.g., Eng. Khalid Al-Otaibi',
      'contact.formEmail': 'Email Address',
      'contact.formSubject': 'Subject',
      'contact.formSubjectPh': 'Job Opportunity / Architecture Consulting / ERP System',
      'contact.formMessage': 'Message',
      'contact.formMessagePh': 'Share role details or project scope here...',
      'contact.formSend': 'Send Message',
      'contact.emailLabel': 'Email',
      'contact.phoneLabel': 'Phone / WhatsApp',
      'contact.locationLabel': 'Current Location',
      'contact.copy': 'Copy',
      'contact.copied': 'Copied to clipboard',
      'contact.fillAll': 'Please fill in all required fields.',
      'contact.openedMail': 'Message composed — opening your email client.',
      'footer.built': 'Architected with clean standards · HTML5 / CSS3 / Vanilla JS / JSON',
      'modal.role': 'Engineering Role:',
      'modal.overview': 'Executive Overview & Scope',
      'modal.problem': 'Engineering Challenge',
      'modal.architecture': 'Architecture & Technical Specifications',
      'modal.impact': 'Verified Impact & Outcomes',
      'modal.stack': 'Technologies & Tools',
      'cv.modalTitle': 'Executive Curriculum Vitae — Print-Ready A4',
      'cv.print': 'Print / Save PDF',
      'cv.openTab': 'Open Full Page',
      'edu.degreeTitle': 'Academic Qualification',
      'edu.certsTitle': 'Certifications & Courses',
      'edu.langsTitle': 'Languages'
    }
  };

  const SECTION_TITLE_KEYS = {
    hero: 'nav.home',
    about: 'nav.about',
    projects: 'projects.title',
    competencies: 'competencies.title',
    experience: 'experience.title',
    skills: 'skills.title',
    tools: 'tools.title',
    contact: 'nav.contact'
  };

  const TOOL_DOMAIN_LABELS = {
    ai: { ar: 'الذكاء الاصطناعي', en: 'Applied AI' },
    finance: { ar: 'الأنظمة المالية', en: 'Finance & ERP' },
    automation: { ar: 'الأتمتة والأنظمة', en: 'Automation' },
    devtools: { ar: 'أدوات التطوير', en: 'DevTools' }
  };

  const SVG_ICONS = {
    academic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    leadership: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    mentorship: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    algorithm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    devops: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    ux: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
    agentic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 1 4 4v2h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2V6a4 4 0 0 1 4-4z"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/></svg>',
    analysis:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M10 6.5h4"/><path d="M17.5 10v4"/><path d="M6.5 10v4.5a3 3 0 0 0 3 3H14"/></svg>',
    erp:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    fullstack:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>',
    database:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    ai:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
    security:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
    imageStack:
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="M7 15l3-3 2.5 2.5L15 12l2 2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>',
    inspectEye:
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    arrowRight:
      '<svg class="icon-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    calendarMini:
      '<svg class="icon-cal-mini" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'
  };

  const SKILL_DOMAIN_ICONS = {
    'languages-frameworks': SVG_ICONS.fullstack,
    'databases-architecture': SVG_ICONS.database,
    'ai-data-embedded': SVG_ICONS.ai,
    'security-devops': SVG_ICONS.security
  };

  const state = {
    lang: localStorage.getItem('omd_portfolio_lang') === 'en' ? 'en' : 'ar',
    theme: localStorage.getItem('omd_portfolio_theme') === 'dark' ? 'dark' : 'light',
    data: null,
    activeSectionId: 'hero',
    projectFilter: 'all',
    projectQuery: '',
    toolFilter: 'all',
    filteredProjects: [],
    modalProjectIndex: 0,
    modalGalleryIndex: 0,
    stage: null,
    toastTimer: null,
    statRunToken: 0
  };

  const $ = (id) => document.getElementById(id);

  function t(key) {
    return (UI_STRINGS[state.lang] && UI_STRINGS[state.lang][key]) || key;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getToolDomainLabel(domain) {
    const entry = TOOL_DOMAIN_LABELS[domain];
    if (entry && entry[state.lang]) return entry[state.lang];
    return domain || '';
  }

  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show', 'is-visible');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.classList.remove('show', 'is-visible');
    }, 2200);
  }

  function syncVisualViewport() {
    const vv = window.visualViewport;
    const h = vv ? Math.round(vv.height) : window.innerHeight;
    const tOffset = vv ? Math.max(0, Math.round(vv.offsetTop)) : 0;
    document.documentElement.style.setProperty('--vvh', `${h}px`);
    document.documentElement.style.setProperty('--vvt', `${tOffset}px`);
  }

  const PILL_JUSTIFY_SELECTORS = [
    '.hero-domains',
    '.about-meta-chips',
    '.project-tech-stack',
    '.competency-deliverables',
    '.tool-card-foot',
    '.cert-chips',
    '.modal-tech-wrap'
  ].join(', ');

  function countVisualRows(box) {
    const items = Array.from(box.children).filter((el) => el.nodeType === 1);
    if (!items.length) return 0;
    const tops = [];
    items.forEach((el) => {
      const top = el.offsetTop;
      if (!tops.some((tVal) => Math.abs(tVal - top) <= 5)) {
        tops.push(top);
      }
    });
    return tops.length;
  }

  function buildTechChipsHtml(items, overflowCount) {
    return (
      items
        .map(
          (item) =>
            `<span class="tech-chip ltr-iso"><span class="tech-dot" aria-hidden="true"></span>${esc(item)}</span>`
        )
        .join('') +
      (overflowCount > 0
        ? `<span class="tech-chip tech-chip-overflow ltr-iso">+${overflowCount}</span>`
        : '')
    );
  }

  function fitProjectTechToTwoRows(root) {
    const scope = root || document;
    const stacks = scope.querySelectorAll('.project-card .project-tech-stack');
    stacks.forEach((box) => {
      const card = box.closest('.project-card');
      if (!card) return;
      const pidx = Number(card.dataset.pidx);
      const proj = state.filteredProjects[pidx];
      if (!proj || !Array.isArray(proj.tech) || !proj.tech.length) return;
      if (box.clientWidth <= 0) return;

      const techList = proj.tech;
      // Try rendering all tech items at natural width first
      box.innerHTML = buildTechChipsHtml(techList, 0);
      if (countVisualRows(box) <= 2) return;

      // Trim down until the items + "+N" badge fit cleanly into EXACTLY 2 rows
      let fitted = false;
      for (let k = techList.length - 1; k >= 1; k -= 1) {
        const overflow = techList.length - k;
        box.innerHTML = buildTechChipsHtml(techList.slice(0, k), overflow);
        if (countVisualRows(box) <= 2) {
          fitted = true;
          break;
        }
      }
      if (!fitted) {
        box.innerHTML = buildTechChipsHtml(techList.slice(0, 1), techList.length - 1);
      }
    });
  }

  function justifyPillContainers(root) {
    const scope = root || document;
    fitProjectTechToTwoRows(scope);
    const containers = scope.querySelectorAll(PILL_JUSTIFY_SELECTORS);
    containers.forEach((box) => {
      const items = Array.from(box.children).filter((el) => el.nodeType === 1);
      if (!items.length) return;

      // Reset to natural widths first to detect exact line breaks
      items.forEach((el) => {
        el.classList.remove('pill-row-fill', 'pill-row-natural');
      });

      const boxWidth = box.clientWidth;
      if (boxWidth <= 0) return;

      // Group items into visual rows by offsetTop
      const rows = [];
      items.forEach((el) => {
        const top = el.offsetTop;
        let row = rows.find((r) => Math.abs(r.top - top) <= 5);
        if (!row) {
          row = { top, items: [] };
          rows.push(row);
        }
        row.items.push(el);
      });

      rows.forEach((row, rIdx) => {
        const isLast = rIdx === rows.length - 1;
        if (!isLast) {
          // Full rows always fill 100% edge-to-edge cleanly
          row.items.forEach((el) => el.classList.add('pill-row-fill'));
        } else {
          // Last row: justify if >= 2 pills occupy >= 64% of width; keep lone/short last pill natural!
          const naturalSum = row.items.reduce((acc, el) => acc + el.getBoundingClientRect().width, 0);
          const shouldFill = row.items.length >= 2 && naturalSum >= boxWidth * 0.64;
          row.items.forEach((el) => el.classList.add(shouldFill ? 'pill-row-fill' : 'pill-row-natural'));
        }
      });
    });
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', state.theme === 'light' ? '#F3F6FB' : '#04070F');
    }
    const lbl = $('themeToggleLabel');
    if (lbl) {
      if (state.lang === 'ar') {
        lbl.textContent = state.theme === 'light' ? 'ليلي' : 'نهاري';
      } else {
        lbl.textContent = state.theme === 'light' ? 'Dark' : 'Light';
      }
    }
    window.dispatchEvent(new CustomEvent('omd-theme-change', { detail: state.theme }));
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k) el.textContent = t(k);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (k) el.setAttribute('placeholder', t(k));
    });

    const toggleLbl = $('langToggleLabel');
    if (toggleLbl) toggleLbl.textContent = state.lang === 'ar' ? 'EN' : 'AR';

    applyTheme();
    updateHeaderTitle();
  }

  function updateHeaderTitle() {
    if (!state.data) return;
    const L = state.lang;
    const ownerEl = $('headerOwnerName');
    const secEl = $('headerSectionTitle');
    if (ownerEl) ownerEl.textContent = state.data.profile.name[L];
    if (secEl) {
      const key = SECTION_TITLE_KEYS[state.activeSectionId] || 'nav.home';
      secEl.textContent = t(key);
    }
  }

  // Extract concise 2-sentence lead so the 2-column Hero fits in a single screen
  function extractHeroLead(fullText) {
    const clean = String(fullText || '').trim();
    const parts = clean.split(/(?<=[.!؟])\s+/);
    if (parts.length <= 2) return clean;
    return `${parts[0]} ${parts[1]}`;
  }

  function renderHero() {
    const p = state.data.profile;
    const L = state.lang;

    $('heroEyebrow').textContent = p.title[L];
    $('heroName').textContent = p.name[L];
    $('heroLead').textContent = extractHeroLead(p.summary[L]);

    $('heroDomains').innerHTML = (p.domains[L] || [])
      .map((d) => `<span class="domain-chip">${esc(d)}</span>`)
      .join('');

    $('frameName').textContent = (p.shortName && p.shortName[L]) || p.name[L];
    $('frameRole').textContent = p.title[L];
    $('frameLocation').textContent = p.location[L];

    const bp = p.blueprintSnippet || {};
    const focusItems = Array.isArray(bp.focus) ? bp.focus : [];
    const rawLines = [
      `<span class="code-brace">{</span>`,
      `  <span class="code-key">"role"</span>: <span class="code-str">"${esc(bp.role || '')}"</span>,`,
      `  <span class="code-key">"focus"</span>: [`,
      ...focusItems.map(
        (f, idx) =>
          `    <span class="code-str">"${esc(f)}"</span>${idx < focusItems.length - 1 ? ',' : ''}`
      ),
      `  ],`,
      `  <span class="code-key">"relocation"</span>: <span class="code-em">"${esc(bp.relocation || '')}"</span>,`,
      `  <span class="code-key">"status"</span>: <span class="code-em">"${esc(bp.status || '')}"</span>`,
      `<span class="code-brace">}</span>`
    ];

    $('blueprintCode').innerHTML = rawLines
      .map((lineHtml, idx) => {
        const ln = String(idx + 1).padStart(2, '0');
        return `<span class="code-line"><span class="code-ln">${ln}</span><span class="code-txt">${lineHtml}</span></span>`;
      })
      .join('');
  }

  function renderAbout() {
    const p = state.data.profile;
    const L = state.lang;
    const tag = (p.aboutTagline && p.aboutTagline[L]) || { line1: '', line2: '' };

    $('aboutTagline1').textContent = tag.line1;
    $('aboutTagline2').textContent = tag.line2;
    $('aboutSummary').textContent = p.summary[L];

    $('aboutMetaChips').innerHTML = `
      <span class="meta-chip">${L === 'ar' ? 'الجنسية: ' : 'Nationality: '}${esc(p.nationality[L])}</span>
      <span class="meta-chip">${esc(p.location[L])}</span>
      <span class="meta-chip meta-chip-emerald">${esc(p.relocation[L])}</span>
    `;

    $('statsGrid').innerHTML = (state.data.stats || [])
      .map((s) => {
        const iconSvg = SVG_ICONS[s.icon] || SVG_ICONS.algorithm;
        const eyebrow = (s.eyebrow && s.eyebrow[L]) || '';
        return `
        <div class="stat-card glass-card" data-numeric="${esc(s.numeric)}" data-suffix="${esc(s.suffix || '')}" data-fallback="${esc(s.display[L])}">
          <div class="stat-card-head">
            <span class="stat-eyebrow">${esc(eyebrow)}</span>
            <span class="stat-icon-box" aria-hidden="true">${iconSvg}</span>
          </div>
          <div class="stat-value ltr-iso">${esc(s.display[L])}</div>
          <div class="stat-label">${esc(s.label[L])}</div>
        </div>`;
      })
      .join('');

    $('achievementsList').innerHTML = (state.data.achievements || [])
      .map(
        (a) => `
        <article class="achievement-item glass-card">
          <div class="achievement-metric">${esc(a.metric[L])}</div>
          <h4>${esc(a.title[L])}</h4>
          <p>${esc(a.description[L])}</p>
        </article>`
      )
      .join('');

    const objEl = $('careerObjectiveCard');
    if (objEl && p.careerObjective && p.careerObjective[L]) {
      objEl.innerHTML = `
        <div class="career-objective-head">
          <h4>${esc(t('about.careerTitle'))}</h4>
          <span class="meta-chip meta-chip-emerald">${esc(p.statusBadge[L])}</span>
        </div>
        <p class="career-objective-text">${esc(p.careerObjective[L])}</p>
      `;
    }
  }

  function animateStatCounters() {
    const cards = Array.from(document.querySelectorAll('#statsGrid .stat-card'));
    if (!cards.length) return;

    state.statRunToken += 1;
    const runToken = state.statRunToken;

    // Reset all 4 numbers to 0 (cards themselves cascade smoothly via stage-engine)
    cards.forEach((card) => {
      card.classList.remove('stat-pending', 'stat-done');
      card.classList.add('stat-counting');
      const valEl = card.querySelector('.stat-value');
      const suffix = card.dataset.suffix || '';
      if (valEl) {
        valEl.textContent = suffix === 'm' ? '0' : `0${suffix}`;
      }
    });

    // All 4 numbers climb slowly & smoothly AT THE SAME TIME (easeOutQuart)
    const duration = 1550;
    const startDelay = 200;

    setTimeout(() => {
      if (runToken !== state.statRunToken) return;
      const start = performance.now();

      function tickAll(now) {
        if (runToken !== state.statRunToken) return;
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 4);

        cards.forEach((card) => {
          const valEl = card.querySelector('.stat-value');
          const target = parseInt(card.dataset.numeric, 10);
          const suffix = card.dataset.suffix || '';
          const fallback = card.dataset.fallback || `${target}${suffix}`;
          if (!valEl || Number.isNaN(target) || target <= 0) return;

          if (progress < 1) {
            const current = Math.round(eased * target);
            if (suffix === 'm') {
              valEl.textContent = state.lang === 'ar' ? `${current} د` : `${current} Min`;
            } else {
              valEl.textContent = `${current}${suffix}`;
            }
          } else {
            valEl.textContent = fallback;
            card.classList.remove('stat-counting');
            card.classList.add('stat-done');
          }
        });

        if (progress < 1) {
          requestAnimationFrame(tickAll);
        }
      }

      requestAnimationFrame(tickAll);
    }, startDelay);
  }

  function renderProjectFilters() {
    const L = state.lang;
    const catMap = new Map();
    (state.data.projects || []).forEach((proj) => {
      if (!catMap.has(proj.category)) {
        catMap.set(proj.category, proj[L].categoryLabel);
      }
    });

    const buttons = [{ id: 'all', label: t('projects.all') }];
    catMap.forEach((label, id) => buttons.push({ id, label }));

    $('projectFilters').innerHTML = buttons
      .map((b) => {
        const isActive = state.projectFilter === b.id;
        return `
        <button type="button" class="filter-pill ${isActive ? 'active' : ''}" data-cat="${esc(b.id)}" role="tab" aria-selected="${isActive ? 'true' : 'false'}">
          ${esc(b.label)}
        </button>`;
      })
      .join('');
  }

  function renderProjects() {
    const L = state.lang;
    const q = state.projectQuery.trim().toLowerCase();

    state.filteredProjects = (state.data.projects || []).filter((proj) => {
      const matchCat = state.projectFilter === 'all' || proj.category === state.projectFilter;
      if (!matchCat) return false;
      if (!q) return true;
      const loc = proj[L];
      const hay = [
        loc.title,
        loc.subtitle,
        loc.summary,
        loc.categoryLabel,
        loc.statusLabel,
        proj.role[L],
        ...(proj.tech || [])
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    $('projectCountBadge').textContent = String(state.filteredProjects.length);

    if (!state.filteredProjects.length) {
      $('projectsGrid').innerHTML = `<div class="empty-state glass-card">${esc(t('projects.empty'))}</div>`;
      return;
    }

    $('projectsGrid').innerHTML = state.filteredProjects
      .map((proj, idx) => {
        const loc = proj[L];
        const galleryLen = (proj.gallery && proj.gallery.length) || 1;
        const kpis = (proj.metrics || []).slice(0, 2);
        const techList = proj.tech || [];
        const cardRoleText = (proj.cardRole && proj.cardRole[L]) || proj.role[L];

        const kpisHtml = kpis
          .map(
            (m) => `
            <div class="project-kpi-pill">
              <strong class="ltr-iso">${esc(m.value)}</strong>
              <span>${esc(m.label[L])}</span>
            </div>`
          )
          .join('');

        const techHtml = buildTechChipsHtml(techList, 0);

        return `
          <article class="project-card glass-card" data-pidx="${idx}" tabindex="0" role="button" aria-label="${esc(loc.title)}">
            <div class="project-thumb">
              <img src="${esc(proj.image)}" alt="${esc(loc.title)}" loading="lazy" />
              ${
                galleryLen > 1
                  ? `<span class="gallery-count-badge ltr-iso">${SVG_ICONS.imageStack}<span>${galleryLen}</span></span>`
                  : ''
              }
              <span class="thumb-inspect-chip">${SVG_ICONS.inspectEye}<span>${esc(t('projects.inspect'))}</span></span>
            </div>
            <div class="project-ribbon">
              <span class="badge badge-cat cat-${esc(proj.category)}">${esc(loc.categoryLabel)}</span>
              <span class="badge badge-status status-${esc(proj.status)}"><span class="status-dot" aria-hidden="true"></span>${esc(loc.statusLabel)}</span>
            </div>
            <div class="project-body">
              <div class="project-role-bar">
                <div class="project-role-line" title="${esc(proj.role[L])}">${esc(cardRoleText)}</div>
                <span class="project-date-meta ltr-iso">${SVG_ICONS.calendarMini}<span>${esc(proj.year)}</span></span>
              </div>
              <h3 class="project-title">${esc(loc.title)}</h3>
              <p class="project-summary">${esc(loc.summary)}</p>
              <div class="project-kpis">${kpisHtml}</div>
              <div class="project-tech-stack">${techHtml}</div>
              <div class="project-card-footer">
                <span>${esc(t('projects.viewDetails'))}</span>
                ${SVG_ICONS.arrowRight}
              </div>
            </div>
          </article>`;
      })
      .join('');

    if (state.stage) state.stage.refreshSection('projects');
    requestAnimationFrame(() => justifyPillContainers($('projects')));
  }

  function renderCompetencies() {
    const L = state.lang;
    $('competenciesGrid').innerHTML = (state.data.competencies || [])
      .map((c, idx) => {
        const iconSvg = SVG_ICONS[c.icon] || SVG_ICONS.erp;
        const highlightsHtml = ((c.highlights && c.highlights[L]) || [])
          .map(
            (h) =>
              `<span class="capability-tag"><span class="cap-marker" aria-hidden="true"></span>${esc(h)}</span>`
          )
          .join('');

        return `
          <article class="competency-card glass-card pillar-${(idx % 6) + 1}">
            <div class="competency-head">
              <div class="competency-icon-box">${iconSvg}</div>
              <span class="competency-num ltr-iso">${esc(c.index)}</span>
            </div>
            <h3>${esc(c.title[L])}</h3>
            <p>${esc(c.description[L])}</p>
            <div class="competency-deliverables">${highlightsHtml}</div>
          </article>`;
      })
      .join('');

    const methEl = $('methodologiesGrid');
    if (methEl) {
      methEl.innerHTML = (state.data.methodologies || [])
        .map(
          (m, idx) => `
          <article class="methodology-card glass-card pillar-${(idx % 6) + 1}">
            <div class="methodology-head">
              <h4>${esc(m.title[L])}</h4>
              <span class="methodology-num ltr-iso">M${String(idx + 1).padStart(2, '0')}</span>
            </div>
            <p>${esc(m.description[L])}</p>
          </article>`
        )
        .join('');
    }

    const resEl = $('researchList');
    if (resEl) {
      resEl.innerHTML = ((state.data.researchInterests && state.data.researchInterests[L]) || [])
        .map(
          (item, i) =>
            `<div class="insight-item insight-item-cyan"><span class="insight-idx ltr-iso">${String(i + 1).padStart(2, '0')}</span><span class="insight-label">${esc(item)}</span></div>`
        )
        .join('');
    }

    const pcEl = $('profCompList');
    if (pcEl) {
      pcEl.innerHTML = ((state.data.professionalCompetencies && state.data.professionalCompetencies[L]) || [])
        .map(
          (item, i) =>
            `<div class="insight-item insight-item-emerald"><span class="insight-idx ltr-iso">${String(i + 1).padStart(2, '0')}</span><span class="insight-label">${esc(item)}</span></div>`
        )
        .join('');
    }
  }

  function renderExperience() {
    const L = state.lang;
    const allExp = state.data.experience || [];
    const profExp = allExp.filter((e) => e.group !== 'academic');
    const acadExp = allExp.filter((e) => e.group === 'academic');

    $('experienceTimeline').innerHTML = profExp
      .map((exp) => {
        const bullets = ((exp.bullets && exp.bullets[L]) || [])
          .map((b) => `<li>${esc(b)}</li>`)
          .join('');
        return `
          <article class="timeline-item glass-card">
            <div class="timeline-period">${esc(exp.period[L])}</div>
            <h4 class="timeline-role">${esc(exp.role[L])}</h4>
            <div class="timeline-org">${esc(exp.organization[L])} · ${esc(exp.location[L])}</div>
            <ul class="timeline-bullets">${bullets}</ul>
          </article>`;
      })
      .join('');

    $('leadershipList').innerHTML = (state.data.leadership || [])
      .map(
        (lead) => `
        <article class="credential-card glass-card">
          <div class="credential-head">
            <h4>${esc(lead.role[L])}</h4>
            <span class="credential-metric">${esc(lead.metrics[L])}</span>
          </div>
          <div class="credential-meta">${esc(lead.organization[L])} · ${esc(lead.period[L])}</div>
          <p>${esc(lead.description[L])}</p>
        </article>`
      )
      .join('');

    const acadEl = $('academicTimeline');
    if (acadEl) {
      acadEl.innerHTML = acadExp
        .map((exp) => {
          const hasCourses = Array.isArray(exp.courses) && exp.courses.length > 0;
          const coursesHtml = hasCourses
            ? `<div class="tier2-methods-label">${esc(t('exp.coursesLabel'))}</div>
               <div class="courses-mini-grid">
                 ${exp.courses
                   .map(
                     (c) => `
                   <div class="course-mini-card">
                     <strong>${esc(c.name[L])}</strong>
                     <span>${esc(c.desc[L])}</span>
                   </div>`
                   )
                   .join('')}
               </div>`
            : '';
          const bullets = ((exp.bullets && exp.bullets[L]) || [])
            .map((b) => `<li>${esc(b)}</li>`)
            .join('');
          return `
            <article class="academic-card glass-card ${hasCourses ? 'academic-card-wide' : ''}">
              <div class="credential-head">
                <div>
                  <h4 class="timeline-role">${esc(exp.role[L])}</h4>
                  <div class="timeline-org">${esc(exp.organization[L])} · ${esc(exp.location[L])}</div>
                </div>
                <div class="timeline-period">${esc(exp.period[L])}</div>
              </div>
              ${exp.summary && exp.summary[L] ? `<p class="academic-summary">${esc(exp.summary[L])}</p>` : ''}
              ${coursesHtml}
              <ul class="timeline-bullets">${bullets}</ul>
            </article>`;
        })
        .join('');
    }

    const edu = state.data.education;
    $('educationCard').innerHTML = `
      <div class="edu-block">
        <div class="credential-head">
          <h4>${esc(edu.degree[L])}</h4>
          <span class="credential-metric">${esc(edu.grade[L])}</span>
        </div>
        <div class="credential-meta">${esc(edu.institution[L])} · ${esc(edu.period[L])}</div>
        <p class="edu-focus">${esc(edu.focus[L])}</p>
      </div>
    `;

    const langEl = $('languagesCard');
    if (langEl) {
      const langs = (state.data.languages || [])
        .map(
          (lg) => `
          <li class="lang-pill">
            <div class="lang-pill-head">
              <strong>${esc(lg.name[L])}</strong>
              <span class="lang-pill-badge">${esc((lg.badge && lg.badge[L]) || '')}</span>
            </div>
            <p>${esc(lg.level[L])}</p>
          </li>`
        )
        .join('');
      langEl.innerHTML = `
        <div class="edu-block">
          <h4>${esc(t('edu.langsTitle'))}</h4>
          <ul class="lang-list">${langs}</ul>
        </div>
      `;
    }

    const awardsEl = $('awardsCard');
    if (awardsEl) {
      const awards = ((state.data.awards && state.data.awards[L]) || [])
        .map(
          (a, i) =>
            `<li class="award-row"><span class="award-idx ltr-iso">${String(i + 1).padStart(2, '0')}</span><span class="award-text">${esc(a)}</span></li>`
        )
        .join('');
      awardsEl.innerHTML = `
        <div class="edu-block">
          <div class="qual-block-head">
            <h4>${esc(t('edu.awardsTitle'))}</h4>
            <span class="qual-count-badge qual-badge-amber ltr-iso">${(state.data.awards && state.data.awards[L] ? state.data.awards[L].length : 0)}</span>
          </div>
          <ul class="awards-list">${awards}</ul>
        </div>
      `;
    }

    const certsEl = $('certificationsCard');
    if (certsEl) {
      const providers = ((state.data.certificationProviders && state.data.certificationProviders[L]) || [])
        .map((pr) => `<span class="cert-provider-badge">${esc(pr)}</span>`)
        .join('');
      const cats = (state.data.certifications || [])
        .map(
          (cat) => `
          <div class="cert-cat-card">
            <h5>${esc(cat.category[L])}</h5>
            <ul class="cert-cat-list">
              ${(cat.items[L] || []).map((it) => `<li>${esc(it)}</li>`).join('')}
            </ul>
          </div>`
        )
        .join('');
      certsEl.innerHTML = `
        <div class="edu-block">
          <div class="credential-head">
            <h4>${esc(t('edu.certsTitle'))}</h4>
            <div class="certs-providers-bar">
              <span class="credential-meta">${esc(t('edu.providersLabel'))}</span>
              ${providers}
            </div>
          </div>
          <div class="certs-cat-grid">${cats}</div>
        </div>
      `;
    }
  }

  function renderSkills() {
    const L = state.lang;
    const tiers = state.data.skillTiers || [];
    $('skillsGrid').innerHTML = tiers
      .map((tier) => {
        const badgeLabel = L === 'ar' ? `المستوى ${tier.tier}` : `LEVEL ${tier.tier}`;
        let bodyHtml = '';

        if (tier.id === 'tier-architecture') {
          const practices = ((tier.practices && tier.practices[L]) || [])
            .map((p) => `<li>${esc(p)}</li>`)
            .join('');
          const methods = (tier.methodologies || [])
            .map((m) => `<span class="tech-chip ltr-iso"><span class="tech-dot" aria-hidden="true"></span>${esc(m)}</span>`)
            .join('');
          bodyHtml = `
            <article class="skills-tier2-card glass-card">
              <ul class="tier2-practices-grid">${practices}</ul>
              <div class="tier2-methods-bar">
                <span class="tier2-methods-label">${esc(tier.methodologiesLabel[L])}</span>
                <div class="skill-tier-chips" dir="ltr">${methods}</div>
              </div>
            </article>`;
        } else {
          const gridClass = tier.id === 'tier-programming' ? 'skills-tier1-grid' : 'skills-tier3-grid';
          const cardsHtml = (tier.groups || [])
            .map((g, gIdx) => {
              const countLabel = `${(g.items || []).length} ${L === 'ar' ? 'تقنية' : 'TECH'}`;
              const chips = (g.items || [])
                .map((it) => `<span class="tech-chip ltr-iso"><span class="tech-dot" aria-hidden="true"></span>${esc(it)}</span>`)
                .join('');
              return `
                <article class="skill-tier-card glass-card pillar-${(gIdx % 6) + 1}">
                  <div class="skill-tier-card-head">
                    <h4>${esc(g.title[L])}</h4>
                    <span class="skill-count-pill ltr-iso">${esc(countLabel)}</span>
                  </div>
                  <p class="skill-tier-desc">${esc(g.description[L])}</p>
                  <div class="skill-tier-chips" dir="ltr">${chips}</div>
                </article>`;
            })
            .join('');
          bodyHtml = `<div class="${gridClass}">${cardsHtml}</div>`;
        }

        return `
          <div class="skill-tier-block skill-tier-accent-${esc(tier.tier)}">
            <div class="skill-tier-header">
              <div class="skill-tier-header-left">
                <span class="skill-tier-badge ltr-iso">${esc(badgeLabel)}</span>
                <div>
                  <h3>${esc(tier.title[L])}</h3>
                  <div class="skill-tier-subtitle">${esc(tier.subtitle[L])}</div>
                </div>
              </div>
            </div>
            ${bodyHtml}
          </div>`;
      })
      .join('');
  }

  function renderToolsFilters() {
    const domains = [];
    const seen = new Set();
    (state.data.additionalTools || []).forEach((item) => {
      if (item.domain && !seen.has(item.domain)) {
        seen.add(item.domain);
        domains.push(item.domain);
      }
    });

    const buttons = [{ id: 'all', label: t('tools.all') }];
    domains.forEach((d) => buttons.push({ id: d, label: getToolDomainLabel(d) }));

    $('toolsFilterBar').innerHTML = buttons
      .map((b) => {
        const isActive = state.toolFilter === b.id;
        return `
        <button type="button" class="filter-pill ${isActive ? 'active' : ''}" data-domain="${esc(b.id)}" role="tab" aria-selected="${isActive ? 'true' : 'false'}">
          ${esc(b.label)}
        </button>`;
      })
      .join('');
  }

  function renderTools() {
    const L = state.lang;
    const indexed = (state.data.additionalTools || []).map((tool, origIdx) => ({ tool, origIdx }));
    const filtered = indexed.filter(
      ({ tool }) => state.toolFilter === 'all' || tool.domain === state.toolFilter
    );

    $('toolsGrid').innerHTML = filtered
      .map(({ tool, origIdx }) => {
        const domainLabel = getToolDomainLabel(tool.domain);
        const codeLabel = `LAB-${String(origIdx + 1).padStart(2, '0')}`;
        const chipsHtml = (tool.tech || [])
          .map(
            (tk) =>
              `<span class="tech-chip ltr-iso"><span class="tech-dot" aria-hidden="true"></span>${esc(tk)}</span>`
          )
          .join('');

        return `
          <article class="tool-card glass-card">
            <div class="tool-card-top">
              <span class="domain-badge domain-${esc(tool.domain)}"><span class="domain-dot" aria-hidden="true"></span>${esc(domainLabel)}</span>
              <span class="tool-code ltr-iso">${esc(codeLabel)}</span>
            </div>
            <h4>${esc(tool.title[L])}</h4>
            <p>${esc(tool.description[L])}</p>
            <div class="tool-card-foot">${chipsHtml}</div>
          </article>`;
      })
      .join('');

    if (state.stage) state.stage.refreshSection('tools');
    requestAnimationFrame(() => justifyPillContainers($('tools')));
  }

  function renderContact() {
    const p = state.data.profile;
    const L = state.lang;

    $('giantEmailLink').href = `mailto:${p.email}`;
    $('giantEmailLink').textContent = p.email.toUpperCase();

    $('contactLinksList').innerHTML = `
      <div class="contact-row">
        <div>
          <span class="contact-row-label">${esc(t('contact.emailLabel'))}</span>
          <a href="mailto:${esc(p.email)}" class="contact-row-val ltr-iso">${esc(p.email)}</a>
        </div>
        <button type="button" class="copy-btn" data-copy="${esc(p.email)}">${esc(t('contact.copy'))}</button>
      </div>
      <div class="contact-row">
        <div>
          <span class="contact-row-label">${esc(t('contact.phoneLabel'))}</span>
          <a href="tel:${esc(p.phone.replace(/\s+/g, ''))}" class="contact-row-val ltr-iso">${esc(p.phone)}</a>
        </div>
        <button type="button" class="copy-btn" data-copy="${esc(p.phone)}">${esc(t('contact.copy'))}</button>
      </div>
      <div class="contact-row">
        <div>
          <span class="contact-row-label">${esc(t('contact.locationLabel'))}</span>
          <span class="contact-row-val">${esc(p.location[L])}</span>
        </div>
      </div>
    `;

    const socialBtns = [];
    if (p.links && p.links.github) {
      socialBtns.push(
        `<a href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm ltr-iso">GitHub</a>`
      );
    }
    if (p.links && p.links.linkedin) {
      socialBtns.push(
        `<a href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm ltr-iso">LinkedIn</a>`
      );
    }
    socialBtns.push(
      `<button type="button" class="btn btn-secondary btn-sm" id="contactCvBtn">${esc(t('header.cv'))}</button>`
    );
    $('socialRow').innerHTML = socialBtns.join('');

    const year = new Date().getFullYear();
    $('footerCopy').textContent =
      L === 'ar'
        ? `© ${year} ${p.name.ar} — جميع الحقوق محفوظة.`
        : `© ${year} ${p.name.en} — All rights reserved.`;
  }

  // Project Modal + Multi-Image Gallery + Fullscreen Lightbox
  function openProjectModal(index) {
    if (!state.filteredProjects.length) return;
    state.modalProjectIndex =
      (index + state.filteredProjects.length) % state.filteredProjects.length;
    state.modalGalleryIndex = 0;
    syncVisualViewport();
    renderProjectModal();
    const modal = $('projectModal');
    requestAnimationFrame(() => justifyPillContainers(modal));
    const pane = modal.querySelector('.modal-content-pane');
    if (pane) { pane.classList.remove('is-switching'); void pane.offsetWidth; pane.classList.add('is-switching'); }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    const body = modal.querySelector('.modal-scroll-body, .modal-body');
    if (body) body.scrollTop = 0;
  }

  function closeProjectModal() {
    const modal = $('projectModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function renderProjectModal() {
    const proj = state.filteredProjects[state.modalProjectIndex];
    if (!proj) return;
    const L = state.lang;
    const loc = proj[L];

    const catEl = $('modalCategory');
    catEl.className = `badge badge-cat cat-${proj.category}`;
    catEl.textContent = loc.categoryLabel;

    const statusEl = $('modalStatus');
    statusEl.className = `badge badge-status status-${proj.status}`;
    statusEl.innerHTML = `<span class="status-dot" aria-hidden="true"></span>${esc(loc.statusLabel)}`;

    $('modalYear').textContent = proj.year;

    $('modalTitle').textContent = loc.title;
    $('modalSubtitle').textContent = loc.subtitle;
    $('modalRole').textContent = proj.role[L];

    $('modalMetrics').innerHTML = (proj.metrics || [])
      .map(
        (m) => `
        <div class="metric-box">
          <div class="metric-val ltr-iso">${esc(m.value)}</div>
          <div class="metric-lbl">${esc(m.label[L])}</div>
        </div>`
      )
      .join('');

    $('modalSummary').textContent = loc.summary;
    $('modalProblem').textContent = loc.problem;
    $('modalArchitecture').innerHTML = (loc.architecture || [])
      .map((a) => `<li>${esc(a)}</li>`)
      .join('');
    $('modalImpact').innerHTML = (loc.impact || [])
      .map((im) => `<li>${esc(im)}</li>`)
      .join('');
    $('modalTech').innerHTML = (proj.tech || [])
      .map(
        (tk) =>
          `<span class="skill-tile ltr-iso"><span class="skill-dot" aria-hidden="true"></span>${esc(tk)}</span>`
      )
      .join('');

    renderModalGallery(proj);
  }

  function renderModalGallery(proj) {
    if (!proj) return;
    const L = state.lang;
    const gallery =
      proj.gallery && proj.gallery.length
        ? proj.gallery
        : [{ src: proj.image, caption: { ar: proj.ar.title, en: proj.en.title } }];

    state.modalGalleryIndex = (state.modalGalleryIndex + gallery.length) % gallery.length;
    const current = gallery[state.modalGalleryIndex];

    $('modalImage').src = current.src;
    $('modalImage').alt = (current.caption && current.caption[L]) || proj[L].title;
    $('modalCaption').textContent = (current.caption && current.caption[L]) || '';

    const multi = gallery.length > 1;
    $('galleryPrevBtn').style.display = multi ? 'inline-flex' : 'none';
    $('galleryNextBtn').style.display = multi ? 'inline-flex' : 'none';

    $('modalThumbnails').innerHTML = multi
      ? gallery
          .map(
            (g, i) => `
            <button type="button" class="gallery-thumb ${i === state.modalGalleryIndex ? 'active' : ''}" data-gidx="${i}" aria-label="${esc((g.caption && g.caption[L]) || `Image ${i + 1}`)}">
              <img src="${esc(g.src)}" alt="${esc((g.caption && g.caption[L]) || '')}" />
            </button>`
          )
          .join('')
      : '';
  }

  function openLightbox() {
    const img = $('modalImage');
    if (!img || !img.src) return;
    $('lightboxImg').src = img.src;
    $('lightboxImg').alt = img.alt;
    $('lightboxCaption').textContent = $('modalCaption').textContent;
    syncVisualViewport();
    const lb = $('lightboxModal');
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    const lb = $('lightboxModal');
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
  }

  // Print-Ready A4 Executive CV Modal
  function syncCvFrameLanguage() {
    const lang = state.lang === 'en' ? 'en' : 'ar';
    const tabBtn = $('openCvTabBtn');
    if (tabBtn) tabBtn.setAttribute('href', `cv.html#${lang}`);

    const frame = $('cvPreviewFrame');
    if (!frame) return;
    const desiredSrc = `cv.html?embed=1#${lang}`;
    if (!frame.dataset.loaded) {
      frame.dataset.loaded = '1';
      frame.src = desiredSrc;
    } else if (frame.contentWindow) {
      try {
        frame.contentWindow.postMessage({ type: 'setLang', lang }, '*');
      } catch (_) {
        frame.src = desiredSrc;
      }
    }
  }

  function renderCvSheet() {
    syncCvFrameLanguage();
  }

  function printEmbeddedCv() {
    const frame = $('cvPreviewFrame');
    if (frame && frame.contentWindow) {
      try {
        frame.contentWindow.focus();
        frame.contentWindow.postMessage({ type: 'print' }, '*');
        return;
      } catch (_) {}
    }
    window.open(`cv.html#${state.lang === 'en' ? 'en' : 'ar'}`, '_blank', 'noopener');
  }

  function openCvModal() {
    syncVisualViewport();
    syncCvFrameLanguage();
    const modal = $('cvModal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeCvModal() {
    const modal = $('cvModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(t('contact.copied')))
        .catch(() => showToast(text));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(t('contact.copied'));
      } catch (_err) {
        showToast(text);
      }
      document.body.removeChild(ta);
    }
  }

  function renderAll() {
    applyStaticI18n();
    renderHero();
    renderAbout();
    renderProjectFilters();
    renderProjects();
    renderCompetencies();
    renderExperience();
    renderSkills();
    renderToolsFilters();
    renderTools();
    renderContact();

    if (state.stage) {
      state.stage.prepareAllItems();
      state.stage.refreshSection(state.activeSectionId);
    }
    requestAnimationFrame(() => justifyPillContainers());
  }

  function bindEvents() {
    const themeBtn = $('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        state.theme = state.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('omd_portfolio_theme', state.theme);
        applyTheme();
      });
    }

    $('langToggleBtn').addEventListener('click', () => {
      state.lang = state.lang === 'ar' ? 'en' : 'ar';
      localStorage.setItem('omd_portfolio_lang', state.lang);
      renderAll();
      if ($('projectModal').classList.contains('open')) renderProjectModal();
      if ($('cvModal').classList.contains('open')) renderCvSheet();
      if (state.activeSectionId === 'about') animateStatCounters();
    });

    [$('openCvBtn'), $('dockCvBtn'), $('heroCvBtn')].forEach((btn) => {
      if (btn) btn.addEventListener('click', openCvModal);
    });

    $('socialRow').addEventListener('click', (e) => {
      if (e.target.closest('#contactCvBtn')) openCvModal();
    });

    $('cvCloseBtn').addEventListener('click', closeCvModal);
    $('printCvBtn').addEventListener('click', printEmbeddedCv);
    $('cvModal').addEventListener('click', (e) => {
      if (e.target === $('cvModal')) closeCvModal();
    });

    // Project Filters & Search
    $('projectFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill[data-cat]');
      if (!btn) return;
      state.projectFilter = btn.dataset.cat;
      renderProjectFilters();
      renderProjects();
    });

    $('projectSearchInput').addEventListener('input', (e) => {
      state.projectQuery = e.target.value;
      renderProjects();
    });

    $('projectsGrid').addEventListener('click', (e) => {
      const card = e.target.closest('.project-card[data-pidx]');
      if (!card) return;
      openProjectModal(parseInt(card.dataset.pidx, 10));
    });

    $('projectsGrid').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('.project-card[data-pidx]');
      if (!card) return;
      e.preventDefault();
      openProjectModal(parseInt(card.dataset.pidx, 10));
    });

    // Project Modal Navigation & Gallery
    $('modalCloseBtn').addEventListener('click', closeProjectModal);
    $('modalPrevBtn').addEventListener('click', () => openProjectModal(state.modalProjectIndex - 1));
    $('modalNextBtn').addEventListener('click', () => openProjectModal(state.modalProjectIndex + 1));
    $('projectModal').addEventListener('click', (e) => {
      if (e.target === $('projectModal')) closeProjectModal();
    });

    $('galleryPrevBtn').addEventListener('click', () => {
      state.modalGalleryIndex -= 1;
      renderModalGallery(state.filteredProjects[state.modalProjectIndex]);
    });
    $('galleryNextBtn').addEventListener('click', () => {
      state.modalGalleryIndex += 1;
      renderModalGallery(state.filteredProjects[state.modalProjectIndex]);
    });
    $('modalThumbnails').addEventListener('click', (e) => {
      const btn = e.target.closest('.gallery-thumb[data-gidx]');
      if (!btn) return;
      state.modalGalleryIndex = parseInt(btn.dataset.gidx, 10);
      renderModalGallery(state.filteredProjects[state.modalProjectIndex]);
    });

    $('zoomImageBtn').addEventListener('click', openLightbox);
    $('modalImage').addEventListener('click', openLightbox);
    $('lightboxCloseBtn').addEventListener('click', closeLightbox);
    $('lightboxModal').addEventListener('click', (e) => {
      if (e.target === $('lightboxModal')) closeLightbox();
    });

    // Tools Filter Bar
    $('toolsFilterBar').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill[data-domain]');
      if (!btn) return;
      state.toolFilter = btn.dataset.domain;
      renderToolsFilters();
      renderTools();
    });

    // Direct Contact Copy Buttons
    $('contactLinksList').addEventListener('click', (e) => {
      const btn = e.target.closest('.copy-btn[data-copy]');
      if (!btn) return;
      copyToClipboard(btn.dataset.copy);
    });

    // Contact Form
    $('contactForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('senderName').value.trim();
      const email = $('senderEmail').value.trim();
      const subject = $('senderSubject').value.trim();
      const message = $('senderMessage').value.trim();
      const fb = $('formFeedback');

      if (!name || !email || !subject || !message) {
        fb.textContent = t('contact.fillAll');
        return;
      }

      const to =
        (state.data && state.data.profile && state.data.profile.email) ||
        'ossamaamostafa@gmail.com';
      const body = `${message}\n\n---\n${name}\n${email}`;
      window.location.href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      fb.textContent = t('contact.openedMail');
      $('contactForm').reset();
    });

    // Global Keyboard Shortcuts for Modals (Esc closes topmost, Left/Right cycles gallery)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ($('lightboxModal').classList.contains('open')) {
          closeLightbox();
        } else if ($('projectModal').classList.contains('open')) {
          closeProjectModal();
        } else if ($('cvModal').classList.contains('open')) {
          closeCvModal();
        }
        return;
      }

      if (
        $('projectModal').classList.contains('open') &&
        !$('lightboxModal').classList.contains('open')
      ) {
        const proj = state.filteredProjects[state.modalProjectIndex];
        if (!proj || !proj.gallery || proj.gallery.length <= 1) return;
        if (e.key === 'ArrowRight') {
          state.modalGalleryIndex += 1;
          renderModalGallery(proj);
        } else if (e.key === 'ArrowLeft') {
          state.modalGalleryIndex -= 1;
          renderModalGallery(proj);
        }
      }
    });
  }

  
  function setupMobileDrawer() {
    const menuBtn = $('mobileMenuBtn');
    const backdrop = $('mobileDockBackdrop');
    const dock = $('sideDock');
    if (!menuBtn || !dock) return;

    const closeDrawer = () => {
      document.body.classList.remove('mobile-dock-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };

    const toggleDrawer = () => {
      const isOpen = document.body.classList.toggle('mobile-dock-open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };

    menuBtn.addEventListener('click', toggleDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    dock.addEventListener('click', (e) => {
      if (e.target.closest('.dock-link, .dock-action-btn')) {
        closeDrawer();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('mobile-dock-open')) {
        closeDrawer();
      }
    });
  }

  async function init() {
    try {
      const res = await fetch('data/portfolio.json', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      state.data = await res.json();

      applyTheme();
      syncVisualViewport();
      window.addEventListener('resize', () => { syncVisualViewport(); justifyPillContainers(); }, { passive: true });
      if (document.fonts && document.fonts.ready) { document.fonts.ready.then(() => justifyPillContainers()); }
      window.addEventListener('orientationchange', syncVisualViewport, { passive: true });
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', syncVisualViewport, { passive: true });
        window.visualViewport.addEventListener('scroll', syncVisualViewport, { passive: true });
      }
      renderAll();
      bindEvents();
    setupMobileDrawer();

      state.stage = new window.GuidedStageEngine({
        onSectionChange(sectionId) {
          state.activeSectionId = sectionId;
          updateHeaderTitle();
          requestAnimationFrame(() => justifyPillContainers(document.getElementById(sectionId)));
          if (sectionId === 'about') {
            animateStatCounters();
          }
        }
      });
    } catch (err) {
      console.error('Portfolio initialization error:', err);
      showToast('Failed to load data/portfolio.json');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
