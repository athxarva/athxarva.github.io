// AiBi's flow, played by the visitor. Each screen has one or more targets on the real
// buttons from the old scripted recording; clicking a target does what the button did
// (types, fills, shows a toast) and lights up the next one. The steps beside the laptop
// jump between screens, and their rings fill as you finish each one.
type Act = ['move', number, number, number?] | ['click'] | ['type', string, string] | ['on', string] | ['wait', number];
type Beat = { x: number; y: number; after: Act[] };

export function initFlowTry(flow: HTMLElement, reduce: boolean) {
  const screen = flow.querySelector<HTMLElement>('[data-flow-screen]')!;
  const tabs = [...flow.querySelectorAll<HTMLButtonElement>('[data-flow-tab]')];
  const panels = [...flow.querySelectorAll<HTMLElement>('[data-flow-panel]')];
  const now = flow.querySelector<HTMLElement>('[data-flow-now]')!;
  const desc = flow.querySelector<HTMLElement>('[data-flow-desc]')!;
  const num = flow.querySelector<HTMLElement>('[data-flow-n]')!;
  const hintEl = flow.querySelector<HTMLElement>('[data-flow-hint]')!;
  const next = flow.querySelector<HTMLButtonElement>('[data-flow-next]')!;
  const texts = tabs.map((t) => t.closest('li')!.dataset.text ?? '');
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));

  // Split each recording into what happens on arrival, then one beat per click.
  const plans = panels.map((p) => {
    const acts: Act[] = JSON.parse(p.dataset.play!);
    const intro: Act[] = [];
    const beats: Beat[] = [];
    let at = { x: 0.5, y: 0.5 };
    for (const a of acts) {
      if (a[0] === 'move') at = { x: a[1], y: a[2] };
      else if (a[0] === 'click') beats.push({ ...at, after: [] });
      else (beats.length ? beats[beats.length - 1].after : intro).push(a);
    }
    return { intro, beats, hints: JSON.parse(p.dataset.hints!) as string[] };
  });

  let cur = 0, beat = 0, run = 0;
  const done = new Set<number>();
  const shot = () => panels[cur];
  const fx = (k: string) => shot().querySelector<HTMLElement>(`[data-fx="${k}"]`)!;
  const dots = () => [...shot().querySelectorAll<HTMLButtonElement>('[data-hot]')];

  const progress = () => tabs.forEach((t, i) => t.style.setProperty('--p', String(done.has(i) ? 1 : i === cur ? beat / plans[i].beats.length : 0)));
  const aim = (b: Beat | undefined, z: boolean) => {
    if (b) { shot().style.setProperty('--ox', `${b.x * 100}%`); shot().style.setProperty('--oy', `${b.y * 100}%`); }
    shot().style.setProperty('--z', z && !reduce ? shot().dataset.zoom! : '1');
  };

  async function play(a: Act, me: number) {
    if (me !== run) return;
    if (a[0] === 'type') {
      const el = fx(a[1]); el.classList.add('on');
      for (let i = 1; i <= a[2].length && !reduce; i++) { if (me !== run) return; el.textContent = a[2].slice(0, i); await sleep(32); }
      el.textContent = a[2];
    } else if (a[0] === 'on') fx(a[1]).classList.add('on');
    else if (a[0] === 'wait') await sleep(Math.min(a[1], 250));
  }

  // Show the target for the current beat, or the way on once the screen is finished.
  const offer = () => {
    const plan = plans[cur];
    dots().forEach((d, i) => { d.hidden = i !== beat; });
    const last = cur === panels.length - 1;
    flow.classList.toggle('step-done', beat >= plan.beats.length);
    if (beat < plan.beats.length) {
      hintEl.textContent = plan.hints[beat] ?? 'Click the highlighted spot';
      next.hidden = true;
      aim(plan.beats[beat], true);
    } else {
      done.add(cur);
      hintEl.textContent = last ? 'That’s the whole flow, from request to letter.' : '✓ Done';
      next.textContent = last ? 'Start over' : `Next: ${tabs[cur + 1].querySelector('.lbl')!.textContent} →`;
      next.hidden = false;
      aim(undefined, false);
    }
    progress();
  };

  async function go(i: number) {
    const me = ++run;
    cur = i; beat = 0;
    if (i === 0 && done.size === panels.length) done.clear();
    panels.forEach((p, k) => { p.classList.toggle('on', k === i); p.style.setProperty('--z', '1'); });
    shot().querySelectorAll<HTMLElement>('.fx').forEach((f) => { f.classList.remove('on'); if (f.classList.contains('type')) f.textContent = ''; });
    tabs.forEach((t, k) => (k === i ? t.setAttribute('aria-current', 'step') : t.removeAttribute('aria-current')));
    now.textContent = tabs[i].querySelector('.lbl')!.textContent;
    desc.textContent = texts[i];
    num.textContent = String(i + 1).padStart(2, '0');
    screen.setAttribute('aria-label', shot().dataset.alt!);
    for (const a of plans[i].intro) await play(a, me);
    if (me === run) offer();
  }

  panels.forEach((p, pi) =>
    p.querySelectorAll<HTMLButtonElement>('[data-hot]').forEach((d) =>
      d.addEventListener('click', async () => {
        if (pi !== cur || Number(d.dataset.hot) !== beat) return;
        const me = run;
        d.hidden = true;
        for (const a of plans[cur].beats[beat].after) await play(a, me);
        if (me !== run) return;
        beat++;
        offer();
        // Keep keyboard focus on the flow: move it to the next target or the way on.
        (dots()[beat] && !dots()[beat].hidden ? dots()[beat] : next).focus({ preventScroll: true });
      }),
    ),
  );
  next.addEventListener('click', () => { go(cur === panels.length - 1 ? 0 : cur + 1); requestAnimationFrame(() => dots()[0]?.focus({ preventScroll: true })); });
  tabs.forEach((t, i) => t.addEventListener('click', () => go(i)));

  go(0);
}
