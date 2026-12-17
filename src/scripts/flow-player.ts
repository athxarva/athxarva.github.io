// A scripted screen recording: a cursor moves, clicks and types through screenshots on a
// MacBook, with chapter buttons beside it. Shared by the AiBi and Sorcea case studies.
// 06 · The flow: a scripted screen recording. A cursor moves, clicks and types through each
// screen; the steps on the left are chapters. Time only runs while playing, so pausing
// freezes everything mid-move. Plays while in view; a pause from the visitor sticks.
export function initFlow(flow: HTMLElement, reduce: boolean) {
  {
    type Act = ['move', number, number, number?] | ['click'] | ['type', string, string] | ['on', string] | ['wait', number] | ['zoom', number];
    const screen = flow.querySelector<HTMLElement>('[data-flow-screen]')!;
    const cursor = flow.querySelector<HTMLElement>('[data-cursor]')!;
    const tabs = [...flow.querySelectorAll<HTMLButtonElement>('[data-flow-tab]')];
    const panels = [...flow.querySelectorAll<HTMLElement>('[data-flow-panel]')];
    const pp = flow.querySelector<HTMLButtonElement>('[data-flow-pp]')!;
    const now = flow.querySelector<HTMLElement>('[data-flow-now]')!;
    const desc = flow.querySelector<HTMLElement>('[data-flow-desc]')!;
    const num = flow.querySelector<HTMLElement>('[data-flow-n]')!;
    const texts = tabs.map((t) => t.closest('li')!.dataset.text ?? '');
    const scripts: Act[][] = panels.map((p) => JSON.parse(p.dataset.play!));
    const FADE = 500, CLICK = 420, KEY = 55, OUT = 700;
    const cost = (a: Act) => (a[0] === 'move' ? (a[3] ?? 900) : a[0] === 'click' ? CLICK : a[0] === 'type' ? a[2].length * KEY + 150 : a[0] === 'wait' ? a[1] : 0);
    const totals = scripts.map((s) => FADE + s.reduce((n, a) => n + cost(a), 0) + OUT);

    let playing = false, userPaused = false, run = 0, cur = 0, spent = 0;
    let pos = { x: 0.5, y: 0.6 }; // cursor, as a fraction of the current screenshot
    class Stop extends Error {}

    // Advance `ms` of play time, calling `fn` with progress 0–1. Pausing stops the clock.
    const tick = (ms: number, fn?: (t: number) => void) =>
      new Promise<void>((done, fail) => {
        const me = run;
        let t = 0, last = performance.now();
        const step = (n: number) => {
          if (me !== run) return fail(new Stop());
          if (playing) { const d = n - last; t += d; spent += d; }
          last = n;
          const k = ms ? Math.min(t / ms, 1) : 1;
          fn?.(k);
          paintBar();
          if (k >= 1) done(); else requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });

    const shot = () => panels[cur];
    // The cursor lives inside the current screenshot, so it zooms with it. The camera
    // zooms around the cursor, so wherever it goes stays in frame.
    const place = (x: number, y: number) => {
      cursor.style.left = `${x * 100}%`;
      cursor.style.top = `${y * 100}%`;
      shot().style.setProperty('--ox', `${x * 100}%`);
      shot().style.setProperty('--oy', `${y * 100}%`);
    };
    const zoom = (on: boolean) => shot().style.setProperty('--z', on ? shot().dataset.zoom! : '1');
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

    const paintBar = () => {
      tabs.forEach((g, i) => g.style.setProperty('--p', String(i === cur ? Math.min(spent / totals[cur], 1) : 0)));
    };
    const setScene = (i: number) => {
      cur = i; spent = 0;
      panels.forEach((p, k) => { p.classList.toggle('on', k === i); p.style.setProperty('--z', '1'); });
      shot().querySelectorAll<HTMLElement>('.fx').forEach((f) => { f.classList.remove('on'); if (f.classList.contains('type')) f.textContent = ''; });
      shot().append(cursor);
      tabs.forEach((t, k) => (k === i ? t.setAttribute('aria-current', 'step') : t.removeAttribute('aria-current')));
      now.textContent = tabs[i].querySelector('.lbl')!.textContent;
      desc.textContent = texts[i];
      num.textContent = String(i + 1).padStart(2, '0');
      screen.setAttribute('aria-label', shot().dataset.alt!);
      place(pos.x, pos.y);
    };

    async function act(a: Act) {
      const fx = (k: string) => shot().querySelector<HTMLElement>(`[data-fx="${k}"]`)!;
      if (a[0] === 'move') {
        const from = { ...pos }, [, x, y] = a;
        const bow = (x - from.x) * 0.08; // a slight arc, like a hand on a trackpad
        await tick(a[3] ?? 900, (t) => {
          const e = ease(t);
          pos = { x: from.x + (x - from.x) * e, y: from.y + (y - from.y) * e - Math.sin(Math.PI * e) * Math.abs(bow) };
          place(pos.x, pos.y);
        });
      } else if (a[0] === 'click') {
        cursor.classList.remove('down'); void cursor.offsetWidth; cursor.classList.add('down');
        await tick(CLICK);
        cursor.classList.remove('down');
      } else if (a[0] === 'type') {
        const el = fx(a[1]); el.classList.add('on');
        await tick(a[2].length * KEY, (t) => (el.textContent = a[2].slice(0, Math.round(t * a[2].length))));
        await tick(150);
      } else if (a[0] === 'on') fx(a[1]).classList.add('on');
      else if (a[0] === 'zoom') zoom(!!a[1] && !reduce);
      else await tick(a[1]);
    }

    async function from(i: number) {
      const me = ++run;
      try {
        for (let k = i; ; k = (k + 1) % panels.length) {
          setScene(k);
          await tick(FADE);
          if (!reduce) zoom(true);
          for (const a of scripts[k]) await act(a);
          zoom(false);
          await tick(OUT);
          if (me !== run) return;
        }
      } catch (e) { if (!(e instanceof Stop)) throw e; }
    }

    const setPlaying = (v: boolean) => {
      playing = v;
      flow.classList.toggle('paused', !v);
      pp.setAttribute('aria-label', v ? 'Pause' : 'Play');
    };
    const jump = (i: number) => { from(i); if (!reduce) setPlaying(true); userPaused = false; };
    tabs.forEach((t, i) => t.addEventListener('click', () => jump(i)));
    pp.addEventListener('click', () => { userPaused = playing; setPlaying(!playing); });

    setPlaying(false);
    from(0);
    if (!reduce)
      new IntersectionObserver(([e]) => {
        setPlaying(e.isIntersecting && !userPaused);
      }, { threshold: 0.45 }).observe(screen);
  }

}
