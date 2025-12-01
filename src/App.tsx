import React, { useState } from 'react';
import { Cake, Mail, Wind, PartyPopper } from 'lucide-react';
const BALLOON_COLORS = ['#ff6b6b', '#ffd93d', '#4ecdc4', '#45b7d1', '#ff9ff3'];

const BirthdayCard: React.FC = () => {
  const [balloonsReleased, setBalloonsReleased] = useState(false);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [cakeEaten, setCakeEaten] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleBlowCandles = () => {
    setCandlesBlown(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const resetCandles = () => {
    setCandlesBlown(false);
  };
    const baseButtonStyle = {
    width: '320px',
    padding: '12px 24px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    margin: '0 auto 1rem',
    };

  return (
    <div className="page-wrapper">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                backgroundColor: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffd93d', '#ff6bcb'][Math.floor(Math.random() * 5)]
              }}
            />
          ))}
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full relative z-10">
        <h1 className="text-5xl font-bold text-center mb-8 text-purple-600 animate-bounce-slow"
            style = {{fontSize: '4.5rem'}}>
          🎉 С Днем Рождения, Папа🐯! 🎉
        </h1>

        {/* Balloons Section */}
        <div className="mb-8" style={{ marginBottom: '3rem' }}>
          <button
            onClick={() => setBalloonsReleased(!balloonsReleased)}
            className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg mb-4 flex items-center justify-center gap-2"
            style={{ ...baseButtonStyle, display: 'block', margin: '0 auto', maxWidth: '320px' }}
          >
            <PartyPopper size={20} />
            {balloonsReleased ? 'Заново Шарики' : '🎈 Запустить Шарики'}
          </button>
          <div className="relative h-40 overflow-hidden bg-gradient-to-b from-blue-50 to-transparent rounded-lg">
            {balloonsReleased && (
              <div className="absolute inset-0 flex justify-around">
                {[...Array(40)].map((_, i) => {
                    const randomDelay = Math.random() * 2;
                    const randomDuration = 6 + Math.random() * 4;
                    const randomLeft = Math.random() * 100;
                    return (       
                        <div
                        key={i}
                        className="balloon"
                        style={{
                            animationDelay: `${randomDelay}s`,
                            animationDuration: `${randomDuration}s`,
                            left: `${randomLeft}%`,
                            backgroundColor: BALLOON_COLORS[i % BALLOON_COLORS.length],
                        }}
                        />
                    );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Candles Section */}
        <div className="mb-8">
          <button
            onClick={candlesBlown ? resetCandles : handleBlowCandles}
            className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg mb-4 flex items-center justify-center gap-2"
            style={{ ...baseButtonStyle, display: 'block', margin: '0 auto', maxWidth: '320px' }}
          >
            <Wind size={20} />
            {candlesBlown ? 'Заново Свечки' : 'Задуть Свечки'}
          </button>
          <div className="text-center relative" >
            <div className="inline-block relative">
              <Cake size={100} className="text-pink-400" 
              style={{ display: 'block', margin: '0 auto', maxWidth: '320px' }}/>
              <div
                className="flex gap-2"
                style={{
                    position: 'absolute',
                    bottom: '398px',       
                    left: '52.25%',
                    transform: 'translateX(-50%)',
                    fontSize: '1.55rem'
                }}
                >

                {!candlesBlown ? (
                  <>
                    <span className="candle-flame">🕯️</span>
                    <span className="candle-flame" style={{ animationDelay: '0.2s' }}>🕯️</span>
                    <span className="candle-flame" style={{ animationDelay: '0.4s' }}>🕯️</span>
                  </>
                ) : (
                  <>
                    <span className="smoke" >💨</span>
                    <span className="smoke" style={{ animationDelay: '0.1s' }}>💨</span>
                    <span className="smoke" style={{ animationDelay: '0.2s' }}>💨</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Eat Cake Section */}
        <div className="mb-8">
          <button
            onClick={() => setCakeEaten(!cakeEaten)}
            className="w-full bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg mb-4"
            style={{ ...baseButtonStyle, display: 'block', margin: '0 auto', maxWidth: '320px' }}
          >
            {cakeEaten ? '🍰 Съесть еще' : '🍴 Съесть Торт'}
          </button>
          <div
            className="text-center"
            style={{
                marginTop: '1rem',
                minHeight: '140px',          
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
            >
            {cakeEaten ? (
              <div className="eating-animation" style={{ fontSize: '4rem' }}>😋</div>
            ) : (
              <div className="cake-wobble" style={{ fontSize: '6rem' }}>🎂</div>
            )}
          </div>
        </div>

        {/* Card Section */}
        <div className="mb-4">
          <button
            onClick={() => setCardOpen(!cardOpen)}
            className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg mb-4 flex items-center justify-center gap-2"
            style={{ 
                ...baseButtonStyle,
                display: 'flex',              
                alignItems: 'center',         
                justifyContent: 'center',     
                gap: '8px',
                margin: '0 auto',
                maxWidth: '320px', 
            }}
          >
            <Mail size={20} />
            {cardOpen ? 'Закрыть Открытку' : 'Прочитать Открытку'}
          </button>
          <div className="perspective-container">
            <div className={`card-3d ${cardOpen ? 'card-open' : ''}`}>
              <div
                className="card-front"
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
                >
                <div className = "inline-block relative" style={{ textAlign: 'center' }}>
                    <Mail size={100} className="text-pink-400" 
                    style={{ display: 'block', margin: '0 auto', maxWidth: '320px' }}/>
                </div>
                </div>
              <div className="card-back bg-gradient-to-r from-pink-100 to-purple-100 p-8 rounded-xl border-4 border-purple-300 shadow-xl">
                <p className="text-xl text-gray-800 text-center leading-relaxed">
                  Дорогой Папа, поздравляю тебя с днем рождения! Ты у нас самый лучший папа и пример для подражания для всей семьи. 
                  Желаю тебе самого крепкого здоровья и благополучия. Пусть твоя работа продолжает приносить тебе удовольствие, и чтоб 
                  каждый день приносил улыбку. Оставайся таким же офигенным и смешнявым. Желаю, чтоб все что ты делаешь для нас, возвращалось
                  тебе в сто раз больше. Ты делаешь нашу семью крепче, а нашу жизнь - лучше. 
                  Мы тебя очень сильно любим! 🥰
                  <br /><br />
                  <span className="font-bold text-purple-600 text-2xl">Happy Birthday! 🎂✨</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .page-wrapper {
          width: 100vw;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: linear-gradient(135deg, #fed2f4, #d7c4ff, #c4e4ff);
        }

        /* Balloon Animation */
        .balloon {
            position: absolute;
            bottom: 0px;
            width: 45px;
            height: 50px;
            border-radius: 50% 50% 45% 45%;
            background-color: #ff6b6b; /* overridden per-balloon inline */
            box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
            animation: floatAway 8s linear forwards;
        }

        .balloon::before {
        content: "";
        position: absolute;
        bottom: -8px;
        left: 50%;
        transform: translateX(-50%);
        width: 10px;
        height: 10px;
        background: inherit;
        clip-path: polygon(50% 100%, 0 0, 100% 0);
        }

        /* string */
        .balloon::after {
        content: "";
        position: absolute;
        bottom: -70px;
        left: 50%;
        transform: translateX(-50%);
        width: 2px;
        height: 70px;
        background: rgba(0, 0, 0, 0.2);
        }
        @keyframes floatAway {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-200vh);
          }
        }

        /* Candle Flame Flicker */
        .candle-flame {
          display: inline-block;
          animation: flicker 0.5s infinite alternate;
        }

        @keyframes flicker {
          0%, 100% { 
            transform: scale(1) translateY(0); 
            opacity: 1;
          }
          50% { 
            transform: scale(1.1) translateY(-2px); 
            opacity: 0.8;
          }
        }

        /* Smoke Effect */
        .smoke {
          display: inline-block;
          animation: smokeRise 2s ease-out forwards;
        }

        @keyframes smokeRise {
          0% {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateY(-50px) scale(1.5);
            opacity: 0;
          }
        }

        /* Cake Wobble */
        .cake-wobble {
          animation: wobble 2s ease-in-out infinite;
        }

        @keyframes wobble {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-5deg); }
          75% { transform: rotate(5deg); }
        }

        /* Eating Animation */
        .eating-animation {
          animation: eat 0.5s ease-in-out;
        }

        @keyframes eat {
          0% { transform: scale(0.5); opacity: 0; }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); opacity: 1; }
        }

        /* 3D Card Flip */
        .perspective-container {
          perspective: 1000px;
          min-height: 250px;
        }

        .card-3d {
          position: relative;
          width: 100%;
          height: 250px;
          transition: transform 0.8s;
          transform-style: preserve-3d;
        }

        .card-open {
          transform: rotateY(180deg);
        }

        .card-front, .card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
        }

        .card-back {
          transform: rotateY(180deg);
        }

        /* Confetti */
        .confetti {
          position: absolute;
          width: 10px;
          height: 10px;
          top: -10px;
          animation: confettiFall 3s linear forwards;
        }

        @keyframes confettiFall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        /* Bounce Slow */
        .animate-bounce-slow {
          animation: bounceSlow 2s infinite;
        }

        @keyframes bounceSlow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </div>
  );
};

export default BirthdayCard;