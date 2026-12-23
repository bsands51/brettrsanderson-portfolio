const layerContent = {
  direction: {

    label: '01 / Direction',
    title: 'Strategy starts with human direction.',
    copy: 'Business objectives, market realities, and commercial priorities establish what the GTM system needs to accomplish. Human judgment sets the direction; AI helps accelerate the work that follows.',
    example: 'Clear priorities, defined objectives, and a focused direction for GTM execution.'
  },
  foundation: {

    label: '02 / Context',
    title: 'Strategic context creates consistency.',
    copy: 'A defined foundation keeps the work anchored to the right positioning, voice, priorities, and standards. AI can accelerate execution because the strategic direction is already clear.',
    example: 'Consistent positioning, approved messaging, and a reliable source of strategic knowledge.'
  },
  execution: {

    label: '03 / Workflows',
    title: 'Connected workflows turn strategy into useful work.',
    copy: 'Repeatable workflows connect different GTM needs, from seller readiness and content development to research and operational follow-through. Each workflow builds on the same strategic foundation rather than operating as a disconnected task.',
    example: 'Repeatable processes for sales enablement, content, research, and GTM operations.'
  },
  activation: {

    label: '04 / Activation',
    title: 'The output has to work in the real world.',
    copy: 'The measure is not how much content gets generated. It is whether teams can use the work, tell a consistent story, respond to buyers, and move opportunities forward.',
    example: 'Usable sales tools, consistent market-facing content, and execution tied to business priorities.'
  }
};

const systemNodes = [...document.querySelectorAll('.system-node')];
const connectors = [...document.querySelectorAll('.system-flow .flow-connector')];
const detail = document.querySelector('.system-detail');
let detailAnimation;

const mobileSystem = matchMedia('(max-width: 760px)');
const systemRail = document.querySelector('.system-rail');

function positionStageDetail(index) {
  if (!detail || !systemNodes[index]) return;

  if (mobileSystem.matches) {
    systemNodes[index].after(detail);
  } else if (systemRail) {
    systemRail.after(detail);
  }
}

mobileSystem.addEventListener('change', () => {
  const index = systemNodes.findIndex(
    node => node.classList.contains('active')
  );

  positionStageDetail(Math.max(0, index));
});
function selectStage(index, animate = true) {
  const node = systemNodes[index];
  const content = layerContent[node?.dataset.layer];
  if (!content || !detail) return;
  systemNodes.forEach((item, i) => {
    item.classList.toggle('active', i === index);
    item.setAttribute('aria-pressed', String(i === index));
  });
  connectors.forEach((connector, i) => connector.classList.toggle('traversed', i < index));
  const railProgress = document.querySelector('#rail-progress');
  if (railProgress) railProgress.style.width = `${(index / Math.max(1, systemNodes.length - 1)) * 100}%`;
  document.querySelectorAll('.rail-point').forEach((point, i) => { point.classList.toggle('is-current', i === index); point.classList.toggle('is-past', i < index); });
  document.querySelector('#stage-current').textContent = String(index + 1).padStart(2, '0');
  detail.querySelector('.detail-label').textContent = content.label;
  detail.querySelector('#detail-title').textContent = content.title;
  detail.querySelector('#detail-copy').textContent = content.copy;
  detail.querySelector('#detail-example').textContent = content.example;
   detailAnimation?.cancel();
  positionStageDetail(index);

  if (animate && mobileSystem.matches) {
    requestAnimationFrame(() => {
      node.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
        block: 'start'
      });
    });
  }
  if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches && detail.animate) {
    detailAnimation = detail.animate([{opacity:.55, transform:'translateY(5px)'},{opacity:1, transform:'translateY(0)'}], {duration:260,easing:'cubic-bezier(.2,.75,.25,1)'});
  }
}
systemNodes.forEach((node, index) => {
  node.addEventListener('click', () => { if (!node.classList.contains('active')) selectStage(index); });
  node.addEventListener('keydown', event => {
    const offsets = {ArrowRight:1, ArrowDown:1, ArrowLeft:-1, ArrowUp:-1};
    if (!(event.key in offsets) && !['Home','End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? systemNodes.length-1 : (index + offsets[event.key] + systemNodes.length) % systemNodes.length;
    systemNodes[next].focus();
    selectStage(next);
  });
});
if (systemNodes.length) selectStage(0, false);
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-header nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute(
      'aria-label',
      open ? 'Close navigation' : 'Open navigation'
    );
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const year = document.querySelector('#year');
if (year) {
  year.textContent = new Date().getFullYear();
}

// Progressive enhancement: content remains visible even if JavaScript fails.
const revealItems = document.querySelectorAll('.reveal:not(.hero-copy):not(.hero-art):not(.approach-card)');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const item = entry.target;
      if (item.animate && !item.contains(document.activeElement)) {
        const stagger = item.matches('.work-item') ? [...item.parentElement.children].indexOf(item) * 55 : 0;
        item.animate([{opacity:.65, translate:'0 10px'}, {opacity:1, translate:'0 0'}], {duration:420, delay:stagger, easing:'cubic-bezier(.2,.75,.25,1)'});
      }
      observer.unobserve(item);
    });
  }, {threshold:0.08});
  revealItems.forEach(item => observer.observe(item));
}

