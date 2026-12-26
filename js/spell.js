'use strict';
/* Spelling a word out of a few letters. S.spell({ letters, msg }) gives the word, or null for "not yet". */
{
const S = window.UM, $ = id => document.getElementById(id);
S.spell = o => new Promise(done => {
  const L = o.letters.split(''), put = []; $('spmsg').textContent = o.msg; $('spell').hidden = false; $('spdo').textContent = o.go || 'Sign it';
  const show = () => {
    $('sptiles').replaceChildren(...L.map((c, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 't'; b.textContent = c; b.dataset.l = c; b.disabled = put.includes(i); b.onclick = () => { S.A.play('tap'); put.push(i); show(); }; return b; }));
    $('spline').replaceChildren(...L.map((_, n) => { const b = document.createElement('button'); b.type = 'button'; b.className = 't'; b.textContent = put[n] === undefined ? '' : L[put[n]]; b.setAttribute('aria-label', put[n] === undefined ? 'Empty' : 'Take back ' + L[put[n]]); b.onclick = () => { if (put[n] === undefined) return; S.A.play('tap'); put.splice(n, 1); show(); }; return b; }));
    $('spdo').disabled = put.length < L.length;
  };
  const end = v => { $('spell').hidden = true; $('spdo').onclick = $('spno').onclick = null; done(v); };
  $('spdo').onclick = () => { S.A.play('tap'); end(put.map(i => L[i]).join('')); }; $('spno').onclick = () => { S.A.play('tap'); end(null); }; show();
});
}
