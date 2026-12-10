(function (LAB) {
'use strict';

// A step-by-step walkthrough in a pop-over. It opens by itself on a first visit and
// any time from the "Tutorial" button. Text goes through t()/tb(), so it follows the
// language switch like the rest of the page.

const { t, tb } = LAB;

const SEEN_KEY = 'cb-lab-tutorial-seen';

const STEPS = [
  {
    title: 'Welcome to the Crime Busters lab',
    body: [
      'This is a practice lab for the Division B Crime Busters event. You work a crime case the way a forensic chemist would: run tests on the evidence, compare the results, and decide who did it.',
      'Nothing here can hurt anyone, so try things, make mistakes, and start over as often as you like.',
    ],
    tip: 'This tour takes about two minutes. Use the Tutorial button in the top bar to open it again at any time.',
  },
  {
    title: '1. Choose a mode',
    body: [
      'The tabs at the top pick what you do.',
    ],
    list: [
      'New case: a made-up crime with suspects, clues and a report to fill in. This is the real thing, and it is scored.',
      'Drill: short exercises on one skill, such as PPE, heating a tube, chromatography or measuring.',
      'Sandbox: a free bench with ten unknown samples. Test them and guess what each one is.',
      'Chem Lab: mix chemicals in beakers and watch what happens. There is nothing to score.',
    ],
    tip: 'Start with the Sandbox if you have never used the lab before.',
  },
  {
    title: '2. Safety comes first',
    body: [
      'Open the Kit Box at the top of the left shelf and put on your PPE: goggles, apron and gloves. A test only counts as good technique if you were dressed for it.',
      'The tag on the Kit Box shows how many pieces you have on.',
    ],
    tip: 'Do this before every case. It is worth points in the real event.',
  },
  {
    title: '3. The shelf: tests and equipment',
    body: [
      'The left shelf has two parts. Tests are listed first, most common first. Click one, such as the Vinegar test or the pH test, and the lab opens the right tool and tells you the steps.',
      'Below that is the Equipment, the same items as the Division B equipment list. Click a tool to bring it to the bench.',
    ],
    tip: 'A green number on a test shows how many times you have run it.',
  },
  {
    title: '4. Work at the bench',
    body: [
      'The middle of the page is the bench. Pick the evidence you are testing (U1, U2 and so on) in the case file, choose a well or tool, then press the action buttons to run the test.',
      'Results appear under the bench as you go. Write them down: they are your evidence.',
    ],
    list: [
      'Use a clean dropper, spatula and electrodes for each sample. Rinse them between samples or the results get contaminated.',
      'Put a drop on pH paper with a rod. Do not dip the paper.',
      'Read a liquid level at eye level.',
    ],
    tip: 'The Technique log under the bench lists what you did right and wrong.',
  },
  {
    title: '5. The case file',
    body: [
      'The right-hand panel is your case file and it stays on screen all the time. It holds the brief, the scene clues, and each suspect with what they own and where they say they were.',
      'Use the notebook to jot down results. Mark each suspect Suspect or Cleared as the evidence comes in.',
    ],
    tip: 'Your notes, marks and bench are saved in your browser, so you can close the tab and carry on later.',
  },
  {
    title: '6. Answer and submit',
    body: [
      'The report under the bench has the case questions. Answer them from your evidence. The score box at the top shows how many you have answered, not your mark.',
      'When you are ready, press Submit and press it again to confirm. Answers lock and your score appears, with the right answers shown.',
    ],
    tip: 'Submitting is final for that case. Use Reset to try the same case again from scratch.',
  },
  {
    title: '7. Handy controls',
    list: [
      'Easy / Normal / Hard: how many suspects and how close the evidence is. Changing it restarts the case.',
      'Seed: every case has a number. Type one in and press Load seed to get the same case again, for example to compare with a friend.',
      'Random case: a brand new case.',
      'Reset: starts the current mode over. Press it twice to confirm.',
      'EN / EN+中文 / 中文: the whole page switches language without losing your work.',
    ],
    tip: 'That is everything. Pick a mode and get started.',
  },
];

let step = 0;
let root = null;

function isOpen() { return !!root && !root.hidden; }

function markSeen() {
  try { localStorage.setItem(SEEN_KEY, '1'); } catch { /* storage unavailable */ }
}

function build() {
  root = document.createElement('div');
  root.className = 'tutorial';
  root.hidden = true;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.addEventListener('click', e => {
    if (e.target === root || e.target.closest('[data-tut="close"]')) { close(); return; }
    if (e.target.closest('[data-tut="next"]')) { step < STEPS.length - 1 ? go(step + 1) : close(); return; }
    if (e.target.closest('[data-tut="back"]')) { go(step - 1); return; }
    const dot = e.target.closest('[data-tut-step]');
    if (dot) go(Number(dot.dataset.tutStep));
  });
  document.body.appendChild(root);
}

function render() {
  const s = STEPS[step];
  const last = step === STEPS.length - 1;
  root.setAttribute('aria-label', t('Tutorial'));
  root.innerHTML = `<div class="tutorial-card">
    <button class="tutorial-x" data-tut="close" aria-label="${t('Close')}">×</button>
    <p class="tutorial-count">${t('Step {n} of {total}', { n: step + 1, total: STEPS.length })}</p>
    <h2>${t(s.title)}</h2>
    ${(s.body || []).map(p => `<p>${tb(p)}</p>`).join('')}
    ${s.list ? `<ul>${s.list.map(x => `<li>${tb(x)}</li>`).join('')}</ul>` : ''}
    ${s.tip ? `<p class="tutorial-tip">${tb(s.tip)}</p>` : ''}
    <div class="tutorial-nav">
      <div class="tutorial-dots">${STEPS.map((_, i) => `<button class="${i === step ? 'on' : ''}" data-tut-step="${i}" aria-label="${t('Step {n} of {total}', { n: i + 1, total: STEPS.length })}"></button>`).join('')}</div>
      <div>
        ${step ? `<button class="btn small" data-tut="back">${t('Back')}</button>` : ''}
        <button class="btn small primary" data-tut="next">${last ? t('Start') : t('Next')}</button>
      </div>
    </div>
  </div>`;
}

function go(n) {
  step = Math.max(0, Math.min(STEPS.length - 1, n));
  render();
}

function open() {
  if (!root) build();
  step = 0;
  render();
  root.hidden = false;
  root.querySelector('[data-tut="next"]')?.focus();
}

function close() {
  if (!root) return;
  root.hidden = true;
  markSeen();
  document.querySelector('#tutorialBtn')?.focus();
}

function refresh() { if (isOpen()) render(); }

document.addEventListener('keydown', e => {
  if (!isOpen()) return;
  if (e.key === 'Escape') close();
  else if (e.key === 'ArrowRight' && step < STEPS.length - 1) go(step + 1);
  else if (e.key === 'ArrowLeft' && step > 0) go(step - 1);
});

function openIfFirstVisit() {
  let seen = false;
  try { seen = !!localStorage.getItem(SEEN_KEY); } catch { /* ignore */ }
  if (!seen) open();
}

Object.assign(LAB, { openTutorial: open, refreshTutorial: refresh, openTutorialIfFirstVisit: openIfFirstVisit });
})(window.LAB);
