import { html, render, nothing } from 'lit-html';

const target = document.createElement('div');
let todos = ['learn lit-html', 'ship a feature'];
let draft = '';

function view() {
  return html`
    <h3>Todo List</h3>
    <label>
      <input
        placeholder="Add todo"
        .value=${draft}
        @keydown=${e => { if (e.key === 'Enter') add(); }}
        @input=${e => { draft = e.target.value; update(); }} />
    </label>
    <button @click=${add} style="margin-left:8px">Add</button>

    ${todos.length
      ? html`<ul>
          ${todos.map((t, i) => html`
            <li>
              ${t}
              <button @click=${() => remove(i)} style="margin-left:8px">Remove</button>
            </li>
          `)}
        </ul>`
      : html`<p>${nothing}No todos yet.</p>`
    }
  `;
}

function add() {
  const v = draft.trim();
  if (!v) return;
  todos = [v, ...todos];
  draft = '';
  update();
}

function remove(i) {
  todos = todos.filter((_, idx) => idx !== i);
  update();
}

function update() { render(view(), target); }

export function TodoList() {
  update();
  return html`${target}`;
}
