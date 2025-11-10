import React from 'react';
import { TEXTS } from '../utils/constants.js';

export function InteractiveChips({ onChipClick }) {
  return (
    <div className="interactive-chips">
      {TEXTS.home.chips.map((chip) => (
        <button
          key={chip.action}
          className="chip-button"
          onClick={() => onChipClick(chip.action)}
        >
          {chip.label}
        </button>
      ))}
    </div>
  );
}

export default InteractiveChips;
