/* ============ The bill page: letter, address lists, sharing ============
   Needs mps.js (the address lists). Nothing typed here leaves the browser. */
(function(){
'use strict';
function $(id){ return document.getElementById(id); }

/* open and close every part of the bill */
var parts = document.querySelectorAll('#bill details');
$('expand-all').addEventListener('click', function(){ parts.forEach(function(d){ d.open = true; }); });
$('collapse-all').addEventListener('click', function(){ parts.forEach(function(d){ d.open = false; }); });

/* copy text; if the browser refuses, select it so Ctrl+C works */
function copy(text, node, msg, done){
  function ok(){ msg(done); }
  function select(){
    if (node.select) node.select();
    else { var s = getSelection(), r = document.createRange(); r.selectNodeContents(node); s.removeAllRanges(); s.addRange(r); }
    msg('Text selected, press Ctrl+C to copy.');
  }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, select);
  else select();
}
function flash(el, text, back){ el.textContent = text; setTimeout(function(){ el.textContent = back; }, 4000); }

/* the letter: name and address drop in as you type */
var body = $('email-body'), TEMPLATE = body.textContent, nameEl = $('in-name'), addrEl = $('in-addr');
var SUBJECT = 'Please support a Political Integrity (Misinformation Accountability) Bill';
function letter(){
  var n = nameEl.value.trim(), a = addrEl.value.trim();
  return TEMPLATE.replace('[Your name]', function(m){ return n || m; }).replace('[Your address]', function(m){ return a || m; });
}
function refresh(){
  body.textContent = letter();
  $('mailto-email').href = 'mailto:?subject=' + encodeURIComponent(SUBJECT) + '&body=' + encodeURIComponent(letter());
}
nameEl.addEventListener('input', refresh);
addrEl.addEventListener('input', refresh);
refresh();
$('copy-email').addEventListener('click', function(){
  copy(letter(), body, function(t){ flash($('copy-status'), t, ''); }, 'Email copied to your clipboard.');
});

/* address lists by party */
MPS.forEach(function(party){
  var addrs = party.m.map(function(x){ return x[1]; }).join(', ');
  var d = document.createElement('details');
  d.className = 'party';
  d.innerHTML = '<summary><span class="chev" aria-hidden="true">▸</span><span class="pName"></span><small></small><button type="button" class="miniBtn">Copy addresses</button></summary>' +
    '<div class="partyIn"><p></p><textarea readonly rows="3"></textarea></div>';
  d.querySelector('.pName').textContent = party.p;
  d.querySelector('small').textContent = party.m.length + ' of ' + party.of + ' MPs';
  d.querySelector('p').textContent = party.m.map(function(x){ return x[0]; }).join(' · ');
  var ta = d.querySelector('textarea'), b = d.querySelector('button');
  ta.value = addrs; ta.setAttribute('aria-label', party.p + ' addresses');
  b.addEventListener('click', function(e){
    e.preventDefault(); e.stopPropagation();
    copy(addrs, ta, function(t){ if (/selected/.test(t)) d.open = true; flash(b, t, 'Copy addresses'); }, 'Copied ' + party.m.length);
  });
  $('mp-lists').appendChild(d);
});

/* sharing */
var url = SITE + '/bill/';
document.querySelectorAll('[data-share]').forEach(function(a){ a.href = a.dataset.share + encodeURIComponent(url); });
$('share-link').addEventListener('click', function(){
  copy(url, $('share-msg'), function(t){ flash($('share-msg'), t, ''); }, 'Link copied. Paste it into a message, story or bio.');
});
})();
