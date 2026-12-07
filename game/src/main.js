// Main: the cottage itself. Wires the hotspots to the story —
// take the matches from the cupboard, take the oil can from the
// shelf, light the lamp — and Mara, who remembers what you did.

import { createGameState, LINES, maraLine, lampLine, canLightLamp } from './state.js';
import { showDialogue, renderInventory, selectInventoryItem } from './dialogue.js';
import { wireHotspots, markHotspotDone } from './hotspots.js';

const state = createGameState();

function openCupboard() {
  if (state.hasMatches) {
    showDialogue('Mara', 'The drawer is empty now \u2014 you already took the matches.');
    return;
  }
  state.hasMatches = true;
  state.cupboardOpened = true;
  document.getElementById('cupboard-drawer').setAttribute('transform', 'translate(0 26)');
  document.getElementById('cupboard-matches').setAttribute('opacity', '1');
  renderInventory(state);
  markHotspotDone('cupboard');
  showDialogue('Mara', LINES.cupboard);
}

function takeOilCan() {
  if (state.hasOil) {
    showDialogue('Mara', 'The shelf holds only a jar and a book now.');
    return;
  }
  state.hasOil = true;
  state.oilTaken = true;
  document.getElementById('oilcan-art').setAttribute('opacity', '0');
  renderInventory(state);
  markHotspotDone('oilcan');
  showDialogue('Mara', LINES.oilcan);
}

function lightLamp() {
  if (canLightLamp(state)) {
    state.lampLit = true;
    document.getElementById('lamp-flame').setAttribute('opacity', '1');
    document.getElementById('lamp-glow').setAttribute('opacity', '0.85');
    document.getElementById('beam').setAttribute('opacity', '0.9');
    document.getElementById('banner').hidden = false;
    markHotspotDone('lamp');
    showDialogue('Mara', LINES.lampLit);
    return;
  }
  showDialogue('Mara', lampLine(state));
}

function talkToMara() {
  showDialogue('Mara', maraLine(state));
}

function resetGame() {
  state.hasMatches = false;
  state.hasOil = false;
  state.lampLit = false;
  state.cupboardOpened = false;
  state.oilTaken = false;
  state.selectedItem = null;
  document.getElementById('cupboard-drawer').removeAttribute('transform');
  document.getElementById('cupboard-matches').setAttribute('opacity', '0');
  document.getElementById('oilcan-art').setAttribute('opacity', '1');
  document.getElementById('lamp-flame').setAttribute('opacity', '0');
  document.getElementById('lamp-glow').setAttribute('opacity', '0');
  document.getElementById('beam').setAttribute('opacity', '0.12');
  document.getElementById('banner').hidden = true;
  for (const el of document.querySelectorAll('.hotspot')) el.classList.remove('done');
  renderInventory(state);
  showDialogue('Mara', LINES.intro);
}

wireHotspots({
  cupboard: openCupboard,
  oilcan: takeOilCan,
  lamp: lightLamp,
  mara: talkToMara,
});

for (const slot of document.querySelectorAll('.slot')) {
  slot.addEventListener('click', () => selectInventoryItem(state, slot.dataset.item));
}

document.getElementById('again').addEventListener('click', resetGame);

renderInventory(state);
showDialogue('Mara', LINES.intro);
