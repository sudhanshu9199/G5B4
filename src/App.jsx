import React, { useState } from 'react';
import Workspace from './components/Workspace';
import PizzaSimulator from './components/PizzaSimulator';
import { ChefAlgoSprite, playSound } from './components/PizzaChef';
import './App.css';

export default function App() {
  const [screen, setScreen] = useState('intro'); // 'intro' | 'game' | 'quiz' | 'victory'
  const [userSequence, setUserSequence] = useState([]);
  const [isSimulating, setIsSimulating] = useState(false);
  
  // Quiz State
  const [q1Answer, setQ1Answer] = useState(null);
  const [q2Answer, setQ2Answer] = useState(null);

  const startCooking = () => {
    playSound('click');
    setScreen('game');
  };

  const handleRunSimulation = (slots) => {
    setUserSequence(slots);
    setIsSimulating(true);
  };

  const handleSimulationSuccess = () => {
    // Will transition to quiz once they click the success button in the simulator
  };

  const goToQuiz = () => {
    playSound('click');
    setIsSimulating(false);
    setScreen('quiz');
  };

  const handleQ1Select = (ans) => {
    if (q1Answer !== null) return; // Only allow one selection
    setQ1Answer(ans);
    if (ans === 'B') {
      playSound('correct');
    } else {
      playSound('error');
    }
  };

  const handleQ2Select = (ans) => {
    if (q2Answer !== null) return;
    setQ2Answer(ans);
    if (ans === 'B') {
      playSound('correct');
    } else {
      playSound('error');
    }
  };

  const finishQuiz = () => {
    playSound('success');
    setScreen('victory');
  };

  const resetGame = () => {
    playSound('pop');
    setScreen('intro');
    setUserSequence([]);
    setIsSimulating(false);
    setQ1Answer(null);
    setQ2Answer(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Header Bar */}
      <header className="game-header">
        <h1 className="game-title" onClick={resetGame}>
          🍕 Chef Algo's Pizza Academy
          <span>Grade 5 Computational Thinking</span>
        </h1>
        {screen === 'game' && (
          <div className="progress-header">
            <span className="progress-text">Progress:</span>
            <div className="progress-track">
              <div 
                className="progress-bar" 
                style={{ width: `${(userSequence.filter(Boolean).length / 9) * 100}%` }}
              />
            </div>
          </div>
        )}
      </header>

      {/* Main Container */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        
        {/* SCREEN 1: INTRO SCREEN */}
        {screen === 'intro' && (
          <div className="screen">
            <div className="intro-box">
              <span className="intro-badge">Chapter: Understand Algorithm</span>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '8px', color: 'var(--text-dark)' }}>
                Help Chef Algo Fix the Pizza Robot! 🤖🍕
              </h2>
              <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '640px', margin: '0 auto 24px auto' }}>
                Oh no! Our kitchen cooking robot has had its database scrambled. If we don't follow the exact recipe steps, our pizza will come out all wrong!
              </p>

              <div className="chef-showcase">
                <div 
                  className="animated-float" 
                  style={{
                    width: 120,
                    height: 120,
                    margin: '0 auto',
                    border: '3px solid var(--border-color)',
                    backgroundColor: 'var(--color-gold-light)',
                    borderRadius: '28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-md)',
                    padding: '8px'
                  }}
                >
                  <ChefAlgoSprite expression="thinking" size={100} />
                </div>
                <div 
                  className="chef-bubble" 
                  style={{
                    maxWidth: '480px',
                    margin: '16px auto 0 auto',
                    borderRadius: '16px',
                    textAlign: 'center'
                  }}
                >
                  <p style={{ margin: 0 }}>
                    "Can you arrange the 9 steps in the correct order to bake a delicious pizza?"
                  </p>
                </div>
              </div>

              {/* Kid-Friendly Definitions */}
              <div className="intro-concept-cards">
                <div className="concept-card">
                  <h3 style={{ color: 'var(--color-blue)' }}>
                    <span>📜</span> What is an Algorithm?
                  </h3>
                  <p style={{ fontSize: '1.05rem', margin: 0, fontWeight: 600 }}>
                    An **Algorithm** is simply a step-by-step list of instructions to complete a task. Just like a recipe!
                  </p>
                </div>

                <div className="concept-card alt">
                  <h3 style={{ color: 'var(--color-pink)' }}>
                    <span>🔢</span> What is a Sequence?
                  </h3>
                  <p style={{ fontSize: '1.05rem', margin: 0, fontWeight: 600 }}>
                    A **Sequence** is the exact order in which steps must happen. If you mix up the order, the program fails!
                  </p>
                </div>
              </div>

              <button className="btn-neo btn-teal" onClick={startCooking} style={{ fontSize: '1.4rem', padding: '16px 36px' }}>
                Start Baking! 🚀
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 2: GAMEPLAY WORKSPACE */}
        {screen === 'game' && (
          <Workspace 
            onRunSimulation={handleRunSimulation} 
            userSequence={userSequence}
            setUserSequence={setUserSequence}
          />
        )}

        {/* SCREEN 3: LESSON QUIZ */}
        {screen === 'quiz' && (
          <div className="screen">
            <div className="quiz-box">
              <span className="intro-badge" style={{ backgroundColor: 'var(--color-gold-light)', color: 'var(--color-gold)', borderColor: 'var(--color-gold)' }}>
                Mastery Quiz 🎓
              </span>
              <h2 style={{ fontSize: '2.2rem', marginBottom: '8px' }}>
                Let's Check Your Culinary Logic!
              </h2>
              <p style={{ color: 'var(--text-muted)', fontWeight: 600, marginBottom: '24px' }}>
                Answer these 2 simple questions to lock in your official Algorithm Certificate!
              </p>

              {/* Question 1 */}
              <div className="summary-card" style={{ backgroundColor: '#FFFFFF', border: '3px solid var(--border-color)', borderRadius: '24px', padding: '24px', marginBottom: '24px', boxShadow: 'var(--shadow-sm)' }}>
                <div className="quiz-question">
                  1. When you created the pizza recipe, what did you write for Chef Algo?
                </div>
                <div className="quiz-options">
                  <button 
                    className={`quiz-option ${q1Answer === 'A' ? 'incorrect' : ''}`}
                    onClick={() => handleQ1Select('A')}
                    disabled={q1Answer !== null}
                  >
                    🍕 A list of random pizza toppings
                  </button>
                  <button 
                    className={`quiz-option ${q1Answer === 'B' ? 'correct' : ''}`}
                    onClick={() => handleQ1Select('B')}
                    disabled={q1Answer !== null}
                  >
                    📜 An **Algorithm** (a step-by-step set of instructions)
                  </button>
                  <button 
                    className={`quiz-option ${q1Answer === 'C' ? 'incorrect' : ''}`}
                    onClick={() => handleQ1Select('C')}
                    disabled={q1Answer !== null}
                  >
                    🤖 A secret passcode for a kitchen robot
                  </button>
                  <button 
                    className={`quiz-option ${q1Answer === 'D' ? 'incorrect' : ''}`}
                    onClick={() => handleQ1Select('D')}
                    disabled={q1Answer !== null}
                  >
                    🔥 A temperature dial for the oven
                  </button>
                </div>
                {q1Answer !== null && (
                  <div style={{ marginTop: '16px', fontWeight: 600, color: q1Answer === 'B' ? 'var(--color-green)' : 'var(--color-red)' }}>
                    {q1Answer === 'B' 
                      ? "✨ Spot on! The recipe is a step-by-step list of instructions, which is an Algorithm!" 
                      : "❌ Not quite! Remember, a step-by-step recipe is called an Algorithm."
                    }
                  </div>
                )}
              </div>

              {/* Question 2 */}
              <div className="summary-card" style={{ backgroundColor: '#FFFFFF', border: '3px solid var(--border-color)', borderRadius: '24px', padding: '24px', marginBottom: '24px', boxShadow: 'var(--shadow-sm)' }}>
                <div className="quiz-question">
                  2. Why did the pizza fail when steps were out of order?
                </div>
                <div className="quiz-options">
                  <button 
                    className={`quiz-option ${q2Answer === 'A' ? 'incorrect' : ''}`}
                    onClick={() => handleQ2Select('A')}
                    disabled={q2Answer !== null}
                  >
                    ⚡ The robot ran out of battery power
                  </button>
                  <button 
                    className={`quiz-option ${q2Answer === 'B' ? 'correct' : ''}`}
                    onClick={() => handleQ2Select('B')}
                    disabled={q2Answer !== null}
                  >
                    🔢 Because the steps were in the wrong **Sequence** (order)
                  </button>
                  <button 
                    className={`quiz-option ${q2Answer === 'C' ? 'incorrect' : ''}`}
                    onClick={() => handleQ2Select('C')}
                    disabled={q2Answer !== null}
                  >
                    🧀 The cheese was too cold to melt
                  </button>
                  <button 
                    className={`quiz-option ${q2Answer === 'D' ? 'incorrect' : ''}`}
                    onClick={() => handleQ2Select('D')}
                    disabled={q2Answer !== null}
                  >
                    🚪 The oven door was closed
                  </button>
                </div>
                {q2Answer !== null && (
                  <div style={{ marginTop: '16px', fontWeight: 600, color: q2Answer === 'B' ? 'var(--color-green)' : 'var(--color-red)' }}>
                    {q2Answer === 'B' 
                      ? "✨ Exactly! Sequence means the order of steps. If the sequence is wrong, everything goes wrong!" 
                      : "❌ Try again! The pizza failed because we did steps in the wrong order, which is the Sequence."
                    }
                  </div>
                )}
              </div>

              {/* Finish Button */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                <button 
                  className="btn-neo btn-purple" 
                  disabled={q1Answer === null || q2Answer === null}
                  onClick={finishQuiz}
                >
                  Claim My Reward! 🏆
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 4: VICTORY SCREEN / CERTIFICATE */}
        {screen === 'victory' && (
          <div className="screen">
            <div className="intro-box" style={{ maxWidth: '750px', border: '5px solid var(--border-color)', background: 'linear-gradient(135deg, #FFFDF9 0%, #FFF5E5 100%)' }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '16px' }}>
                <div style={{ width: 100, height: 100 }}>
                  <ChefAlgoSprite expression="excited" size={90} />
                </div>
              </div>
              
              <h2 style={{ fontSize: '3rem', color: 'var(--color-gold)', margin: '8px 0', textShadow: '2px 2px 0 var(--border-color)' }}>
                ALGORITHM MASTER CHEF!
              </h2>
              <span className="success-badge" style={{ fontSize: '1.1rem', padding: '6px 20px', border: '3px solid var(--border-color)' }}>
                Certified Pizza Programmer 🎖️
              </span>

              <div 
                style={{
                  border: '3px dashed var(--border-color)',
                  borderRadius: '24px',
                  padding: '24px',
                  margin: '24px 0',
                  backgroundColor: '#FFFFFF',
                  textAlign: 'left'
                }}
              >
                <h3 style={{ margin: '0 0 12px 0', fontSize: '1.4rem' }}>
                  🎓 What you learned today:
                </h3>
                <ul style={{ margin: 0, paddingLeft: '24px', fontSize: '1.1rem', fontWeight: 600, lineHeight: 1.6 }}>
                  <li>
                    <strong>Algorithms:</strong> You created a set of step-by-step instructions (a pizza recipe) to tell Chef Algo how to bake!
                  </li>
                  <li>
                    <strong>Sequences:</strong> You ordered the steps correctly (First, Second, Next, Finally).
                  </li>
                  <li>
                    <strong>Debugging:</strong> When the sequence was wrong, you saw the robot fail and you "debugged" the code by fixing the order of steps!
                  </li>
                </ul>
              </div>

              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                <button className="btn-neo btn-teal" onClick={resetGame}>
                  🔄 Play Again!
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Interactive Simulator */}
        {isSimulating && (
          <PizzaSimulator 
            userSequence={userSequence} 
            onClose={() => setIsSimulating(false)}
            onSuccess={handleSimulationSuccess}
          />
        )}
      </main>

      {/* Footer */}
      <footer 
        style={{
          backgroundColor: '#FFFFFF',
          borderTop: '3px solid var(--border-color)',
          padding: '16px 24px',
          textAlign: 'center',
          fontWeight: 600,
          fontSize: '0.95rem',
          color: 'var(--text-muted)'
        }}
      >
        Chef Algo's Pizza Academy © 2026. Made with 🍕 for future Computer Scientists.
        {screen === 'game' && (
          <button 
            onClick={goToQuiz}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-purple)',
              textDecoration: 'underline',
              cursor: 'pointer',
              marginLeft: '12px',
              fontFamily: 'var(--font-main)',
              fontWeight: 700,
              fontSize: '0.95rem'
            }}
          >
            Skip to Quiz 🎓
          </button>
        )}
      </footer>
    </div>
  );
}
