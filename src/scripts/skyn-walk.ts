// Starts every Skyn prototype on the page (SkynRedraw, SkynFinalRedraw). Each has two modes:
// the walkthrough, played by flow-player.ts, and Explore, where the visitor clicks through the
// same screens. Explore reads the same `play` script: each click target runs whatever follows its click.
import { initFlow } from './flow-player';
type Act = any[];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Turn "go to that button" into a position, as a fraction of the page the button is on.
const aim = (flow: HTMLElement) => {
  // On a phone the whole screen shows first, the camera moves in while things happen (styles/mac.css), then out to show the result.
  const phone = flow.querySelector('.sk')!.clientWidth < 620;
  flow.classList.add('aiming');
  flow.querySelectorAll<HTMLElement>('[data-flow-panel]').forEach((pane) => {
    const box = pane.getBoundingClientRect();
    const play = (JSON.parse(pane.dataset.play!) as Act[]).map((a) => {
      if (a[0] !== 'to') return a;
      const r = pane.querySelector(`[data-t="${a[1]}"]`)!.getBoundingClientRect();
      return ['move', (r.left + r.width * 0.55 - box.left) / box.width, (r.top + r.height * 0.55 - box.top) / box.height, a[2] ?? 900];
    });
    pane.dataset.zoom = '2.3';
    pane.dataset.play = JSON.stringify(phone ? [['zoom', 0], ['wait', 900], ['zoom', 1], ...play, ['zoom', 0], ['wait', 1300]] : play);
  });
  flow.classList.remove('aiming');
};

type Hit = { key: string; acts: Act[] };
// What happens on arrival, what each click does, and whether the last click leads to the next screen.
const plan = (acts: Act[]) => {
  const enter: Act[] = [], hits: Hit[] = [];
  let key = '', hit: Hit | null = null;
  for (const a of acts) {
    if (a[0] === 'to' || a[0] === 'move') { key = a[1]; hit = null; }
    else if (a[0] === 'click') hits.push((hit = { key, acts: [] }));
    else if (hit) hit.acts.push(a);
    else if (!key) enter.push(a);
  }
  return { enter, hits, leads: !!hit };
};

