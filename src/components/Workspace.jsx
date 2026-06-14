import React, { useState } from 'react';
import StepIllustration from './StepIllustrations';
import { PizzaChefMascot, playSound } from './PizzaChef';

// The exact cards from the unarranged worksheet image (first image)
const SCRAMBLED_CARDS = [
  { id: 'roll_dough', title: 'Roll out the dough into a round shape.' },
  { id: 'wash_hands', title: 'Wash your hands' },
  { id: 'sauce', title: 'Spread tomato sauce on the dough' },
  { id: 'make_dough', title: 'Make the dough' },
  { id: 'bake', title: 'Bake in the oven until cooked well' },
  { id: 'cheese', title: 'Grate the cheese and sprinkle on top.' },
  { id: 'eat', title: 'When ready cut into slices and eat.' },
  { id: 'toppings', title: 'Put your toppings on the pizza' },
  { id: 'apron', title: 'Put on your apron' }
];

const CONNECTORS = [
  '1. FIRST',
  '2. SECOND',
  '3. THIRD',
  '4. THEN',
  '5. NEXT',
  '6. THEN',
  '7. NEXT',
  '8. THEN',
  '9. FINALLY'
];

export default function Workspace({ onRunSimulation }) {
  // Array of 9 slots representing the algorithm steps
  const [slots, setSlots] = useState(Array(9).fill(null));
  const [draggedCard, setDraggedCard] = useState(null);
  const [dragOverSlotIdx, setDragOverSlotIdx] = useState(null);

  // Calculate placed card IDs for fast lookup
  const placedIds = slots.filter(card => card !== null).map(card => card.id);

  // Chef Mascot dynamic speech text
  const getChefMessage = () => {
    const placedCount = slots.filter(card => card !== null).length;
    if (placedCount === 0) {
      return "Hello! I'm Chef Algo 🤖. Can you help me arrange these 9 steps to make a delicious pizza? Tap or drag cards to put them in the correct sequence!";
    }
    if (placedCount > 0 && placedCount < 4) {
      return "Fantastic! An algorithm is like a recipe - a list of steps to follow. What should we do next?";
    }
    if (placedCount >= 4 && placedCount < 8) {
      return "You're doing great! Think carefully about the order: can we bake before putting on cheese? Or eat before baking?";
    }
    if (placedCount === 8) {
      return "Just one slot left! Finish the recipe and let's run our algorithm!";
    }
    return "Awesome! All 9 steps are in place. Click 'Bake Pizza! 🍕' to run your recipe code!";
  };

  const getChefExpression = () => {
    const placedCount = slots.filter(card => card !== null).length;
    if (placedCount === 0) return 'thinking';
    if (placedCount === 9) return 'excited';
    return 'happy';
  };

  // Click handler to auto-place card in the first available slot
  const handleCardClick = (card) => {
    if (placedIds.includes(card.id)) return; // Already placed

    const nextEmptyIdx = slots.indexOf(null);
    if (nextEmptyIdx === -1) return; // All slots full

    const newSlots = [...slots];
    newSlots[nextEmptyIdx] = card;
    setSlots(newSlots);
    playSound('click');
  };

  // Remove card from slot when clicked
  const handleRemoveFromSlot = (slotIdx) => {
    if (slots[slotIdx] === null) return;
    const newSlots = [...slots];
    newSlots[slotIdx] = null;
    setSlots(newSlots);
    playSound('pop');
  };

  // Drag and Drop Handlers
  const handleDragStart = (e, card) => {
    setDraggedCard(card);
    e.dataTransfer.setData('text/plain', card.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggedCard(null);
    setDragOverSlotIdx(null);
  };

  const handleDragOver = (e, idx) => {
    e.preventDefault();
    if (slots[idx] !== null) return; // Slot already taken
    setDragOverSlotIdx(idx);
  };

  const handleDragLeave = () => {
    setDragOverSlotIdx(null);
  };

  const handleDrop = (e, idx) => {
    e.preventDefault();
    setDragOverSlotIdx(null);
    if (slots[idx] !== null || !draggedCard) return;

    // Check if card is already placed elsewhere and move it, or place it fresh
    const existingIdx = slots.findIndex(card => card && card.id === draggedCard.id);
    const newSlots = [...slots];

    if (existingIdx !== -1) {
      newSlots[existingIdx] = null;
    }

    newSlots[idx] = draggedCard;
    setSlots(newSlots);
    playSound('click');
  };

  const handleReset = () => {
    setSlots(Array(9).fill(null));
    playSound('pop');
  };

  const isBakeReady = slots.every(card => card !== null);

  return (
    <div className="container" style={{ padding: '16px 24px' }}>
      {/* Chef mascot guide */}
      <PizzaChefMascot text={getChefMessage()} expression={getChefExpression()} />

      <div className="workspace-container">
        {/* Left Side: Sequence Recipe Board */}
        <div className="panel" style={{ minWidth: 0 }}>
          <div className="panel-header">
            <h3 className="panel-title">
              <span>📋</span> Your Pizza Algorithm
            </h3>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              {slots.filter(c => c !== null).length}/9 Steps Placed
            </span>
          </div>

          <div className="slots-container">
            {slots.map((card, idx) => (
              <div key={idx} className="slot-row">
                <div className="slot-number">{idx + 1}</div>
                <div
                  className={`slot-box ${dragOverSlotIdx === idx ? 'drag-over' : ''}`}
                  onDragOver={(e) => handleDragOver(e, idx)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, idx)}
                >
                  {card ? (
                    <div 
                      className="chef-card in-slot"
                      onClick={() => handleRemoveFromSlot(idx)}
                      title="Click to remove from recipe"
                    >
                      <div className="card-img-container">
                        <StepIllustration name={card.id} />
                      </div>
                      <div className="card-content">
                        {card.title}
                      </div>
                      <span className="card-actions-hint" style={{ color: 'var(--color-red)' }}>
                        ❌ Remove
                      </span>
                    </div>
                  ) : (
                    <span className="slot-label">
                      {CONNECTORS[idx]} - Drop step here
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="workspace-controls">
            <button className="btn-neo btn-red" onClick={handleReset}>
              🗑️ Clear Recipe
            </button>
            <button
              className="btn-neo btn-teal"
              disabled={!isBakeReady}
              onClick={() => onRunSimulation(slots)}
            >
              🚀 Bake Pizza! 🍕
            </button>
          </div>
        </div>

        {/* Right Side: Scrambled Steps Basket */}
        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">
              <span>🧺</span> Scrambled Steps Basket
            </h3>
          </div>
          <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '16px' }}>
            Tap a card to auto-place it in the next empty slot, or drag them onto the recipe board on the left.
          </p>

          <div className="cards-grid">
            {SCRAMBLED_CARDS.map((card) => {
              const isPlaced = placedIds.includes(card.id);
              return (
                <div
                  key={card.id}
                  draggable={!isPlaced}
                  className={`chef-card ${isPlaced ? 'placed' : ''}`}
                  onDragStart={(e) => handleDragStart(e, card)}
                  onDragEnd={handleDragEnd}
                  onClick={() => handleCardClick(card)}
                  title={isPlaced ? "Already placed in recipe" : "Drag or Tap to place"}
                >
                  <div className="card-img-container">
                    <StepIllustration name={card.id} />
                  </div>
                  <div className="card-content">
                    {card.title}
                  </div>
                  {!isPlaced && (
                    <span className="card-actions-hint">
                      🖱️ Tap to place
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
