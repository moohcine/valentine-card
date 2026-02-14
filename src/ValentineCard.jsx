import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './ValentineCard.css'; // We'll create this CSS file

const ValentineCard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [yesScale, setYesScale] = useState(1);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [burstHearts, setBurstHearts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState([]);

  // Love messages array
  const loveMessages = [
    "Every moment with you is a treasure 💝",
    "You make my heart skip a beat 💓",
    "You're the reason I believe in love 💕",
    "My love for you grows stronger every day 💗",
    "You're my today and all of my tomorrows 💖",
    "Life is beautiful because of you 💘"
  ];

  // Generate floating hearts on component mount
  useEffect(() => {
    const hearts = [];
    for (let i = 0; i < 15; i++) {
      hearts.push({
        id: i,
        left: Math.random() * 100,
        animationDuration: 5 + Math.random() * 5,
        size: 15 + Math.random() * 25,
        opacity: 0.3 + Math.random() * 0.5,
        delay: Math.random() * 5
      });
    }
    setFloatingHearts(hearts);
  }, []);

  // Effects & handlers for Yes / No interaction
  const createBurstHearts = (count = 8) => {
    const baseId = Date.now();
    return Array.from({ length: count }).map((_, i) => ({
      id: `${baseId}-${i}-${Math.floor(Math.random()*1000)}`,
      left: 20 + Math.random() * 60, // keep inside center area
      top: 10 + Math.random() * 30,
      size: 12 + Math.random() * 20,
      opacity: 0.9,
      duration: 800 + Math.random() * 700
    }));
  };

  const handleYesClick = () => {
    // grow the Yes button
    setYesScale(s => s * 1.25);
    // temporary visual celebration
    setIsCelebrating(true);
    const newHearts = createBurstHearts(10);
    setBurstHearts(prev => [...prev, ...newHearts]);
    // remove burst hearts after their animation finishes
    setTimeout(() => {
      setBurstHearts(prev => prev.filter(h => !newHearts.some(nh => nh.id === h.id)));
    }, 1400);
    // stop the popping label after a short time
    setTimeout(() => setIsCelebrating(false), 600);

    // final result: make Yes even bigger and show full-screen message
    setTimeout(() => {
      setYesScale(s => s * 1.6);
      setShowResult(true);
    }, 420);
  }; 

  const handleNoClick = () => {
    // clicking No makes the Yes button bigger (cheeky behaviour)
    setYesScale(s => s * 1.12);
  };

  return (
    <div className="valentine-container min-vh-100 d-flex align-items-center justify-content-center">
      {/* Floating Hearts Background */}
      <div className="floating-hearts">
        {floatingHearts.map((heart) => (
          <div
            key={heart.id}
            className="floating-heart"
            style={{
              left: `${heart.left}%`,
              fontSize: `${heart.size}px`,
              opacity: heart.opacity,
              animation: `float ${heart.animationDuration}s infinite ease-in-out`,
              animationDelay: `${heart.delay}s`
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      {/* Main Card */}
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className={`valentine-card card border-0 shadow-lg ${isOpen ? 'open' : ''}`}>
              
              {/* Card Front (when closed) */}
              {!isOpen && (
                <div className="card-front text-center p-5">
                  <div className="heart-icon mb-4">
                    <span className="display-1">💌</span>
                  </div>
                  <h1 className="romantic-title mb-4">Happy Valentine's Day!</h1>
                  <p className="lead text-muted mb-4">Someone special has a message for you...</p>
                  <button 
                    className="btn btn-danger btn-lg rounded-pill px-5 py-3 shadow-sm open-card-btn"
                    onClick={() => setIsOpen(true)}
                  >
                    <span className="me-2">💝</span>
                    Open Your Gift
                    <span className="ms-2">💝</span>
                  </button>
                </div>
              )}

              {/* Card Inside (when open) */}
              {isOpen && (
                <div className="card-inside p-4 p-md-5">
                  {/* Roses Decoration */}
                  <div className="roses-decoration text-center mb-4">
                    <span className="display-4">🌹🌹🌹</span>
                  </div>

                  {/* Main Message */}
                  <div className="text-center mb-4">
                    <h2 className="greeting-message mb-3">
                      My Dearest Love,
                    </h2>
                    <div className="love-quote p-4 bg-light-pink rounded-4 mb-4">
                      <p className="fs-4 fst-italic mb-0">
                        "You are the finest, loveliest, tenderest, and most beautiful person I have ever known."
                      </p>
                    </div>
                  </div>

                  {/* Love Messages Carousel */}
                  <div className="love-messages-container mb-4">
                    <div className="row g-3">
                      {loveMessages.map((message, index) => (
                        <div key={index} className="col-sm-6">
                          <div 
                            className="message-card p-3 bg-white rounded-3 shadow-sm h-100"
                          >
                            <div className="d-flex align-items-center">
                              <span className="heart-small me-2">❤️</span>
                              <p className="mb-0 small">{message}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Love Meter */}
                  <div className="love-meter-container text-center mb-4">
                    <h5 className="mb-3">Our Love Meter</h5>
                    <div className="progress love-meter" style={{ height: '30px' }}>
                      <div 
                        className="progress-bar bg-danger progress-bar-striped progress-bar-animated"
                        role="progressbar"
                        style={{ width: '100%' }}
                      >
                        Infinity % ❤️
                      </div>
                    </div>
                  </div>

                  {/* Valentine Question : replaces photo */}
                  <div className="valentine-question text-center mb-4">
                    <h3 className="mb-3">Will u be my valentine?</h3>
                    <div className="d-flex justify-content-center gap-3 align-items-center">
                      <button
                        className={`btn btn-danger btn-yes px-4 py-2 ${isCelebrating ? 'yes-effect' : ''}`}
                        onClick={handleYesClick}
                        style={{ transform: `scale(${yesScale})`, transition: 'transform 220ms ease' }}
                        aria-pressed={yesScale > 1}
                      >
                        <span className={`yes-label ${isCelebrating ? 'pop' : ''}`}>Yes</span>
                      </button>

                      <button
                        className="btn btn-outline-secondary btn-no px-4 py-2"
                        onClick={handleNoClick}
                        title="Click me"
                      >
                        No
                      </button>

                    </div>

                    {/* burst hearts for Yes click */}
                    <div className="burst-container" aria-hidden="true">
                      {burstHearts.map(h => (
                        <div
                          key={h.id}
                          className="question-heart"
                          style={{ left: `${h.left}%`, top: `${h.top}%`, fontSize: `${h.size}px`, opacity: h.opacity, animationDuration: `${h.duration}ms` }}
                        >
                          ❤️
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Buttons */}
                  <div className="interactive-buttons text-center">
                    <button className="btn btn-outline-danger rounded-circle mx-2 p-3 heart-btn">
                      ❤️
                    </button>
                    <button className="btn btn-outline-danger rounded-circle mx-2 p-3 kiss-btn">
                      💋
                    </button>
                    <button className="btn btn-outline-danger rounded-circle mx-2 p-3 hug-btn">
                      🤗
                    </button>
                    <button className="btn btn-outline-danger rounded-circle mx-2 p-3 flower-btn">
                      🌹
                    </button>
                  </div>

                  {/* Footer Message */}
                  <div className="footer-message text-center mt-5">
                    <p className="signature fst-italic">
                      Forever Yours,<br />
                      <span className="love-signature">Your Valentine ❤️</span>
                    </p>
                    <p className="small text-muted">
                      Click on the hearts to spread more love!
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

    {/* Final result overlay */}
    {showResult && (
      <div
        className="result-overlay"
        role="dialog"
        aria-live="polite"
        tabIndex={0}
        onClick={() => { setShowResult(false); setYesScale(1); }}
        onKeyDown={(e) => { if (e.key === 'Escape') { setShowResult(false); setYesScale(1); } }}
      >
        <div className="result-message" onClick={e => e.stopPropagation()}>
          <div className="big-text">i looove uuuuuuuuuuuuuuuuu</div>
        </div>
      </div>
    )}

    </div>
  );
};

export default ValentineCard;