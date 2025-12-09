
import React, { useState, useEffect } from 'react';
import Header from '@/components/vibez/Header';
import Footer from '@/components/vibez/Footer';
import { Shuffle, Lock, Users, Trophy, Clock } from 'lucide-react';

const SquidGameRegistration = () => {
  const [currentStage, setCurrentStage] = useState<'gate' | 'puzzle' | 'card' | 'challenges' | 'memory' | 'complete'>('gate');
  const [playerData, setPlayerData] = useState({
    number: 0,
    symbol: '',
    alias: '',
    email: '',
    name: '',
    age: '',
    gender: '',
    vibe: '',
    puzzleScore: 0,
    challengeScore: 0
  });
  const [puzzleAnswer, setPuzzleAnswer] = useState('');
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [challengeAnswers, setChallengeAnswers] = useState<string[]>([]);

  const symbols = ['💠', '🌀', '✶', '☁️', '🔺'];
  const symbolMeanings = {
    '💠': { name: 'Diamond', tier: 'Top Scorer', perk: 'Priority RSVP & Free Photo Print' },
    '🌀': { name: 'Spiral', tier: 'Mystery Player', perk: 'Access to Secret Confession Wall' },
    '✶': { name: 'Star', tier: 'Balanced Player', perk: '1 Free Polaroid + Icebreaker Card' },
    '☁️': { name: 'Cloud', tier: 'Soft-Spoken', perk: 'Matches with experienced daters' },
    '🔺': { name: 'Flame', tier: 'Outspoken', perk: 'Put in debate-style rounds' }
  };

  const challenges = [
    {
      question: "Choose a song that describes your vibe today:",
      options: ["Burna Boy - Last Last", "Sauti Sol - Midnight Train", "Marvin Gaye - What's Going On", "Nyashinski - Malaika"],
      correct: 0
    },
    {
      question: "What's the odd one out?",
      options: ["TV", "Candle", "Radio", "Flashlight"],
      correct: 1
    },
    {
      question: "Finish the lyric: 'Sweet Caroline...'",
      options: ["Bah bah bah", "Oh oh oh", "Good times never", "Where it began"],
      correct: 0
    }
  ];

  const memoryQuestions = [
    {
      question: "Which song was a Nairobi disco era anthem?",
      options: ["Malaika", "Jambo Bwana", "Harambee Harambee", "Pole Musa"],
      correct: 2
    },
    {
      question: "What played on Voice of Kenya in the 80s?",
      options: ["Afrobeat only", "International hits", "Local folk music", "All of the above"],
      correct: 3
    }
  ];

  const generatePlayerCard = () => {
    const playerNumber = Math.floor(Math.random() * 999) + 1;
    const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
    const aliases = ['Shadow', 'Phoenix', 'Storm', 'Echo', 'Vibe', 'Flame', 'Star', 'Moon'];
    const randomAlias = aliases[Math.floor(Math.random() * aliases.length)];

    setPlayerData(prev => ({
      ...prev,
      number: playerNumber,
      symbol: randomSymbol,
      alias: randomAlias
    }));
    setCurrentStage('card');
  };

  const handlePuzzleSubmit = () => {
    if (puzzleAnswer.toLowerCase() === '231' || puzzleAnswer.toLowerCase() === 'spiral-diamond-star') {
      setPlayerData(prev => ({ ...prev, puzzleScore: 100 }));
      generatePlayerCard();
    } else {
      alert('Incorrect answer. Think about the riddle more carefully...');
    }
  };

  const handleChallengeAnswer = (answerIndex: number) => {
    const newAnswers = [...challengeAnswers, answerIndex.toString()];
    setChallengeAnswers(newAnswers);
    
    if (currentChallenge < challenges.length - 1) {
      setCurrentChallenge(currentChallenge + 1);
    } else {
      const score = newAnswers.reduce((acc, answer, index) => {
        return acc + (parseInt(answer) === challenges[index].correct ? 33 : 0);
      }, 0);
      setPlayerData(prev => ({ ...prev, challengeScore: score }));
      
      if (parseInt(playerData.age) >= 35) {
        setCurrentStage('memory');
      } else {
        setCurrentStage('complete');
      }
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStage('challenges');
  };

  const renderGate = () => (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center px-4">
        <div className="text-6xl mb-8">🎭</div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-red-500">
          THE GATE
        </h1>
        <p className="text-2xl mb-4 text-gray-300">Not everyone gets in.</p>
        <p className="text-xl mb-8 text-gray-400">
          This is not a sign-up form — it's a challenge.
        </p>
        <p className="text-lg mb-12 leading-relaxed text-gray-300">
          To join the next <span className="text-red-400 font-bold">Talk & Connect: Squid Game Edition</span>, 
          complete the Recruit Trials below. Those who succeed will be invited.
        </p>
        <button
          onClick={() => setCurrentStage('puzzle')}
          className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-xl transition-all duration-300 transform hover:scale-105"
        >
          ENTER THE TRIALS
        </button>
      </div>
    </div>
  );

  const renderPuzzle = () => (
    <div className="min-h-screen bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-red-400">STAGE 1: Entry Challenge</h2>
          <p className="text-xl text-gray-300">The Puzzle Code</p>
        </div>

        <div className="bg-gray-800 p-8 rounded-2xl mb-8">
          <div className="text-center mb-8">
            <div className="flex justify-center space-x-8 mb-6 text-6xl">
              <div className="animate-spin-slow">🌀</div>
              <div className="animate-pulse">💠</div>
              <div className="animate-ping">✶</div>
            </div>
            <p className="text-lg text-gray-300 mb-4">Three symbols. One path. Solve the riddle and earn your player code.</p>
          </div>

          <div className="bg-gray-700 p-6 rounded-lg mb-6">
            <p className="text-lg italic text-center mb-4">
              "The first symbol spins but stands still.<br/>
              The second twists like time.<br/>
              The third shines, but only at night.<br/>
              Arrange their code in the right order."
            </p>
          </div>

          <div className="flex flex-col items-center">
            <input
              type="text"
              value={puzzleAnswer}
              onChange={(e) => setPuzzleAnswer(e.target.value)}
              placeholder="Enter the code sequence..."
              className="bg-gray-600 text-white px-4 py-3 rounded-lg mb-4 text-center text-xl w-64"
            />
            <button
              onClick={handlePuzzleSubmit}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold"
            >
              SUBMIT CODE
            </button>
          </div>
        </div>

        <div className="text-center text-sm text-gray-500">
          <p>Hint: Think about what each symbol represents and their order...</p>
        </div>
      </div>
    </div>
  );

  const renderPlayerCard = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-red-900 text-white py-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold mb-4 text-yellow-400">STAGE 2: Player Card Generated</h2>
        </div>

        <div className="bg-black border-2 border-red-500 p-8 rounded-2xl mb-8 text-center">
          <div className="text-8xl mb-4">{playerData.symbol}</div>
          <h3 className="text-3xl font-bold mb-2">Player #{playerData.number.toString().padStart(3, '0')}</h3>
          <p className="text-xl mb-4">Alias: {playerData.alias}</p>
          <p className="text-lg text-gray-300 mb-4">
            Symbol: {symbolMeanings[playerData.symbol as keyof typeof symbolMeanings]?.name}
          </p>
          <p className="text-sm text-red-400">Keep your card safe. You'll need it later.</p>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              value={playerData.name}
              onChange={(e) => setPlayerData(prev => ({ ...prev, name: e.target.value }))}
              className="bg-gray-800 text-white px-4 py-3 rounded-lg"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={playerData.email}
              onChange={(e) => setPlayerData(prev => ({ ...prev, email: e.target.value }))}
              className="bg-gray-800 text-white px-4 py-3 rounded-lg"
              required
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={playerData.age}
              onChange={(e) => setPlayerData(prev => ({ ...prev, age: e.target.value }))}
              className="bg-gray-800 text-white px-4 py-3 rounded-lg"
              required
            >
              <option value="">Age Range</option>
              <option value="18-25">18-25</option>
              <option value="26-35">26-35</option>
              <option value="36-45">36-45</option>
              <option value="45+">45+</option>
            </select>
            <select
              value={playerData.vibe}
              onChange={(e) => setPlayerData(prev => ({ ...prev, vibe: e.target.value }))}
              className="bg-gray-800 text-white px-4 py-3 rounded-lg"
              required
            >
              <option value="">Preferred Vibe</option>
              <option value="music">Music & Dancing</option>
              <option value="dating">Speed Dating</option>
              <option value="adventure">Adventure & Outdoor</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg font-bold text-xl"
          >
            CONTINUE TO CHALLENGES
          </button>
        </form>
      </div>
    </div>
  );

  const renderChallenges = () => (
    <div className="min-h-screen bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold mb-4 text-red-400">STAGE 3: Challenge Questions</h2>
          <p className="text-xl text-gray-300">Earn Your Spot</p>
          <div className="mt-4">
            <p className="text-lg">Player #{playerData.number.toString().padStart(3, '0')} – {currentChallenge + 1}/3 Trials</p>
          </div>
        </div>

        <div className="bg-gray-800 p-8 rounded-2xl">
          <h3 className="text-2xl font-bold mb-6 text-center">{challenges[currentChallenge].question}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {challenges[currentChallenge].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleChallengeAnswer(index)}
                className="bg-gray-700 hover:bg-red-600 text-white p-4 rounded-lg transition-all duration-300 text-left"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderMemory = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-gray-900 text-white py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold mb-4 text-purple-400">BONUS: Memory Lane</h2>
          <p className="text-xl text-gray-300">The young ones had to think. But do you remember?</p>
        </div>

        <div className="bg-gray-800 p-8 rounded-2xl">
          <div className="text-6xl text-center mb-6">🕰️</div>
          <h3 className="text-2xl font-bold mb-6 text-center">{memoryQuestions[0].question}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {memoryQuestions[0].options.map((option, index) => (
              <button
                key={index}
                onClick={() => setCurrentStage('complete')}
                className="bg-gray-700 hover:bg-purple-600 text-white p-4 rounded-lg transition-all duration-300 text-left"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderComplete = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-900 to-gray-900 text-white py-16">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <div className="text-6xl mb-8">🎉</div>
        <h2 className="text-4xl font-bold mb-6 text-green-400">CONGRATULATIONS!</h2>
        <p className="text-xl mb-8">You have successfully completed the Recruit Trials.</p>

        <div className="bg-black border-2 border-green-500 p-8 rounded-2xl mb-8">
          <div className="text-6xl mb-4">{playerData.symbol}</div>
          <h3 className="text-2xl font-bold mb-2">Player #{playerData.number.toString().padStart(3, '0')}</h3>
          <p className="text-lg mb-2">Tier: {symbolMeanings[playerData.symbol as keyof typeof symbolMeanings]?.tier}</p>
          <p className="text-sm text-green-400 mb-4">
            Special Perk: {symbolMeanings[playerData.symbol as keyof typeof symbolMeanings]?.perk}
          </p>
          <div className="text-sm text-gray-400">
            <p>Puzzle Score: {playerData.puzzleScore}/100</p>
            <p>Challenge Score: {playerData.challengeScore}/100</p>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg mb-8">
          <h4 className="text-xl font-bold mb-4">What's Next?</h4>
          <ul className="text-left space-y-2">
            <li>✅ Check your email for event details</li>
            <li>✅ Save your player card (screenshot recommended)</li>
            <li>✅ Bring your card to the event for entry</li>
            <li>✅ Enjoy your symbol-based perks at the event</li>
          </ul>
        </div>

        <button
          onClick={() => window.location.href = '/talk-connect'}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-xl"
        >
          Learn More About the Event
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      {currentStage !== 'gate' && <Header />}
      
      {currentStage === 'gate' && renderGate()}
      {currentStage === 'puzzle' && renderPuzzle()}
      {currentStage === 'card' && renderPlayerCard()}
      {currentStage === 'challenges' && renderChallenges()}
      {currentStage === 'memory' && renderMemory()}
      {currentStage === 'complete' && renderComplete()}
      
      {currentStage !== 'gate' && <Footer />}
    </div>
  );
};

export default SquidGameRegistration;
