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

  // 3. اختبار إحماء تفاعلي من 3 أسئلة (مستوحى من لقطات اللعبة)
  const QUESTIONS = [
    {
      clue: 'تلميح: دينامو زغرب (2003) ← توتنهام (2008) ← ريال مدريد (2012) · أكبر فائز بالكرة الذهبية',
      question: 'خمّن الانتقالات: من هو لاعب الوسط الأسطوري في هذه المسيرة؟',
      options: ['لوكا مودريتش', 'إيفان راكيتيتش', 'ماتيو كوفاسيتش', 'توني كروس'],
      answer: 0,
    },
    {
      clue: 'تلميح: أكثر لاعب مشاركة مع منتخب إيطاليا · حارس مرمى متوّج بكأس العالم',
      question: 'خمّن الأسطورة: من هو الحارس الإيطالي الأيقوني؟',
      options: ['فابيو كانافارو', 'جانلويجي بوفون', 'أندريا بيرلو', 'باولو مالديني'],
      answer: 1,
    },
    {
      clue: 'تلميح: أكاديمية لا ماسيا الشهيرة · تشكيلة 4-3-3 لموسم 2025-26',
      question: 'خمّن شعار النادي: أي نادٍ أوروبي عريق يشتهر بأكاديمية لا ماسيا؟',
      options: ['ريال مدريد', 'أتلتيكو مدريد', 'نادي برشلونة', 'إشبيلية'],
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
      if (finalScoreEl) finalScoreEl.textContent = `نتيجتك: ${score} من ${QUESTIONS.length}!`;
      return;
    }

    locked = false;
    const item = QUESTIONS[idx];
    progressEl.textContent = `السؤال ${idx + 1} من ${QUESTIONS.length}`;
    scoreEl.textContent = `النتيجة: ${score}`;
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
      if (feedbackEl) feedbackEl.textContent = 'هدف! إجابة صحيحة.';
    } else {
      chosenBtn.classList.add('wrong');
      buttons[item.answer]?.classList.add('correct');
      if (feedbackEl) feedbackEl.textContent = `قريب جداً! الإجابة الصحيحة هي: ${item.options[item.answer]}.`;
    }

    if (scoreEl) scoreEl.textContent = `النتيجة: ${score}`;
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
