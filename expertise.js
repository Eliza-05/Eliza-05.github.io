/* Capabilities connected to the actual content model. */
(function () {
  const list = document.getElementById('expertise-list');
  const detail = document.getElementById('expertise-detail');
  if (!list || !detail || !window.EC || !window.C) return;
  const caps = EC.capabilities;
  const esc = C.esc;
  if (!caps.length) return;
  list.innerHTML = caps.map((c,i) => '<button type="button" data-cap="' + i + '" aria-pressed="false"><span class="expertise-number">' + String(i+1).padStart(2,'0') + '</span>' + esc(c.name) + '<span class="expertise-arrow" aria-hidden="true">↗</span></button>').join('');
  function select(index) {
    const c = caps[index];
    if (!c) return;
    list.querySelectorAll('button').forEach((b,i) => b.setAttribute('aria-pressed',String(i===index)));
    const projects = (c.projects || []).map(id => C.byId[id]).filter(p => p && p.challenge);
    detail.innerHTML = '<span class="section-kicker">Applied expertise / ' + String(index+1).padStart(2,'0') + '</span><h3>' + esc(c.name) + '</h3><p>' + esc(c.text) + '</p><h4>Technologies & methods</h4><div class="tech">' + c.tech.map(t => '<span>' + esc(t) + '</span>').join('') + '</div><h4>Related case studies</h4><div class="expertise-projects">' + projects.map(p => '<a href="work/' + esc(p.id) + '/" data-open="' + esc(p.id) + '">' + esc(p.name) + ' ↗</a>').join('') + '</div>';
    if (!C.reduce && detail.animate) detail.animate([{opacity:.55,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'});
  }
  list.addEventListener('click', e => { const button = e.target.closest('[data-cap]'); if (button) select(Number(button.dataset.cap)); });
  select(0);
})();
