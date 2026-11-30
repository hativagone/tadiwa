// 1) Animated network background (the "active background")
(function () {
  var c = document.getElementById('bg'); if (!c) return;
  var ctx = c.getContext('2d'), pts = [], mouse = { x: -999, y: -999 };
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size() {
    var d = window.devicePixelRatio || 1;
    c.width = innerWidth * d; c.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    var n = Math.min(90, Math.floor(innerWidth * innerHeight / 15000)); pts = [];
    for (var i = 0; i < n; i++) pts.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 });
  }
  function draw() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (!still) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > innerWidth) p.vx *= -1; if (p.y < 0 || p.y > innerHeight) p.vy *= -1; }
      ctx.fillStyle = 'rgba(34,211,106,.8)'; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 6.283); ctx.fill();
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) { ctx.strokeStyle = 'rgba(34,211,106,' + (.35 * (1 - dist / 150)) + ')'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      var mx = p.x - mouse.x, my = p.y - mouse.y, md = Math.sqrt(mx * mx + my * my);
      if (md < 170) { ctx.strokeStyle = 'rgba(59,130,246,' + (.5 * (1 - md / 170)) + ')'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
    }
    if (!still) requestAnimationFrame(draw);
  }
  addEventListener('resize', function () { size(); if (still) draw(); });
  addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
  size(); draw();
})();

// 2) Typing effect for the tagline. EDIT the roles list below.
(function () {
  var el = document.getElementById('typed'); if (!el) return;
  var roles = ['Computer Engineering Student', 'Embedded Systems Enthusiast', 'Aspiring Software Developer'];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = roles[0]; return; }
  var r = 0, i = 0, del = false;
  (function tick() {
    var w = roles[r];
    el.textContent = w.slice(0, i);
    if (!del && i === w.length) { del = true; return setTimeout(tick, 1600); }
    if (del && i === 0) { del = false; r = (r + 1) % roles.length; }
    i += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 75);
  })();
})();
