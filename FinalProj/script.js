class ThemeManager {
  constructor(toggleSelector) {
    this.toggle = document.querySelector(toggleSelector);
    this.mode = localStorage.getItem('portfolioTheme') || 'dark';
    this.applyTheme();
    this.toggle.addEventListener('click', () => this.toggleTheme());
  }

  applyTheme() {
    document.body.classList.toggle('light', this.mode === 'light');
    this.toggle.textContent = this.mode === 'light' ? '🌙' : '☀️';
  }

  toggleTheme() {
    this.mode = this.mode === 'dark' ? 'light' : 'dark';
    localStorage.setItem('portfolioTheme', this.mode);
    this.applyTheme();
  }
}

class NavigationManager {
  constructor(mobileSelector, navSelector) {
    this.mobileToggle = document.querySelector(mobileSelector);
    this.navigation = document.querySelector(navSelector);
    this.bindEvents();
  }

  bindEvents() {
    this.mobileToggle.addEventListener('click', () => this.navigation.classList.toggle('show'));
    this.navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', (event) => this.handleNavClick(event, link));
    });
  }

  handleNavClick(event, link) {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    if (!targetId.startsWith('#')) {
      return;
    }
    const target = document.querySelector(targetId);
    if (target) {
      const offset = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
    this.navigation.classList.remove('show');
  }
}

class ContactFormManager {
  constructor(formSelector, feedbackSelector) {
    this.form = document.querySelector(formSelector);
    this.feedback = document.querySelector(feedbackSelector);
    this.form.addEventListener('submit', (event) => this.handleSubmit(event));
  }

  handleSubmit(event) {
    event.preventDefault();
    const name = this.form.querySelector('#name').value.trim();
    const email = this.form.querySelector('#email').value.trim();
    const subject = this.form.querySelector('#subject').value.trim();
    const message = this.form.querySelector('#message').value.trim();

    if (!name || !email || !subject || !message) {
      this.showFeedback('Please fill all fields before sending.');
      return;
    }

    this.form.reset();
    this.showFeedback('Message sent successfully. Thank you for reaching out!');
  }

  showFeedback(text) {
    this.feedback.textContent = text;
    setTimeout(() => {
      this.feedback.textContent = '';
    }, 4500);
  }
}

class ScrollRevealManager {
  constructor() {
    this.elements = Array.from(document.querySelectorAll('.section, .project-card, .skill-card, .education-card, .stat-card, .certificate-card, .contact-card'));
    this.setup();
  }

  setup() {
    if (!('IntersectionObserver' in window)) {
      this.elements.forEach((el) => el.classList.add('reveal-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });

    this.elements.forEach((element) => observer.observe(element));
  }
}

class NameAnimationManager {
  constructor(nameSelector, aliasSelector) {
    this.nameElement = document.querySelector(nameSelector);
    this.aliasElement = document.querySelector(aliasSelector);
    this.names = ['Jedidiah Flores', 'Flores, Jedidiah'];
    this.currentIndex = 0;
    this.currentText = '';
    this.isDeleting = false;
    this.typingSpeed = 80;
    this.pauseDelay = 2000;
    this.startTyping();
    this.startAliasPulse();
  }

  startTyping() {
    const fullText = this.names[this.currentIndex];
    if (!this.isDeleting) {
      this.currentText = fullText.slice(0, this.currentText.length + 1);
    } else {
      this.currentText = fullText.slice(0, this.currentText.length - 1);
    }

    this.nameElement.textContent = this.currentText;
    let delay = this.typingSpeed;

    if (!this.isDeleting && this.currentText === fullText) {
      delay = this.pauseDelay;
      this.isDeleting = true;
    } else if (this.isDeleting && this.currentText === '') {
      this.isDeleting = false;
      this.currentIndex = (this.currentIndex + 1) % this.names.length;
      delay = 700;
    }

    setTimeout(() => this.startTyping(), delay);
  }

  startAliasPulse() {
    if (!this.aliasElement) {
      return;
    }
    setInterval(() => {
      this.aliasElement.classList.add('alias-highlight');
      setTimeout(() => {
        this.aliasElement.classList.remove('alias-highlight');
      }, 900);
    }, 3400);
  }
}

class PortfolioApp {
  constructor() {
    this.themeManager = new ThemeManager('.theme-switch');
    this.navigationManager = new NavigationManager('.mobile-toggle', '.navigation');
    this.contactFormManager = new ContactFormManager('#contactForm', '#formFeedback');
    this.scrollRevealManager = new ScrollRevealManager();
    this.nameAnimationManager = new NameAnimationManager('#heroName', '#heroAlias');
    this.setInitialAnchorOffsets();
  }

  setInitialAnchorOffsets() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');
        if (targetId.length > 1) {
          const target = document.querySelector(targetId);
          if (target) {
            event.preventDefault();
            const offset = target.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top: offset, behavior: 'smooth' });
          }
        }
      });
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new PortfolioApp();
});
