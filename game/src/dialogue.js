// Dialogue: the paper card under the scene where Mara speaks,
// and the satchel strip that shows what the player carries.

import { ITEMS } from './state.js';

export function showDialogue(speaker, line) {
  const speakerEl = document.getElementById('speaker');
  const lineEl = document.getElementById('line');
  const statusEl = document.getElementById('status');
  speakerEl.textContent = speaker;
  lineEl.textContent = line;
  statusEl.textContent = `${speaker}: ${line}`;
}

/** Draw the two satchel slots from the state. Filled slots show the
 *  object's icon and name; empty ones stay dashed outlines. */
export function renderInventory(state) {
  for (const item of Object.values(ITEMS)) {
    const slot = document.getElementById(`slot-${item.id}`);
    const held = item.id === 'matches' ? state.hasMatches : state.hasOil;
    const selected = state.selectedItem === item.id;
    slot.classList.toggle('filled', held);
    slot.classList.toggle('selected', selected && held);
    if (held) {
      slot.innerHTML = '';
      const icon = document.createElement('span');
      icon.className = 'item-icon';
      icon.textContent = item.icon;
      const name = document.createElement('span');
      name.className = 'item-name';
      name.textContent = item.name;
      slot.append(icon, name);
    } else {
      slot.innerHTML = '';
      const empty = document.createElement('span');
      empty.className = 'slot-empty';
      empty.textContent = 'empty';
      slot.append(empty);
    }
  }
}

/** Mark one satchel object as selected and describe it in the dialogue. */
export function selectInventoryItem(state, itemId) {
  const item = ITEMS[itemId];
  if (!item) return;
  const held = itemId === 'matches' ? state.hasMatches : state.hasOil;
  if (!held) return;
  state.selectedItem = state.selectedItem === itemId ? null : itemId;
  renderInventory(state);
  if (state.selectedItem) showDialogue(item.name, item.blurb);
}
