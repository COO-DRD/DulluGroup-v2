import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import BackToFoyer from '../components/BackToFoyer';

const questions = [
  { id: 1, text: "What is your business called?", type: "text" },
  { id: 2, text: "What does it do in one sentence?", type: "text" },
  { id: 3, text: "How clearly are roles defined in your team?", type: "scale", min: 1, max: 5, labels: ["None", "Fully defined"] },
  { id: 4, text: "What is your biggest operational pain?", type: "select", options: ["Team communication", "Process documentation", "Decision-making speed", "Resource allocation"] },
  { id: 5, text: "How many people work with you?", type: "number" },
  { id: 6, text: "How well does your team execute without you?", type: "scale", min: 1, max: 5, labels: ["Not at all", "Perfectly"] },
  { id: 7, text: "Which best describes your revenue model?", type: "select", options: ["Consulting", "Products", "Both", "None yet"] },
  { id: 8, text: "What did you try to fix this that didn't work?", type: "textarea" },
  { id: 9, text: "How close are you to structural breakdown?", type: "scale", min: 1, max: 5, labels: ["Stable", "Critical"] },
  { id: 10, text: "What would a solved version of your business look like?", type: "textarea" },
];

type Answer = string | number | null;

export default function Studio() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>(new Array(questions.length).fill(null));
  const [isScanning, setIsScanning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [currentValue, setCurrentValue] = useState<string>('');

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (answer: Answer) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentValue('');
    } else {
      // Start scanning
      setIsScanning(true);
      setTimeout(() => {
        setIsScanning(false);
        setShowResult(true);
      }, 4000);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setCurrentValue(answers[currentQuestion - 1]?.toString() || '');
    }
  };

  if (!started) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6">
        <BackToFoyer />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl"
        >
          <h1 className="font-display italic text-[2rem] md:text-[2.5rem] text-bean mb-6">
            START THE DIAGNOSTIC
          </h1>
          <p className="font-system text-[0.65rem] text-bean-muted mb-12">
            10 questions. Stella reads the answers. You receive a gap score.
          </p>
          <button
            onClick={() => setStarted(true)}
            className="font-display text-cognac underline hover:no-underline text-lg transition-all"
          >
            Begin →
          </button>
        </motion.div>
      </div>
    );
  }

  if (isScanning) {
    return <StellaScanning />;
  }

  if (showResult) {
    return <DiagnosticResult />;
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen relative">
      {/* Progress bar */}
      <motion.div
        className="fixed bottom-0 left-0 h-1 bg-cognac"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      />

      <div className="min-h-screen flex items-center justify-center px-6 py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="w-full max-w-2xl"
          >
            {/* Question number */}
            <p className="font-system text-[0.65rem] text-bean-muted mb-8">
              {String(currentQuestion + 1).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}
            </p>

            {/* Question text */}
            <h2 className="font-display text-[clamp(1.8rem,4vw,3.5rem)] text-bean text-center mb-12 leading-tight">
              {question.text}
            </h2>

            {/* Input based on type */}
            <div className="space-y-8">
              {question.type === 'text' && (
                <TextInput
                  value={currentValue}
                  onChange={setCurrentValue}
                  onSubmit={() => {
                    if (currentValue.trim()) {
                      handleAnswer(currentValue);
                      nextQuestion();
                    }
                  }}
                />
              )}

              {question.type === 'number' && (
                <TextInput
                  value={currentValue}
                  onChange={setCurrentValue}
                  type="number"
                  onSubmit={() => {
                    if (currentValue.trim()) {
                      handleAnswer(parseInt(currentValue));
                      nextQuestion();
                    }
                  }}
                />
              )}

              {question.type === 'textarea' && (
                <TextareaInput
                  value={currentValue}
                  onChange={setCurrentValue}
                  onSubmit={() => {
                    if (currentValue.trim()) {
                      handleAnswer(currentValue);
                      nextQuestion();
                    }
                  }}
                />
              )}

              {question.type === 'scale' && (
                <ScaleInput
                  min={question.min!}
                  max={question.max!}
                  labels={question.labels!}
                  value={answers[currentQuestion] as number | null}
                  onChange={(val: number) => {
                    handleAnswer(val);
                    setTimeout(nextQuestion, 800);
                  }}
                />
              )}

              {question.type === 'select' && (
                <SelectInput
                  options={question.options!}
                  value={answers[currentQuestion] as string | null}
                  onChange={(val: string) => {
                    handleAnswer(val);
                    setTimeout(nextQuestion, 600);
                  }}
                />
              )}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-12">
              <button
                onClick={prevQuestion}
                disabled={currentQuestion === 0}
                className="font-system text-[0.65rem] text-bean-muted hover:text-cognac transition-colors disabled:opacity-0"
              >
                ← Back
              </button>

              {(question.type === 'text' || question.type === 'number' || question.type === 'textarea') && currentValue.trim() && (
                <button
                  onClick={() => {
                    handleAnswer(currentValue);
                    nextQuestion();
                  }}
                  className="font-display text-cognac hover:underline transition-all"
                >
                  {currentQuestion === questions.length - 1 ? 'Submit →' : 'Next →'}
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function TextInput({ value, onChange, onSubmit, type = "text" }: any) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onSubmit();
      }}
      autoFocus
      className="w-full bg-transparent border-b border-bean text-bean font-body text-xl pb-2 focus:outline-none focus:border-cognac transition-colors"
    />
  );
}

function TextareaInput({ value, onChange, onSubmit }: any) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          onSubmit();
        }
      }}
      autoFocus
      rows={3}
      className="w-full bg-transparent border-b border-bean text-bean font-body text-xl pb-2 focus:outline-none focus:border-cognac transition-colors resize-none"
    />
  );
}

