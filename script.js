(() => {
  // 0. Mobile menu drawer toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  menuBtn?.addEventListener('click', () => {
    if (!mobileDrawer) return;
    const isOpen = !mobileDrawer.classList.contains('hidden');
    mobileDrawer.classList.toggle('hidden', isOpen);
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.add('hidden');
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // 1. Hero screenshot switcher
  const activeShot = document.getElementById('hero-active-shot');
  const shotTabs = document.querySelectorAll('.shot-tab');

  shotTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-shot');
      if (!target || !activeShot) return;
      activeShot.src = target;
      shotTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // 2. Screenshot lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.add('hidden');
    if (lightboxImg) lightboxImg.removeAttribute('src');
  };

  document.querySelectorAll('.shot-card').forEach((card) => {
    card.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = card.getAttribute('data-full') || '';
      lightboxCaption.textContent = card.getAttribute('data-caption') || '';
      lightbox.classList.remove('hidden');
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // 3. Interactive 3-question warmup quiz (inspired by the in-game screenshots)
  const QUESTIONS = [
    {
      clue: 'Clue: Dinamo Zagreb (2003) → Tottenham (2008) → Real Madrid (2012) · Oldest Ballon d’Or winner',
      question: 'Guess the Transfers: Who is this legendary midfielder?',
      options: ['Luka Modrić', 'Ivan Rakitić', 'Mateo Kovačić', 'Toni Kroos'],
      answer: 0,
    },
    {
      clue: 'Clue: Most capped Italian player · World Cup champion goalkeeper',
      question: 'Guess the Legend: Who is shown in the classic Italy puzzle?',
      options: ['Fabio Cannavaro', 'Gianluigi Buffon', 'Andrea Pirlo', 'Paolo Maldini'],
      answer: 1,
    },
    {
      clue: 'Clue: Famous La Masia academy · 2025-26 XI (4-3-3)',
      question: 'Guess the Club Logo: Which European giant is famous for La Masia?',
      options: ['Real Madrid', 'Atlético Madrid', 'FC Barcelona', 'Sevilla FC'],
      answer: 2,
    },
  ];

  let idx = 0;
  let score = 0;
  let locked = false;

  const stage = document.getElementById('quiz-stage');
  const done = document.getElementById('quiz-done');
  const progressEl = document.getElementById('quiz-progress');
  const scoreEl = document.getElementById('quiz-score');
  const clueEl = document.getElementById('quiz-clue');
  const questionEl = document.getElementById('quiz-question');
  const optionsEl = document.getElementById('quiz-options');
  const feedbackEl = document.getElementById('quiz-feedback');
  const finalScoreEl = document.getElementById('quiz-final-score');
  const restartBtn = document.getElementById('quiz-restart');

  const renderQuestion = () => {
    if (!stage || !done || !progressEl || !scoreEl || !clueEl || !questionEl || !optionsEl || !feedbackEl) return;
    if (idx >= QUESTIONS.length) {
      stage.classList.add('hidden');
      done.classList.remove('hidden');
      if (finalScoreEl) finalScoreEl.textContent = `You scored ${score}/${QUESTIONS.length}!`;
      return;
    }

    locked = false;
    const item = QUESTIONS[idx];
    progressEl.textContent = `Question ${idx + 1} of ${QUESTIONS.length}`;
    scoreEl.textContent = `Score: ${score}`;
    clueEl.textContent = item.clue;
    questionEl.textContent = item.question;
    feedbackEl.textContent = '';
    optionsEl.innerHTML = '';

    item.options.forEach((label, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.textContent = label;
      btn.addEventListener('click', () => handleAnswer(optIdx, btn));
      optionsEl.appendChild(btn);
    });
  };

  const handleAnswer = (chosen, chosenBtn) => {
    if (locked) return;
    locked = true;
    const item = QUESTIONS[idx];
    const buttons = optionsEl?.querySelectorAll('.quiz-opt') || [];
    buttons.forEach((b) => (b.disabled = true));

    if (chosen === item.answer) {
      score += 1;
      chosenBtn.classList.add('correct');
      if (feedbackEl) feedbackEl.textContent = 'Goal! Correct answer.';
    } else {
      chosenBtn.classList.add('wrong');
      buttons[item.answer]?.classList.add('correct');
      if (feedbackEl) feedbackEl.textContent = `Close! The answer is ${item.options[item.answer]}.`;
    }

    if (scoreEl) scoreEl.textContent = `Score: ${score}`;
    setTimeout(() => {
      idx += 1;
      renderQuestion();
    }, 1050);
  };

  restartBtn?.addEventListener('click', () => {
    idx = 0;
    score = 0;
    stage?.classList.remove('hidden');
    done?.classList.add('hidden');
    renderQuestion();
  });

  renderQuestion();
})();
