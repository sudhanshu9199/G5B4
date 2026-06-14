import React, { useState, useEffect } from 'react';
import StepIllustration from './StepIllustrations';
import { playSound, ChefAlgoSprite } from './PizzaChef';
import confetti from 'canvas-confetti';

const CORRECT_IDS = ['apron', 'wash_hands', 'make_dough', 'roll_dough', 'sauce', 'toppings', 'cheese', 'bake', 'eat'];

export default function PizzaSimulator({ userSequence, onClose, onSuccess }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [status, setStatus] = useState('running'); // 'running' | 'failed' | 'success'
  const [failureInfo, setFailureInfo] = useState({ reason: '', disasterSvg: '', stepName: '' });
  const [activeIllustration, setActiveIllustration] = useState('apron');

  // Trigger step updates
  useEffect(() => {
    if (status !== 'running') return;

    if (stepIndex >= 9) {
      // Completed all steps successfully!
      setStatus('success');
      playSound('success');
      // Fire confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
      if (onSuccess) onSuccess();
      return;
    }

    const currentCard = userSequence[stepIndex];
    const correctId = CORRECT_IDS[stepIndex];

    // Check if this step is correct
    if (currentCard.id !== correctId) {
      // Failed! Determine the disaster reason
      const info = getDisasterReason(stepIndex, currentCard.id, currentCard.title);
      setFailureInfo({
        reason: info.reason,
        disasterSvg: info.disasterSvg,
        stepName: currentCard.title
      });
      setActiveIllustration(info.disasterSvg);
      setStatus('failed');
      playSound('error');
      return;
    }

    // Otherwise, play this step
    setActiveIllustration(currentCard.id);
    if (currentCard.id === 'bake') {
      playSound('baking');
    } else {
      playSound('click');
    }

    // Schedule next step
    const delay = currentCard.id === 'bake' ? 2200 : 1500; // baking takes slightly longer for effect
    const timer = setTimeout(() => {
      setStepIndex(prev => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [stepIndex, status, userSequence, onSuccess]);

  // Generate humorous and educational feedback for broken sequence
  const getDisasterReason = (correctIndex, placedId, placedTitle) => {
    switch (correctIndex) {
      case 0: // Should be 'apron'
        return {
          reason: `Whoops! You started preparing food with "${placedTitle}" instead of putting on your apron first! You got sticky dough and red sauce all over your clean clothes! 👕🍅`,
          disasterSvg: 'messy_shirt'
        };
      case 1: // Should be 'wash_hands'
        return {
          reason: `Yuck! You started making the pizza with "${placedTitle}" without washing your hands first! Now, green germ monsters have crawled all over your food! 🦠👾`,
          disasterSvg: 'germs_pizza'
        };
      case 2: // Should be 'make_dough'
        if (placedId === 'roll_dough') {
          return {
            reason: `Wait a minute! You tried to roll out the dough, but you haven't made any dough yet! You are just rolling rolling-pin over empty table air! 🌬️`,
            disasterSvg: 'empty_air'
          };
        }
        if (placedId === 'sauce') {
          return {
            reason: `Oh no! You tried to spread tomato sauce, but there is no dough! You just splashed sauce all over the bare table! What a sticky mess! 🍅🥞`,
            disasterSvg: 'empty_air'
          };
        }
        return {
          reason: `Hold on! You cannot do "${placedTitle}" because you don't even have dough yet. You need to make the dough first! 🥣`,
          disasterSvg: 'raw_dough'
        };
      case 3: // Should be 'roll_dough'
        if (placedId === 'sauce') {
          return {
            reason: `Oops! Spreading sauce on a round, unrolled ball of dough made a sticky red dough ball instead of a flat pizza base! 🔴`,
            disasterSvg: 'raw_dough'
          };
        }
        if (placedId === 'bake') {
          return {
            reason: `Wait! You put the thick ball of dough directly into the oven without rolling it flat! It baked into a rock-hard bread ball! Ouch, my teeth! 🪨`,
            disasterSvg: 'bread_ball'
          };
        }
        return {
          reason: `Oh no! You need to roll out the dough into a flat, round shape before you can do "${placedTitle}". Otherwise, it won't cook right! 🍕`,
          disasterSvg: 'raw_dough'
        };
      case 4: // Should be 'sauce'
        if (placedId === 'toppings' || placedId === 'cheese') {
          return {
            reason: `Whoops! You put toppings directly on the dry, un-sauced dough! The toppings flew right off when moving it, and it tastes like dry crackers! 🍘`,
            disasterSvg: 'raw_dough'
          };
        }
        if (placedId === 'bake') {
          return {
            reason: `Hold on! You baked the dough without spreading tomato sauce first! It baked into a dry, plain flatbread with no flavor! 🥖`,
            disasterSvg: 'plain_bread'
          };
        }
        return {
          reason: `Oops! You should spread delicious tomato sauce on your flat dough before you do "${placedTitle}"! 🍅`,
          disasterSvg: 'raw_dough'
        };
      case 5: // Should be 'toppings'
        if (placedId === 'cheese') {
          return {
            reason: `Almost! You grated cheese before putting the toppings. In our recipe, we put toppings first, and then grate cheese on top so the melting cheese holds the toppings in place! 🧀`,
            disasterSvg: 'cheese'
          };
        }
        if (placedId === 'bake') {
          return {
            reason: `Wait! You put the pizza in the oven with just sauce, but no toppings or cheese! You baked plain, dry tomato bread! 🍞`,
            disasterSvg: 'plain_bread'
          };
        }
        return {
          reason: `Oops! You should add all your delicious toppings before you do "${placedTitle}"! 🍄`,
          disasterSvg: 'raw_dough'
        };
      case 6: // Should be 'cheese'
        if (placedId === 'bake') {
          return {
            reason: `Wait! You baked the pizza without cheese! A pizza without cheese is just baked bread and tomato sauce. It needs cheese to melt! 🧀❌`,
            disasterSvg: 'plain_bread'
          };
        }
        return {
          reason: `Hold on! You need to grate the cheese on top of your ingredients before you do "${placedTitle}"! 🧀`,
          disasterSvg: 'raw_dough'
        };
      case 7: // Should be 'bake'
        if (placedId === 'eat') {
          return {
            reason: `Yuck! You tried to eat a raw pizza! The dough is cold, sticky, and uncooked. Your tummy is going to ache! 🤢🤒`,
            disasterSvg: 'raw_dough'
          };
        }
        return {
          reason: `Wait! You must bake the pizza in the hot oven to melt the cheese and cook the dough before you can do "${placedTitle}"! 🔥`,
          disasterSvg: 'raw_dough'
        };
      case 8: // Should be 'eat'
        return {
          reason: `Wait! You are trying to do "${placedTitle}" at the very end after eating? The pizza is already in your tummy! 😋`,
          disasterSvg: 'messy_shirt'
        };
      default:
        return {
          reason: `Whoops! This step didn't follow the right recipe sequence. The algorithm broke here! 🤖`,
          disasterSvg: 'raw_dough'
        };
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="simulator-header">
          <div style={{ width: 44, height: 44, display: 'flex', alignItems: 'center' }}>
            <ChefAlgoSprite expression={status === 'running' ? 'excited' : status === 'success' ? 'excited' : 'sad'} size={40} />
          </div>
          <h2 className="simulator-title">
            {status === 'running' && 'Baking Simulator 🤖🔥'}
            {status === 'failed' && 'Algorithm Error! 💥'}
            {status === 'success' && 'Delicious Success! 🎉'}
          </h2>
        </div>

        <div className="simulator-body">
          {status === 'running' && (
            <>
              <p style={{ fontSize: '1.2rem', fontWeight: 600 }}>
                Chef Algo is running your instructions... Let's see if the sequence works!
              </p>
              
              <div className={`simulator-stage-box ${activeIllustration === 'bake' ? 'glow-oven' : ''}`}>
                <StepIllustration name={activeIllustration} />
              </div>

              <div className="simulator-step-desc">
                Step {stepIndex + 1}: {userSequence[stepIndex]?.title}
              </div>

              <div style={{ display: 'flex', gap: 6, justifyContent: 'center', margin: '8px 0' }}>
                {CORRECT_IDS.map((_, idx) => (
                  <div 
                    key={idx}
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: '50%',
                      border: '2px solid var(--border-color)',
                      backgroundColor: idx === stepIndex ? 'var(--color-gold)' : idx < stepIndex ? 'var(--color-teal)' : '#E2E4E9',
                      transform: idx === stepIndex ? 'scale(1.2)' : 'none',
                      transition: 'all 0.2s'
                    }}
                  />
                ))}
              </div>
            </>
          )}

          {status === 'failed' && (
            <>
              <div className="simulator-stage-box" style={{ backgroundColor: 'var(--color-red-light)' }}>
                <StepIllustration name={activeIllustration} />
              </div>

              <div style={{ textAlign: 'left', width: '100%', padding: '0 12px' }}>
                <h3 className="disaster-title">Disaster at Step {stepIndex + 1}!</h3>
                <div 
                  style={{
                    backgroundColor: 'var(--color-red-light)',
                    border: '2px solid var(--color-red)',
                    borderRadius: '16px',
                    padding: '16px',
                    marginTop: '8px',
                    boxShadow: '0 4px 0 var(--color-red)'
                  }}
                >
                  <p className="disaster-desc" style={{ color: 'var(--text-dark)', margin: 0 }}>
                    {failureInfo.reason}
                  </p>
                </div>
              </div>

              <p style={{ fontWeight: 600, color: 'var(--text-muted)', fontSize: '1.05rem', margin: '8px 0 0 0' }}>
                💡 <strong>Remember:</strong> A computer or a recipe needs instructions in the exact right **Sequence**! If we mix them up, our "program" fails.
              </p>

              <button className="btn-neo btn-red" onClick={onClose} style={{ marginTop: '12px' }}>
                🔧 Debug My Algorithm!
              </button>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="simulator-stage-box" style={{ backgroundColor: 'var(--color-green-light)', animation: 'bounceGentle 3s ease-in-out infinite' }}>
                <StepIllustration name="eat" />
              </div>

              <div style={{ textAlign: 'left', width: '100%', padding: '0 12px' }}>
                <span className="success-badge">Algorithm Mastered!</span>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '8px 0 4px 0', color: 'var(--color-green)' }}>
                  Perfect Pizza! 🍕🏆
                </h3>
                <p style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                  You followed the steps in the exact correct sequence! Chef Algo is extremely proud. The pizza is hot, cheesy, and delicious!
                </p>
              </div>

              <button className="btn-neo btn-green" onClick={onClose}>
                Next: What Did We Learn? 🎓
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
