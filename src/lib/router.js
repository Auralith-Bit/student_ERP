/* ============================= STUDENT ERP — ROUTER ============================= */
let state = { id: 'sp-home', v: 0 };
const listeners = new Set();

export function subscribe(fn){
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getState(){
  return state;
}

function emit(){
  listeners.forEach(fn => fn(state));
}

export function go(id){
  state = { id, v: state.v + 1 };
  if (typeof window !== 'undefined') window.currentView = id;
  emit();
  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  return id;
}

export const renderView = go;

if (typeof window !== 'undefined') {
  window.go = go;
  window.renderView = go;
  window.currentView = 'sp-home';
}