function ScaleInput({ min, max, labels, value, onChange }: any) {
  return (
    <div className="flex flex-col items-center space-y-8">
      <div className="flex gap-8">
        {Array.from({ length: max - min + 1 }, (_, i) => i + min).map((num) => (
          <button
            key={num}
            onClick={() => onChange(num)}
            className={`w-12 h-12 rounded-full border-2 transition-all ${
              value === num
                ? 'bg-cognac border-cognac'
                : 'border-bean hover:border-cognac'
            }`}
          >
            <span className={`font-system text-sm ${value === num ? 'text-parchment' : 'text-bean'}`}>
              {num}
            </span>
          </button>
        ))}
      </div>
      {value !== null && (
        <p className="font-system text-[0.65rem] text-bean-muted">
          {value} = {labels[value === min ? 0 : 1]}
        </p>
      )}
    </div>
  );
}

function SelectInput({ options, value, onChange }: any) {
  return (
    <div className="space-y-4">
      {options.map((option: string) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`block w-full text-left font-body text-lg py-3 px-4 rounded-sm transition-all ${
            value === option
              ? 'text-cognac bg-cognac-light'
              : 'text-bean hover:text-cognac hover:bg-cognac-light'
          }`}
        >
          {value === option && <span className="mr-2">•</span>}
          {option}
        </button>
      ))}
    </div>
  );
}

function StellaScanning() {
  const [scanText, setScanText] = useState('READING GOVERNANCE SIGNALS...');

  useEffect(() => {
    const timeout1 = setTimeout(() => setScanText('CROSS-REFERENCING UBUNTU OS PATTERNS...'), 1500);
    const timeout2 = setTimeout(() => setScanText('CALCULATING GAP SCORE...'), 3000);
    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-parchment-2">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative text-center"
      >
        {/* Stella orb — slow scan path animation */}
        <motion.div
          className="w-48 h-48 rounded-full mx-auto mb-12"
          style={{
            background: 'radial-gradient(circle, rgba(200,169,110,0.65) 0%, rgba(200,169,110,0.1) 55%, transparent 70%)',
            boxShadow: '0 0 60px 15px rgba(200,169,110,0.2)',
          }}
          animate={{
            x: [0, 80, -60, 0],
            y: [0, -40, 40, 0],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <p className="font-system text-[0.65rem] text-bean-muted tracking-widest uppercase">
          STELLA IS READING · DIAGNOSTIC IN PROGRESS
        </p>
        <motion.p
          key={scanText}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 0.4 }}
          className="font-system text-[0.55rem] text-bean-muted mt-3"
        >
          {scanText}
        </motion.p>
      </motion.div>
    </div>
  );
}

function DiagnosticResult() {
  const [isBlurred, setIsBlurred] = useState(true);

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-4xl mx-auto relative">
        {/* Blurred result */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className={`transition-all duration-800 ${isBlurred ? 'blur-lg' : 'blur-none'}`}
        >
          <div className="text-center mb-16">
            <div className="font-display text-[8rem] text-cognac mb-4">67</div>
            <p className="font-system text-[0.65rem] text-bean-muted tracking-wider">
              GAP SCORE
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="font-display text-2xl text-bean mb-2">Primary Diagnosis</h3>
              <p className="font-system text-sm text-bean-muted mb-2">Structural Governance Crisis (SGC)</p>
              <p className="font-body text-bean-2">
                Your business lacks the architectural foundation to scale decision-making beyond your personal involvement.
              </p>
            </div>

            <div>
              <h4 className="font-display text-xl text-bean mb-3">Secondary Signals</h4>
              <ul className="space-y-2 font-body text-bean-2">
                <li>• Delegation Deficit</li>
                <li>• Founder Bottleneck</li>
                <li>• Process Documentation Gap</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Payment gate overlay */}
        {isBlurred && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="bg-[var(--parchment)] bg-opacity-90 backdrop-blur-sm border border-bean rounded-sm p-12 max-w-md text-center shadow-2xl">
              <h3 className="font-display italic text-[1.4rem] text-bean mb-4">
                Your gap score is ready.
              </h3>
              <p className="font-body text-bean-2 mb-8">
                Select your diagnostic depth to unlock.
              </p>

              <div className="space-y-6 text-left">
                {/* Option 1: Triage */}
                <div className="border border-bean p-4 hover:border-cognac transition-colors cursor-pointer group">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-display text-lg text-bean group-hover:text-cognac">The Triage</h4>
                    <span className="font-system text-[0.7rem] text-cognac">KES 2,999</span>
                  </div>
                  <p className="font-system text-[0.6rem] text-bean-muted leading-relaxed">
                    Instantly unlock your Gap Score + top 3 structural failure points.
                  </p>
                </div>

                {/* Option 2: Full Audit */}
                <div className="border border-bean p-4 hover:border-cognac transition-colors cursor-pointer bg-cognac-light group">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-display text-lg text-bean group-hover:text-cognac">Full Infrastructure Audit</h4>
                    <span className="font-system text-[0.7rem] text-cognac">KES 8,999</span>
                  </div>
                  <p className="font-system text-[0.6rem] text-bean-muted leading-relaxed">
                    Complete Architecture Memo mapping exactly what to fix and how to scale sequentially.
                  </p>
                </div>
              </div>

              <p className="font-system text-[0.6rem] text-bean-muted mt-8">
                Instant delivery via email. Pay securely with M-Pesa or Card.
              </p>

              {/* Demo: unlock button */}
              <button
                onClick={() => setIsBlurred(false)}
                className="mt-8 font-system text-[0.55rem] text-bean-muted hover:text-cognac"
              >
                [Demo: Unlock Now]
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}