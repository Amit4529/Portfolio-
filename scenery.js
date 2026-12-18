// Keep the still images intact. All movement belongs to small light and leaf layers.
(() => {
  const control = document.querySelector('.ambient');
  if (!window.ResizeObserver || !window.IntersectionObserver) {
    control.hidden = true;
    return;
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const layers = new Map();
  const random = (min, max) => min + Math.random() * (max - min);

  function updatePlayback() {
    root.classList.toggle('quiet', document.hidden || !!document.querySelector('dialog[open]'));
  }
  document.addEventListener('visibilitychange', updatePlayback);
  const dialogs = new MutationObserver(updatePlayback);
  for (const dialog of document.querySelectorAll('dialog')) {
    dialogs.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  }
  updatePlayback();
  control.addEventListener('click', () => {
    const paused = root.classList.toggle('still');
    control.title = paused ? 'Resume ambient motion' : 'Pause ambient motion';
    control.setAttribute('aria-label', control.title);
  });

  function paint(img, layer) {
    if (!img.naturalWidth || !img.clientWidth || reduce.matches) return;
    const name = img.currentSrc.split('/').pop().split('.')[0];
    const w = img.clientWidth, h = img.clientHeight;
    // Map points on the original artwork through the same cover crop as the image.
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const sw = img.naturalWidth * scale, sh = img.naturalHeight * scale;
    const [px, py] = getComputedStyle(img).objectPosition.split(' ').map(parseFloat);
    const x0 = (w - sw) * px / 100, y0 = (h - sh) * py / 100;
    Object.assign(layer.style, {
      left: img.offsetLeft + 'px', top: img.offsetTop + 'px', width: w + 'px', height: h + 'px'
    });
    layer.replaceChildren();

    function mark(kind, x, y, size, duration, color, local = false) {
      const left = local ? x * w : x0 + x * sw;
      const top = local ? y * h : y0 + y * sh;
      if (left < -size || top < -size || left > w + size || top > h + size) return;
      const dot = document.createElement('i');
      dot.className = kind;
      Object.assign(dot.style, {
        left: left + 'px', top: top + 'px', width: size + 'px', color,
        animationDelay: -random(0, duration) + 's', animationDuration: duration + 's'
      });
      dot.style.setProperty('--drift', random(-32,32) + 'px');
      layer.append(dot);
    }

    const gold = '#ffb23d', ice = '#95ebff', violet = '#e5acff';
    const glow = (x,y,size,color) => mark('halo',x,y,sw*size,random(3,5),color);
    function scatter(kind, count, color, x1, x2, y1, y2, size, seconds, local = false) {
      for (let n = 0; n < count; n++) {
        mark(kind,random(x1,x2),random(y1,y2),random(.55,1.3)*size,random(.76,1.37)*seconds,color,local);
      }
    }

    if (name.startsWith('sun') || name.startsWith('water')) {
      const fire = name.startsWith('sun');
      const mobile = name.endsWith('mobile');
      for (const left of [true, false]) {
        const x1 = left ? .01 : .82, x2 = left ? .18 : .99;
        const y = mobile ? .49 : .78;
        scatter(fire ? 'ember' : 'spray',mobile ? 7 : 10,fire ? gold : ice,x1,x2,y-.23,y+.12,fire ? 3 : 4,5,true);
        mark('halo',left ? .06 : .96,y-.04,w*.24,4.3,fire ? '#ff4f0a' : '#30a8ff',true);
      }
      if (!fire) scatter('petal',5,violet,.05,.98,.02,.13,7,8,true);
    } else if (name === 'bridge') {
      glow(.139,.465,.074,gold);
      glow(.342,.523,.062,gold);
      scatter('reflection',14,'#f8d5ff',.21,.30,.72,.96,sw*.024,4);
      scatter('reflection',9,gold,.175,.206,.79,.965,sw*.014,3.4);
      scatter('petal',6,violet,.022,.18,.10,.48,8,9);
    } else if (name === 'mountain') {
      glow(.111,.793,.088,gold);
      glow(.26,.575,.112,gold);
      scatter('petal',6,'#ff8054',.12,.88,.08,.66,8,8,true);
    } else if (name === 'boulder') {
      glow(.758,.19,.11,'#ffdb7a');
      scatter('petal',8,'#ff732f',.55,.99,.01,.60,10,8);
      scatter('ember',6,gold,.67,.86,.78,.87,2.7,6);
    } else if (name === 'crow') {
      glow(.637,.405,.16,'#ffae62');
      scatter('petal',6,'#ffbfff',.46,.99,.04,.49,7,9);
    } else if (name === 'revox') {
      glow(.45,.1,.37,'#ff5415');
      glow(.664,.101,.22,gold);
    } else if (name === 'drishtisetu') {
      glow(.58,.49,.23,'#ff730e');
    } else if (name === 'grieveda') {
      glow(.23,.8,.17,gold);
    } else if (name === 'multilingo') {
      scatter('spray',6,ice,.46,.85,.37,.56,3,4);
    } else if (name === 'askneura') {
      scatter('ember',6,gold,.32,.79,.55,.72,2.2,6);
    } else if (name === 'oncoscan') {
      glow(.235,.65,.22,'#d48bff');
    } else if (name === 'flame') {
      scatter('ember',6,gold,.2,.91,.31,.64,2.7,4);
    } else if (name === 'wave') {
      scatter('spray',6,ice,.18,.82,.2,.5,3,4);
    } else if (name === 'butterfly') {
      glow(.5,.47,.56,'#cf63ff');
    } else if (name === 'thunder') {
      glow(.58,.24,.59,gold);
    } else if (name === 'wind') {
      scatter('petal',4,'#aaef83',.29,.94,.09,.43,5,6);
    }
  }

  const sizes = new ResizeObserver(entries => {
    for (const { target } of entries) {
      if (layers.has(target)) paint(target, layers.get(target));
    }
  });
  const visibility = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      layers.get(target)?.classList.toggle('visible', isIntersecting);
    }
  }, { rootMargin: '-72px 0px 0px 0px' }); // Exclude the fixed header and anchor padding.
  function watch(img) {
    if (!img.matches?.('main img') || reduce.matches) return;
    if (!layers.has(img)) {
      const layer = document.createElement('div');
      layer.className = 'atmosphere';
      layer.setAttribute('aria-hidden','true');
      img.after(layer);
      layers.set(img,layer);
      sizes.observe(img);
      visibility.observe(img);
    } else paint(img,layers.get(img));
  }
  function sync() {
    if (reduce.matches) {
      sizes.disconnect();
      visibility.disconnect();
      layers.forEach(layer => layer.remove());
      layers.clear();
    } else {
      document.querySelectorAll('main img').forEach(watch);
    }
  }
  document.addEventListener('load', event => watch(event.target), true);
  reduce.addEventListener('change', sync);
  sync();
})();
