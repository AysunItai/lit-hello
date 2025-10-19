import { html, render } from 'lit-html';

let count = 0;
const target = document.createElement('div');

function view() {
  return html`
    <h3>Counter</h3>
    <p>Clicked <strong>${count}</strong> times</p>
    <button @click=${() => { count++; update(); }}>+1</button>
    <button @click=${() => { count = 0; update(); }} style="margin-left:8px">Reset</button>
  `;
}

function update() { render(view(), target); }

export function Counter() {
  update();
  return html`${target}`;
}
