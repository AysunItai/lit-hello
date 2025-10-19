import { html, render } from 'lit-html';
import { Counter } from './modules/Counter.js';
import { TodoList } from './modules/TodoList.js';

const state = {
  name: 'Aysun',
};

function App() {
  return html`
    <div class="card">
      <h2>Hello, ${state.name}!</h2>

      <label>
        Your name:
        <input
          .value=${state.name}
          @input=${e => { state.name = e.target.value; mount(); }}
          placeholder="Type your name" />
      </label>

      <hr />

      ${Counter()}
      <hr />
      ${TodoList()}
    </div>
  `;
}

function mount() {
  render(App(), document.getElementById('app'));
}

mount();
