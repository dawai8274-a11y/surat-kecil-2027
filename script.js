/* =========================================================================
   KONFIGURASI TEKS SURAT
   ========================================================================= */
const CONFIG = {
  slides: [
    { text: 'HALOOOO, PEMILIK NAMA YANG SERING AKU TUNGGU DI NOTIFIKASI!', mood: 'excited' },
    { text: 'cieee, sekarang gantian aku yang kasih kamu pesan.', mood: 'happy' },
    { text: 'jangan cuma baca sekilas, harus sampai habis!', mood: 'shy' },
    { text: 'soalnya ini khusus buat kamu, ga dibagikan ke orang lain. WKWKWK.', mood: 'excited' },
  ],
  slideDurationMs: 2500,
  heroTitle: 'HALOOOO, PEMILIK NAMA YANG SERING AKU TUNGGU DI NOTIFIKASI!',
  introParagraph:
    'cieee, sekarang gantian aku yang kasih kamu pesan. jangan cuma baca sekilas, harus sampai habis! soalnya ini khusus buat kamu, ga dibagikan ke orang lain. WKWKWK.',
  chapters: [
    {
      num: '01',
      title: 'pertama, terima kasih sudah hadir!',
      body: 'makasih udah inget aku dan nyempetin diri buat ngirim ucapan sebelum 2027. kamu mungkin mikir itu cuma pesan biasa, tapi buat aku ga sesederhana itu. aku senang banget bisa dapat ucapan dari kamu. bahkan aku sempat mikir, "kapan ya orang ini ngucapin?" sampai-sampai HP aku cek berkali-kali. akhirnya datang juga, dasar bikin penasaran!',
    },
    {
      num: '02',
      title: 'aku punya banyak doa buat kamu.',
      body: 'semoga tahun depan kamu lebih bahagia, lebih sehat, lebih kuat, dan segala keinginan baikmu bisa tercapai. kalau lagi capek, istirahat. kalau lagi sedih, jangan dipendam sendirian. jangan lupa makan, jangan kebanyakan begadang, dan jangan terlalu keras sama diri sendiri. aku mau kamu baik-baik aja, bukan cuma hari ini, tapi seterusnya.',
    },
    {
      num: '03',
      title: 'boleh minta satu hal?',
      body: 'jangan bosen sama aku, ya. jangan tiba-tiba berubah jadi asing, jangan sengaja menghilang tanpa kabar, dan jangan lupa kalau kamu punya teman virtual yang suka mengganggu kamu lewat chat. aku mungkin ga selalu punya topik menarik, kadang cuma nanya hal random, kadang cerita ga jelas, tapi percayalah aku selalu senang kalau ngobrol sama kamu.',
    },
    {
      num: '04',
      title: 'kalau aku kangen, gimana?',
      body: 'ya aku chat lah, masa harus bikin pengumuman dulu? WKWK. tapi serius, kalau kamu lama ga muncul, aku suka penasaran kamu lagi apa. lagi sibuk, tidur, main, atau memang lupa punya aku? HEHE. pokoknya jangan heran kalau suatu saat aku tiba-tiba muncul cuma buat bilang, "WOI, MASIH HIDUP? KANGEN NIH."',
    },
    {
      num: '05',
      title: 'jangan merasa harus selalu ada.',
      body: 'aku tahu kamu punya kehidupan sendiri, punya kesibukan, punya orang-orang yang juga perlu kamu perhatikan. jadi ga perlu merasa bersalah kalau belum sempat membalas pesanku. aku ga mau jadi beban buat kamu. cukup kabari aku kalau sudah ada waktu. aku juga akan tetap senang menyambut cerita-cerita kamu.',
    },
    {
      num: '06',
      title: 'mari berteman lebih lama lagi!',
      body: 'target kita bukan cuma sampai pergantian tahun, tapi semoga sampai bertahun-tahun berikutnya. semoga nanti kita masih bisa saling mengucapkan selamat tahun baru, masih saling mengirim cerita ga penting, dan masih bisa tertawa karena hal-hal receh. siapa tahu suatu hari nanti kita benar-benar bisa bertemu dan akhirnya tahu bagaimana rasanya ngobrol tanpa perantara layar.',
    },
  ],
  specialQuote:
    '"di antara banyaknya orang yang bisa aku ajak bicara, aku senang karena salah satunya adalah kamu. aku ga tahu bagaimana awalnya sampai kita bisa sedekat ini, tapi aku tahu kalau sekarang aku sudah terbiasa dengan kehadiranmu. terbiasa mencari namamu, menunggu kabarmu, dan menyimpan cerita-cerita kecil yang ingin aku bagikan kepadamu. terima kasih sudah menjadi bagian kecil yang punya arti besar dalam hari-hariku. jangan pergi dulu, ya? aku belum selesai punya cerita sama kamu."',
  secretText:
    'EHHH, KOK DIPENCET? WKWKWK. yaudah, aku kasih tahu rahasia: kamu juga salah satu orang yang paling aku senangi kehadirannya. jangan geer, tapi kalau mau geer juga ga apa-apa. 😭',
  disclaimerP1:
    'ini bukan surat cinta, bukan kode-kodean, dan bukan pengajuan hubungan apa pun. ini cuma bentuk kasih sayang dari teman virtual yang agak susah kalau disuruh biasa aja. maaf kalau terlalu banyak kata-kata manis, soalnya kalau buat kamu kayaknya satu paragraf aja ga cukup.',
  disclaimerP2:
    'satu pesan terakhir: jangan jadi orang asing, ya. aku masih mau kenal kamu besok, lusa, tahun depan, dan seterusnya.',
  disclaimerSign: 'from your clingy virtual friend, with lots of love. ♡',
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* =========================================================================
   1. WARM SUNLIT DUST MOTES & PRESSED-PETAL CONFETTI CANVAS
   ========================================================================= */
class DeskAtmosphere {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.motes = [];
    this.petals = [];
    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.resize();
    this.seedMotes();
    window.addEventListener('resize', () => this.resize());

    if (!prefersReducedMotion) {
      requestAnimationFrame((t) => this.loop(t));
    }
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  seedMotes() {
    const count = 24;
    this.motes = Array.from({ length: count }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      r: Math.random() * 2.2 + 0.9,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -(Math.random() * 0.16 + 0.05),
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.26 + 0.1,
    }));
  }

  burstPetals(x, y, count = 30) {
    if (prefersReducedMotion) return;
    const palette = ['#c95b6c', '#dfa0a9', '#d2ab74', '#e8c4b8', '#9e3848'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = 1.8 + Math.random() * 4.6;
      this.petals.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.8,
        size: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: 0.011 + Math.random() * 0.01,
        gravity: 0.06,
      });
    }
  }

  loop(now) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    for (const m of this.motes) {
      m.x += m.vx + Math.sin(now * 0.0005 + m.phase) * 0.08;
      m.y += m.vy;
      if (m.y < -10) {
        m.y = this.height + 10;
        m.x = Math.random() * this.width;
      }
      if (m.x < -10) m.x = this.width + 10;
      if (m.x > this.width + 10) m.x = -10;

      ctx.globalAlpha = m.alpha;
      ctx.fillStyle = '#c9a67a';
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = this.petals.length - 1; i >= 0; i--) {
      const p = this.petals[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.985;
      p.rot += p.vRot;
      p.life -= p.decay;

      if (p.life <= 0) {
        this.petals.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.life * 0.9;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame((t) => this.loop(t));
  }
}

/* =========================================================================
   2. GENTLE MUSIC-BOX SYNTH (WEB AUDIO API)
   ========================================================================= */
class MusicBox {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.step = 0;
    this.notes = [
      349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
      329.63, 392.0, 493.88, 659.25, 493.88, 392.0,
      293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
      261.63, 329.63, 392.0, 523.25, 392.0, 329.63,
    ];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playNote(freq) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(0.06, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.6);
    overtone.stop(now + 1.6);
  }

  start() {
    if (this.isPlaying) return;
    this.ensureContext();
    if (!this.ctx) return;
    this.isPlaying = true;
    this.tick();
  }

  tick() {
    if (!this.isPlaying) return;
    this.playNote(this.notes[this.step % this.notes.length]);
    this.step += 1;
    this.timer = setTimeout(() => this.tick(), 660);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  toggle() {
    if (this.isPlaying) this.stop();
    else this.start();
    return this.isPlaying;
  }
}

/* =========================================================================
   3. INTERACTIVE 3D POINTER TILT HELPER
   ========================================================================= */
function attach3DTilt(targetEl, maxDeg = 10, defaultRx = 0, defaultRy = 0) {
  if (prefersReducedMotion || !targetEl) return;
  targetEl.style.setProperty('--rx', `${defaultRx}deg`);
  targetEl.style.setProperty('--ry', `${defaultRy}deg`);

  const onMove = (e) => {
    const rect = targetEl.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-y * maxDeg * 2).toFixed(2);
    const ry = (x * maxDeg * 2).toFixed(2);
    targetEl.style.setProperty('--rx', `${rx}deg`);
    targetEl.style.setProperty('--ry', `${ry}deg`);
  };

  const onLeave = () => {
    targetEl.style.setProperty('--rx', `${defaultRx}deg`);
    targetEl.style.setProperty('--ry', `${defaultRy}deg`);
  };

  targetEl.addEventListener('pointermove', onMove);
  targetEl.addEventListener('pointerleave', onLeave);
}

