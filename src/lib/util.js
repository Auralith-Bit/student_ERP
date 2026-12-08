/* ============================= STUDENT ERP — SMALL HELPERS ============================= */
export function initials(name){
  return name
    .split(' ')
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function esc(s){
  return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
}

export function tagClass(s){
  return s === 'Approved' ? 'ok'
    : s === 'Pending' ? 'warn'
    : s === 'Rejected' ? 'bad'
    : s === 'Submitted' ? 'ok'
    : s === 'Present' ? 'ok'
    : s === 'Late' ? 'warn'
    : s === 'Absent' ? 'bad'
    : s === 'Upcoming' ? 'ok'
    : s === 'Completed' ? 'info'
    : s === 'Returned' ? 'ok'
    : s === 'Issued' ? 'warn'
    : 'info';
}

export function toast(msg, type){
  const host = document.getElementById('toastHost');
  if(!host) return;
  const el = document.createElement('div');
  el.className = 'toast' + (type === 'ok' ? ' ok' : '');
  el.innerHTML = `<span class="dot"></span>${esc(msg)}`;
  host.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 320);
  }, 2400);
}