// Pause ambient motion on demand and while the illustration is off screen.
const orbitalArt = document.querySelector('.hero-art');
const motionToggle = document.querySelector('.motion-toggle');
if (orbitalArt && motionToggle) {
  let paused = false;
  let inView = true;
  const syncMotion = () => orbitalArt.classList.toggle('motion-paused', paused || !inView || document.hidden);
  motionToggle.addEventListener('click', () => {
    paused = !paused;
    motionToggle.setAttribute('aria-pressed', String(paused));
    motionToggle.setAttribute('aria-label', paused ? 'Resume orbital animation' : 'Pause orbital animation');
    motionToggle.textContent = paused ? '▶' : 'Ⅱ';
    syncMotion();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; syncMotion(); }).observe(orbitalArt);
  }
  document.addEventListener('visibilitychange', syncMotion);
}
// Copy email address to clipboard; Email remains an independent mailto link.
const copyEmailButton = document.querySelector('.copy-email');
if (copyEmailButton) {
  const label = copyEmailButton.querySelector('.copy-email-label');
  const status = copyEmailButton.parentElement.querySelector('.copy-email-status');
  let copyReset;
  copyEmailButton.addEventListener('click', async () => {
    const email = 'brettrsanderson@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      clearTimeout(copyReset);
      if (label) label.textContent = 'Copied!';
      else copyEmailButton.textContent = 'Copied!';
      if (status) status.textContent = 'Email address copied.';
      copyEmailButton.classList.add('is-copied');
      copyReset = setTimeout(() => {
        if (label) label.textContent = 'Copy';
        else copyEmailButton.textContent = 'Copy email address';
        if (status) status.textContent = '';
        copyEmailButton.classList.remove('is-copied');
      }, 2000);
    } catch {
      window.prompt('Copy my email address:', email);
    }
  });
}
// Shared approach and consulting: coordinated scroll and hover icon animations
(() => {
  const cardSelector = '#approach .approach-card, .consulting-service';
  const items = [...document.querySelectorAll(cardSelector)]
    .map(card => ({
      card,
      icon: card.querySelector('.card-icon, .consulting-service-icon'),
      played: false,
      pending: null,
      finish: null
    }))
    .filter(item => item.icon);

  if (!items.length) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  const stagger = 420;
  const duration = 1150;
  let scheduled = false;
  let columns = 0;

  const viewport = () => ({
    top: window.visualViewport?.offsetTop ?? 0,
    height: window.visualViewport?.height ?? window.innerHeight
  });

  const geometry = item => {
    const { top, height } = viewport();
    const rect = item.icon.getBoundingClientRect();
    return {
      outside: rect.bottom <= top || rect.top >= top + height,
      visible: rect.top >= top && rect.bottom <= top + height,
      position: (rect.top + rect.height / 2 - top) / height
    };
  };

    const eligible = item => {
    const { visible, position } = geometry(item);
    return visible && position >= 0.12 &&
      position <= (columns === 1 ? 0.60 : 0.68);
  };

  const cancelPending = item => {
    clearTimeout(item.pending);
    item.pending = null;
  };

  const stop = item => {
    clearTimeout(item.finish);
    item.finish = null;
    item.card.classList.remove('scroll-active');
  };

  const play = item => {
    if (reducedMotion.matches || item.finish !== null) return false;

    item.card.classList.add('scroll-active');
    item.finish = setTimeout(() => {
      stop(item);
      scheduleCheck();
    }, duration);
    return true;
  };

  const checkVisibility = () => {
    scheduled = false;
    if (reducedMotion.matches || document.hidden) return;

    const count = getComputedStyle(items[0].card.parentElement)
      .gridTemplateColumns.trim().split(/\s+/).length;

    if (count !== columns) {
      items.forEach(cancelPending);
      columns = count;
    }

    items.forEach((item, index) => {
      if (geometry(item).outside) {
        cancelPending(item);
        stop(item);
        item.played = false;
        return;
      }

      if (!eligible(item)) {
        cancelPending(item);
        return;
      }

      if (item.played || item.pending !== null || item.finish !== null) return;

      const fire = () => {
        item.pending = null;
        if (!eligible(item) || document.hidden) return;
        if (play(item)) item.played = true;
      };

      // Stagger only within the current visual row.
      const delay = (index % columns) * stagger;
      if (delay) item.pending = setTimeout(fire, delay);
      else fire();
    });
  };

  const scheduleCheck = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(checkVisibility);
  };

 
  // Direct icon rollover, independent of card surface hover.
  let hoveredIcon = null;
  let lastX = null;
  let lastY = null;

  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !hover.matches) return;
    if (event.clientX === lastX && event.clientY === lastY) return;
    lastX = event.clientX;
    lastY = event.clientY;

    const icon = event.target.closest?.(
      '.card-icon, .consulting-service-icon'
    );

    if (icon === hoveredIcon) return;
    hoveredIcon = icon;

    const item = items.find(item => item.icon === icon);

    if (
      !item ||
      item.pending !== null ||
      item.finish !== null ||
      !geometry(item).visible ||
      document.hidden
    ) return;

    play(item);
  }, { passive: true });

  items.forEach(item => {
    const { icon } = item;
    let touchStart = null;

    icon.addEventListener('pointerleave', () => {
      if (hoveredIcon === icon) hoveredIcon = null;
    });

    // Track deliberate touch taps independently of Safari click events.
    icon.addEventListener('touchstart', event => {
      if (event.touches.length !== 1) {
        touchStart = null;
        return;
      }

      const touch = event.touches[0];

      touchStart = {
        id: touch.identifier,
        x: touch.clientX,
        y: touch.clientY,
        time: performance.now()
      };
    }, { passive: true });

    icon.addEventListener('touchmove', event => {
      if (!touchStart) return;

      const touch = event.touches[0];

      if (
        event.touches.length !== 1 ||
        touch.identifier !== touchStart.id ||
        Math.hypot(
          touch.clientX - touchStart.x,
          touch.clientY - touchStart.y
        ) > 10
      ) {
        touchStart = null;
      }
    }, { passive: true });

    icon.addEventListener('touchcancel', () => {
      touchStart = null;
    }, { passive: true });

    icon.addEventListener('touchend', event => {
      const start = touchStart;
      touchStart = null;

      if (!start) return;

      const touch = [...event.changedTouches].find(
        touch => touch.identifier === start.id
      );

      if (
        !touch ||
        performance.now() - start.time > 500 ||
        Math.hypot(
          touch.clientX - start.x,
          touch.clientY - start.y
        ) > 10 ||
        reducedMotion.matches ||
        item.finish !== null ||
        document.hidden
      ) return;

      cancelPending(item);

      if (play(item)) item.played = true;
    }, { passive: true });
  });

  reducedMotion.addEventListener('change', () => {
    items.forEach(item => {
      cancelPending(item);
      stop(item);
      item.played = false;
    });
    scheduleCheck();
  });

  window.addEventListener('scroll', scheduleCheck, { passive: true });
  window.addEventListener('resize', scheduleCheck);
  window.visualViewport?.addEventListener('resize', scheduleCheck);
  window.visualViewport?.addEventListener('scroll', scheduleCheck);
  document.addEventListener('visibilitychange', scheduleCheck);

  scheduleCheck();
})();