/* =========================================================================
   4. MAIN 3D EDITORIAL & BRISK TYPEWRITER CONTROLLER
   ========================================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const desk = new DeskAtmosphere(document.getElementById('desk-canvas'));
  const musicBox = new MusicBox();

  const stage = document.getElementById('stage');
  const musicToggle = document.getElementById('music-toggle');
  const readProgress = document.querySelector('.read-progress');
  const readProgressBar = document.getElementById('read-progress-bar');

  const envelopeStage = document.getElementById('envelope-stage');
  const envBtn = document.getElementById('env');
  const env3d = document.getElementById('envelope-3d');

  const slidesStage = document.getElementById('slides-stage');
  const slip3d = document.getElementById('slip-3d');
  const mascot = document.getElementById('mascot');
  const slideCounter = document.getElementById('slide-counter');
  const slideEl = document.getElementById('slide');
  const barEl = document.getElementById('bar');
  const fillEl = document.getElementById('fill');
  const skipSlideBtn = document.getElementById('skip-slide');

  const letterStage = document.getElementById('letter-stage');
  const letterHeroTitle = document.getElementById('letter-hero-title');
  const letterIntroEl = document.getElementById('letter-intro');
  const letterSectionsEl = document.getElementById('letter-sections');
  const quoteCard = document.getElementById('quote-card');
  const specialQuoteTextEl = document.getElementById('special-quote-text');
  const secretCard = document.getElementById('secret-card');
  const secretBtn = document.getElementById('secret-btn');
  const secretReveal = document.getElementById('secret-reveal');
  const secretRevealText = document.getElementById('secret-reveal-text');
  const disclaimerCard = document.getElementById('disclaimer-card');
  const disclaimerP1 = document.getElementById('disclaimer-p1');
  const disclaimerP2 = document.getElementById('disclaimer-p2');
  const disclaimerSign = document.getElementById('disclaimer-sign');
  const footerActions = document.getElementById('letter-footer-actions');
  const readStampBtn = document.getElementById('read-stamp-btn');
  const readStampLabel = document.getElementById('read-stamp-label');
  const replayBtn = document.getElementById('replay');
  const skipTypingBtn = document.getElementById('skip-typing-btn');

  // Attach tactile 3D tilt to Envelope & Intro Slip
  attach3DTilt(env3d, 11, 6, -4);
  attach3DTilt(slip3d, 7, 2, -1);

  let slideIndex = 0;
  let slideTimer = null;
  let isOpening = false;
  let typingRunId = 0;
  let skipRequested = false;

  // Reading Progress Hairline
  function updateReadProgress() {
    if (letterStage.hidden) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 100;
    readProgressBar.style.width = `${pct}%`;
  }
  window.addEventListener('scroll', updateReadProgress, { passive: true });

  // Music Toggle
  function syncMusicButton() {
    musicToggle.setAttribute('aria-pressed', String(musicBox.isPlaying));
  }

  musicToggle.addEventListener('click', () => {
    musicBox.toggle();
    syncMusicButton();
  });

  // Gentle opening petal flourish when page loads
  setTimeout(() => {
    desk.burstPetals(window.innerWidth / 2, window.innerHeight * 0.36, 16);
  }, 450);

  // Stage 1 -> Stage 2: Open 3D Envelope
  envBtn.addEventListener('click', () => {
    if (isOpening) return;
    isOpening = true;

    const rect = envBtn.getBoundingClientRect();
    desk.burstPetals(rect.left + rect.width / 2, rect.top + rect.height * 0.42, 34);

    if (!musicBox.isPlaying) {
      musicBox.start();
      syncMusicButton();
    }

    envBtn.classList.add('is-opening');

    setTimeout(() => {
      envelopeStage.classList.add('is-leaving');
    }, 580);

    setTimeout(() => {
      envelopeStage.hidden = true;
      slidesStage.hidden = false;
      startSlides();
    }, 1040);
  });

  // Stage 2: 4 Intro Slides
  function startSlides() {
    clearSlideTimer();
    typingRunId += 1;
    skipTypingBtn.hidden = true;
    stage.classList.remove('is-reading');
    readProgress.classList.remove('is-visible');
    letterStage.hidden = true;
    slidesStage.hidden = false;
    slideIndex = 0;
    resetInteractiveStates();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showCurrentSlide();
  }

  function showCurrentSlide() {
    if (slideIndex >= CONFIG.slides.length) {
      openLetterSheet();
      return;
    }

    const current = CONFIG.slides[slideIndex];
    mascot.dataset.mood = current.mood || 'happy';
    const total = CONFIG.slides.length;
    slideCounter.textContent = `${String(slideIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

    slideEl.classList.remove('is-entering');
    void slideEl.offsetWidth;
    slideEl.textContent = current.text;
    slideEl.classList.add('is-entering');

    barEl.setAttribute('aria-valuenow', String(Math.round(((slideIndex + 1) / total) * 100)));

    fillEl.style.transition = 'none';
    fillEl.style.width = '0%';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        fillEl.style.transition = `width ${CONFIG.slideDurationMs - 140}ms linear`;
        fillEl.style.width = '100%';
      });
    });

    slideTimer = setTimeout(() => {
      slideIndex += 1;
      showCurrentSlide();
    }, CONFIG.slideDurationMs);
  }

  skipSlideBtn.addEventListener('click', () => {
    clearSlideTimer();
    slideIndex += 1;
    showCurrentSlide();
  });

  // Brisk Typewriter Engine (lumayan cepat + bisa langsung skip)
  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function typeText(el, text, runId, charsPerTick = 2, tickMs = 15) {
    return new Promise((resolve) => {
      if (prefersReducedMotion || skipRequested || runId !== typingRunId) {
        el.textContent = text;
        resolve();
        return;
      }

      el.innerHTML = '';
      const textNode = document.createTextNode('');
      const cursor = document.createElement('span');
      cursor.className = 'typing-cursor';
      cursor.setAttribute('aria-hidden', 'true');
      el.appendChild(textNode);
      el.appendChild(cursor);

      let idx = 0;
      const timer = setInterval(() => {
        if (runId !== typingRunId) {
          clearInterval(timer);
          resolve();
          return;
        }
        if (skipRequested) {
          clearInterval(timer);
          cursor.remove();
          el.textContent = text;
          resolve();
          return;
        }

        idx = Math.min(text.length, idx + charsPerTick);
        textNode.nodeValue = text.slice(0, idx);

        if (idx >= text.length) {
          clearInterval(timer);
          cursor.remove();
          resolve();
        }
      }, tickMs);
    });
  }

  // Stage 3: 3D Unfolding Letter + Brisk Sequential Typewriter
  async function openLetterSheet() {
    clearSlideTimer();
    const runId = ++typingRunId;
    skipRequested = false;

    slidesStage.hidden = true;
    letterStage.hidden = false;
    stage.classList.add('is-reading');
    readProgress.classList.add('is-visible');
    skipTypingBtn.hidden = prefersReducedMotion;

    // Reset letter DOM
    letterHeroTitle.textContent = '';
    letterIntroEl.textContent = '';
    letterSectionsEl.innerHTML = '';
    quoteCard.hidden = true;
    specialQuoteTextEl.textContent = '';
    secretCard.hidden = true;
    disclaimerCard.hidden = true;
    disclaimerP1.textContent = '';
    disclaimerP2.textContent = '';
    disclaimerSign.textContent = '';
    footerActions.hidden = true;
    resetInteractiveStates();

    window.scrollTo({ top: 0, behavior: 'smooth' });
    await wait(240);
    if (runId !== typingRunId) return;

    // 1. Hero Title & Intro Paragraph (brisk typing)
    await typeText(letterHeroTitle, CONFIG.heroTitle, runId, 2, 16);
    if (runId !== typingRunId) return;

    await typeText(letterIntroEl, CONFIG.introParagraph, runId, 3, 15);
    if (runId !== typingRunId) return;

    // 2. 01 - 06 Chapters (each pops in 3D then types briskly)
    for (const item of CONFIG.chapters) {
      if (runId !== typingRunId) return;

      const section = document.createElement('section');
      section.className = 'chapter';

      const num = document.createElement('div');
      num.className = 'chapter__num';
      num.textContent = `${item.num}.`;

      const content = document.createElement('div');
      content.className = 'chapter__content';

      const title = document.createElement('h2');
      title.className = 'chapter__title';

      const body = document.createElement('p');
      body.className = 'chapter__body';

      content.appendChild(title);
      content.appendChild(body);
      section.appendChild(num);
      section.appendChild(content);
      letterSectionsEl.appendChild(section);

      await typeText(title, item.title, runId, 2, 14);
      if (runId !== typingRunId) return;

      await typeText(body, item.body, runId, 4, 14);
      if (runId !== typingRunId) return;

      if (!skipRequested) await wait(90);
      updateReadProgress();
    }

    // 3. Special Quote Card
    if (runId !== typingRunId) return;
    quoteCard.hidden = false;
    await typeText(specialQuoteTextEl, CONFIG.specialQuote, runId, 4, 14);
    if (runId !== typingRunId) return;

    // 4. Interactive Secret Button Card
    secretCard.hidden = false;
    if (!skipRequested) await wait(160);
    if (runId !== typingRunId) return;

    // 5. Little Disclaimer & Sign-off
    disclaimerCard.hidden = false;
    await typeText(disclaimerP1, CONFIG.disclaimerP1, runId, 4, 14);
    if (runId !== typingRunId) return;

    await typeText(disclaimerP2, CONFIG.disclaimerP2, runId, 3, 14);
    if (runId !== typingRunId) return;

    await typeText(disclaimerSign, CONFIG.disclaimerSign, runId, 2, 16);
    if (runId !== typingRunId) return;

    footerActions.hidden = false;
    skipTypingBtn.hidden = true;
    updateReadProgress();
  }

  // Skip Typing Immediately
  skipTypingBtn.addEventListener('click', () => {
    skipRequested = true;
    skipTypingBtn.hidden = true;
  });

  // Interactive 3D Origami Secret Button
  function resetInteractiveStates() {
    secretReveal.hidden = true;
    secretRevealText.textContent = '';
    secretBtn.classList.remove('is-opened');
    secretBtn.setAttribute('aria-expanded', 'false');
    readStampBtn.classList.remove('is-stamped');
    readStampLabel.textContent = 'Sudah Dibaca Sampai Habis';
  }

  secretBtn.addEventListener('click', () => {
    const rect = secretBtn.getBoundingClientRect();
    desk.burstPetals(rect.left + rect.width / 2, rect.top + rect.height / 2, 38);

    if (secretReveal.hidden) {
      secretReveal.hidden = false;
      secretBtn.classList.add('is-opened');
      secretBtn.setAttribute('aria-expanded', 'true');
      // Type the secret text briskly too!
      const secretRun = typingRunId;
      const prevSkip = skipRequested;
      skipRequested = false;
      typeText(secretRevealText, CONFIG.secretText, secretRun, 2, 16).then(() => {
        skipRequested = prevSkip;
      });
    }
  });

  // Subtle Ending Stamp Interaction
  readStampBtn.addEventListener('click', () => {
    const rect = readStampBtn.getBoundingClientRect();
    desk.burstPetals(rect.left + rect.width / 2, rect.top + rect.height / 2, 30);
    readStampBtn.classList.add('is-stamped');
    readStampLabel.textContent = 'Makasih udah baca sampai habis ♡';
  });

  // Replay from intro slides
  replayBtn.addEventListener('click', () => {
    startSlides();
  });

  function clearSlideTimer() {
    if (slideTimer) {
      clearTimeout(slideTimer);
      slideTimer = null;
    }
  }
});
