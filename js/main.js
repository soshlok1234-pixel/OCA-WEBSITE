(() => {
  const menuBtn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  menuBtn?.addEventListener('click', () => {
    const open = nav?.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(Boolean(open)));
  });

  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  }));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll('.quiz-options button').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.quiz-options button').forEach(b => b.disabled = true);
      button.classList.add(button.dataset.answer);
      const feedback = document.getElementById('quizFeedback');
      if (feedback) feedback.textContent = button.dataset.answer === 'correct'
        ? 'Correct. The NDA examination is conducted by UPSC.'
        : 'Not quite. The correct answer is the Union Public Service Commission (UPSC).';
    });
  });

  const enquiryForm = document.getElementById('enquiryForm');
  enquiryForm?.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(enquiryForm);
    const message = [
      'Hello OCA, I would like to enquire about admission.',
      `Name: ${data.get('name') || ''}`,
      `Phone: ${data.get('phone') || ''}`,
      `Programme: ${data.get('course') || ''}`,
      `Message: ${data.get('message') || 'Please share course details.'}`
    ].join('\n');
    window.open(`https://wa.me/918446650474?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });
})();