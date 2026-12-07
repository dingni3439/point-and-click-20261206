// GameState: everything the cottage remembers.
// The lamp lights only when the satchel holds both the matches and the
// oil can. Mara's lines change with what the player has already done,
// so she remembers the visit instead of repeating one greeting.

export const ITEMS = {
  matches: {
    id: 'matches',
    name: 'Matches',
    icon: '🕯',
    blurb: 'Matches — a small box, dry and ready. One strike and the wick will catch.',
  },
  oil: {
    id: 'oil',
    name: 'Oil Can',
    icon: '🛢',
    blurb: 'Oil Can — brass, still half full. Enough to fill the lamp and keep it burning.',
  },
};

export const LINES = {
  intro: 'Evening, traveller. The lamp\u2019s gone out, and the light must shine tonight.',
  cupboard: 'The matches \u2014 right where I left them.',
  oilcan: 'The brass oil can. Still half full \u2014 good.',
  lampCold: 'Cold and dark. It needs oil and a match.',
  lampNeedsMatches: 'The lamp has oil now, but no spark. Fetch the matches.',
  lampNeedsOil: 'The wick is dry. The oil can is up on the shelf.',
  lampLit: 'There she burns. The light is on its way home.',
  maraStart: 'Evening, traveller. The lamp\u2019s gone out and the light must shine tonight.',
  maraMatches: 'You\u2019ve got the matches. Now the oil can, up on the shelf.',
  maraOil: 'Oil and matches \u2014 light the lamp and the beam will answer.',
  maraLit: 'There she burns. The light is on its way home.',
  lampAlreadyLit: 'The lamp burns bright. The beam is already on its way.',
};

export function createGameState() {
  return {
    hasMatches: false,
    hasOil: false,
    lampLit: false,
    cupboardOpened: false,
    oilTaken: false,
    selectedItem: null,
  };
}

/** What Mara says when talked to, from what the player has already done. */
export function maraLine(state) {
  if (state.lampLit) return LINES.maraLit;
  if (state.hasMatches && state.hasOil) return LINES.maraOil;
  if (state.hasMatches) return LINES.maraMatches;
  return LINES.maraStart;
}

/** What the lamp answers when used, from what the satchel holds. */
export function lampLine(state) {
  if (state.lampLit) return LINES.lampAlreadyLit;
  if (state.hasMatches && state.hasOil) return LINES.lampLit;
  if (state.hasOil) return LINES.lampNeedsMatches;
  if (state.hasMatches) return LINES.lampNeedsOil;
  return LINES.lampCold;
}

/** True once the lamp can be lit: both objects are in the satchel. */
export function canLightLamp(state) {
  return state.hasMatches && state.hasOil && !state.lampLit;
}
