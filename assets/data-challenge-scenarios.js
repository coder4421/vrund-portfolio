(() => {
  var reviews = [
    {t:'“Loved it!! ★★★★★”', c:'A'}, {t:'“Loved it!! ★★★★★” (repost)', c:'A'},
    {t:'“Battery died in a day”', c:'B'}, {t:'“battery died in a day…”', c:'B'},
    {t:'“😍😍😍”', c:'C'}, {t:'“Great value for money”', c:'D'},
    {t:'“Terrible. Never again.”', c:'E'}, {t:'“Très déçu, vraiment”', c:'F'}
  ];
  // Default class is 'single' (a one-off review, not a duplicate); 'dup' stays
  // so the dashed border from the page stylesheet still applies until it gains
  // a .single rule.
  function chip(r, cls){ return '<span class="chip '+(cls||'single dup')+'">'+r.t+' · cluster '+r.c+'</span>'; }
  function setSplit(mode){
    var train = document.getElementById('trainChips'), test = document.getElementById('testChips'), foot = document.getElementById('demoFoot');
    var rowBtn = document.getElementById('btn-row'), clusterBtn = document.getElementById('btn-cluster');
    if (!train || !test || !foot || !rowBtn || !clusterBtn) return;
    rowBtn.setAttribute('aria-pressed', mode==='row');
    clusterBtn.setAttribute('aria-pressed', mode==='cluster');
    if(mode==='row'){
      train.innerHTML = chip(reviews[0],'leak')+chip(reviews[2],'leak')+chip(reviews[4])+chip(reviews[5])+chip(reviews[7]);
      test.innerHTML  = chip(reviews[1],'leak')+chip(reviews[3],'leak')+chip(reviews[6]);
      foot.innerHTML = '<strong>⚠ Leakage — the test set looks artificially easy.</strong> Clusters A and B appear on <em>both</em> sides (red). The model has effectively already seen the test reviews, so the score flatters it.';
    } else {
      train.innerHTML = chip(reviews[0],'safe')+chip(reviews[1],'safe')+chip(reviews[2],'safe')+chip(reviews[3],'safe')+chip(reviews[5])+chip(reviews[7]);
      test.innerHTML  = chip(reviews[4],'safe')+chip(reviews[6],'safe');
      foot.innerHTML = '<strong>✓ Honest evaluation.</strong> Every cluster lives on one side only. Clusters A and B stay together in train; the test set holds genuinely unseen clusters — including the emoji-only review, kept and represented rather than deleted.';
    }
  }
  var rowBtn = document.getElementById('btn-row');
  if (rowBtn) rowBtn.addEventListener('click', () => setSplit('row'));
  var clusterBtn = document.getElementById('btn-cluster');
  if (clusterBtn) clusterBtn.addEventListener('click', () => setSplit('cluster'));
  setSplit('row');
  var links = Array.prototype.slice.call(document.querySelectorAll('#scenav a[data-target]'));
  if (!links.length || !('IntersectionObserver' in window)) return;
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        links.forEach(function(link){
          var active = link.dataset.target === e.target.id;
          link.classList.toggle('active', active);
          if(active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  }, {rootMargin:'-30% 0px -60% 0px'});
  links.forEach(function(link){
    var target = document.getElementById(link.dataset.target);
    if (target) obs.observe(target);
  });
})();