const explorer = (flow: HTMLElement, plans: ReturnType<typeof plan>[]) => {
  const $ = <T extends HTMLElement>(s: string) => flow.querySelector<T>(s)!;
  const win = $('[data-flow-screen]'), pp = $('[data-flow-pp]'), now = $('[data-flow-now]'), desc = $('[data-flow-desc]'), num = $('[data-flow-n]');
  const panes = [...flow.querySelectorAll<HTMLElement>('[data-flow-panel]')];
  const tabs = [...flow.querySelectorAll<HTMLButtonElement>('[data-flow-tab]')];
  const modes = [...flow.querySelectorAll<HTMLButtonElement>('[data-mode]')];
  const navs = [...flow.querySelectorAll<HTMLButtonElement>('[data-step]')];
  // The ring around the next thing to click. A real button, so it works from the keyboard too.
  const hot = document.createElement('button');
  hot.type = 'button'; hot.className = 'hot';
  let on = false, cur = 0, seq = 0, last = -1, aimed = '';
  const done = new Set<string>();

  const fx = (k: string) => panes[cur].querySelector<HTMLElement>(`[data-fx="${k}"]`)!;
  const spot = (k: string) => { const el = panes[cur].querySelector<HTMLElement>(`[data-t="${k}"]`)!; return el.closest<HTMLElement>('li') ?? el; };
  const seen = (el: HTMLElement) => el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });

  // Runs until done, or until another click takes over. Typing always finishes.
  const run = async (acts: Act[]) => {
    const me = ++seq;
    for (const a of acts) {
      if (a[0] === 'on') fx(a[1]).classList.add('on');
      else if (a[0] === 'type') {
        const el = fx(a[1]); el.classList.add('on');
        for (let i = 1; !reduce && i < a[2].length && me === seq; i++) { el.textContent = a[2].slice(0, i); await new Promise((r) => setTimeout(r, 35)); }
        if (el.classList.contains('on')) el.textContent = a[2];
      } else if (a[0] === 'wait') await new Promise((r) => setTimeout(r, Math.min(a[1], 900)));
      if (me !== seq) return false;
    }
    return true;
  };
  const enter = (i: number) => {
    cur = Math.max(0, Math.min(panes.length - 1, i));
    done.clear(); last = -1; aimed = '';
    panes.forEach((p, k) => p.classList.toggle('on', k === cur));
    panes[cur].querySelectorAll<HTMLElement>('.fx').forEach((f) => { f.classList.remove('on'); if (f.classList.contains('type')) f.textContent = ''; });
    tabs.forEach((t, k) => (k === cur ? t.setAttribute('aria-current', 'step') : t.removeAttribute('aria-current')));
    now.textContent = tabs[cur].textContent;
    desc.textContent = tabs[cur].closest('li')!.dataset.text!;
    num.textContent = String(cur + 1).padStart(2, '0');
    win.setAttribute('aria-label', panes[cur].dataset.alt!);
    navs.forEach((b) => b.setAttribute('aria-disabled', String(!panes[cur + Number(b.dataset.step)])));
    run(plans[cur].enter);
  };
  const click = async (h: Hit) => {
    const { hits, leads } = plans[cur];
    // Everything here has been clicked: the first control starts the screen over.
    if (h === hits[0] && done.size === hits.length) enter(cur);
    const flags = h.acts.filter((a) => a[0] === 'on');
    // A second click on a filter, a menu or "Show more" undoes it.
    if (done.has(h.key) && flags.length === 1 && flags[0][1] !== 'ok' && !h.acts.some((a) => a[0] === 'type')) {
      fx(flags[0][1]).classList.remove('on'); done.delete(h.key); return;
    }
    done.add(h.key); last = hits.indexOf(h);
    const at = cur;
    if ((await run(h.acts)) && on && at === cur && leads && last === hits.length - 1 && panes[cur + 1]) enter(cur + 1);
  };
  const next = () => {
    const { hits } = plans[cur];
    return [...hits.slice(last + 1), ...hits.slice(0, last + 1)].find((h) => !done.has(h.key) && seen(spot(h.key)));
  };

  // Keep the ring on its target while panels fold, menus open and the window scrolls.
  const follow = () => {
    if (!on) return;
    const h = next();
    hot.hidden = !h;
    navs[1].classList.toggle('hint', !h && cur < panes.length - 1);
    if (h) {
      const el = spot(h.key), r = el.getBoundingClientRect(), w = win.getBoundingClientRect();
      // Enlarged on a phone, the whole prototype is turned 90°, so up on the page is left on the screen.
      const side = getComputedStyle(flow).rotate === '90deg';
      const [x, y, wide, high] = side ? [r.top - w.top, w.right - r.right, r.height, r.width] : [r.left - w.left, r.top - w.top, r.width, r.height];
      hot.style.cssText = `left:${x}px;top:${y}px;width:${wide}px;height:${high}px;border-radius:max(${Math.min(6, high / 4)}px, ${getComputedStyle(el).borderTopLeftRadius})`;
      if (aimed !== h.key) {
        aimed = h.key;
        const label = el.previousElementSibling;
        hot.setAttribute('aria-label', (label?.matches('label') ? (label as HTMLElement) : el).innerText.trim().replace(/\s+/g, ' ') || (h.key === 'try' ? 'Try Sorcea' : h.key));
      }
    }
    requestAnimationFrame(follow);
  };

  const nudge = () => { hot.classList.remove('nudge'); void hot.offsetWidth; hot.classList.add('nudge'); };
  hot.addEventListener('click', (e) => { e.stopPropagation(); const h = next(); if (h) click(h); });
  win.addEventListener('click', (e) => {
    if (!on) return;
    const t = e.target as Element;
    const off = t.closest<HTMLElement>('[data-off]'), go = t.closest<HTMLElement>('[data-go]');
    if (off) {
      const key = off.dataset.off!;
      fx(key).classList.remove('on');
      plans[cur].hits.forEach((h) => h.acts.some((a) => a[0] === 'on' && a[1] === key) && done.delete(h.key));
    } else if (go) enter(Number(go.dataset.go));
    else {
      const el = t.closest<HTMLElement>('[data-t]') ?? t.closest('li, .in, .btn')?.querySelector<HTMLElement>('[data-t]');
      const h = plans[cur].hits.find((x) => x.key === el?.dataset.t);
      if (h) click(h); else nudge();
    }
  });
  navs.forEach((b) => b.addEventListener('click', () => b.getAttribute('aria-disabled') !== 'true' && enter(cur + Number(b.dataset.step))));

  modes.forEach((b) => b.addEventListener('click', () => {
    const want = b.dataset.mode === 'explore';
    if (want === on) return;
    on = want;
    modes.forEach((m) => m.setAttribute('aria-pressed', String(m === b)));
    flow.classList.toggle('exploring', on);
    win.setAttribute('role', on ? 'group' : 'img');
    if (on) {
      cur = tabs.findIndex((t) => t.getAttribute('aria-current') === 'step');
      // Restart the player on this screen, then pause it, so nothing half-played keeps writing to the page.
      tabs[cur].click();
      if (!flow.classList.contains('paused')) pp.click();
      win.append(hot);
      desc.parentElement!.setAttribute('aria-live', 'polite');
      enter(cur); follow();
    } else {
      seq++; hot.remove();
      desc.parentElement!.removeAttribute('aria-live');
      tabs[cur].click();
    }
  }));
};

document.fonts.ready.then(() => document.querySelectorAll<HTMLElement>('[data-skyn]').forEach((f) => {
  const plans = [...f.querySelectorAll<HTMLElement>('[data-flow-panel]')].map((p) => plan(JSON.parse(p.dataset.play!)));
  aim(f); initFlow(f, reduce); explorer(f, plans);
}));
