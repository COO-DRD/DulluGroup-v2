import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Node {
  id: string;
  question: string;
  options: { label: string; next: string | null; diagnosis?: string; description?: string }[];
}

const logicTree: Record<string, Node> = {
  root: {
    id: 'root',
    question: 'What is the primary condition of your business?',
    options: [
      { label: 'We cannot delegate effectively', next: 'delegation' },
      { label: 'Decisions take too long', next: 'decision-speed' },
      { label: 'Team lacks clear structure', next: 'structure' },
      { label: 'Strategy is unclear', next: 'strategy' },
    ],
  },
  delegation: {
    id: 'delegation',
    question: 'What prevents effective delegation?',
    options: [
      { label: 'Lack of trust in team capability', next: null, diagnosis: 'Delegation Deficit', description: 'Your team has the capacity, but your systems do not capture and transfer decision-making authority. This is a structural issue, not a people issue.' },
      { label: 'No documented processes', next: null, diagnosis: 'Process Documentation Gap', description: 'Knowledge lives in your head. Until it is externalized into repeatable systems, delegation will always feel risky.' },
      { label: 'Roles are undefined', next: null, diagnosis: 'Structural Governance Crisis', description: 'Without clear ownership and authority boundaries, every decision defaults to the founder. This is unsustainable.' },
    ],
  },
  'decision-speed': {
    id: 'decision-speed',
    question: 'Where do decisions get stuck?',
    options: [
      { label: 'Waiting for founder approval', next: null, diagnosis: 'Founder Bottleneck', description: 'You are the constraint. The business cannot move faster than your availability. Architecture is needed.' },
      { label: 'Too many stakeholders involved', next: null, diagnosis: 'Decision Paralysis', description: 'Your governance model distributes accountability too widely. Clarify who owns what.' },
      { label: 'Lack of clear criteria', next: null, diagnosis: 'Semantic Decay', description: 'Teams do not share a common decision-making framework. Install one.' },
    ],
  },
  structure: {
    id: 'structure',
    question: 'What structural element is missing?',
    options: [
      { label: 'Org chart exists but unclear', next: null, diagnosis: 'Formalisation Trap', description: 'You have roles on paper, but no operational clarity. Structure without execution is theater.' },
      { label: 'No org chart at all', next: null, diagnosis: 'Structural Governance Crisis', description: 'You are operating without an architectural blueprint. Every day compounds the cost.' },
      { label: 'Frequent role conflicts', next: null, diagnosis: 'Overlap Disorder', description: 'Multiple people believe they own the same decision space. Redraw the boundaries.' },
    ],
  },
  strategy: {
    id: 'strategy',
    question: 'Where does strategic clarity break down?',
    options: [
      { label: 'Vision exists but not operationalized', next: null, diagnosis: 'Strategy-Execution Gap', description: 'Your north star is clear, but there is no navigational system connecting it to daily decisions.' },
      { label: 'Competing priorities', next: null, diagnosis: 'Priority Fragmentation', description: 'Without a singular decision-making hierarchy, everything becomes urgent. Install one.' },
      { label: 'Following trends rather than principles', next: null, diagnosis: 'Bandwagon Virus', description: 'You are reacting to market noise instead of building from first principles. Sovereignty requires isolation.' },
    ],
  },
};

export default function Library() {
  const [path, setPath] = useState<string[]>(['root']);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to the rightmost panel on path change
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: trackRef.current.scrollWidth,
        behavior: 'smooth',
      });
    }
  }, [path]);

  const handleSelectOption = (nodeId: string, option: any) => {
    setSelectedOptions([...selectedOptions, option.label]);
    
    if (option.next) {
      setPath([...path, option.next]);
    } else {
      // Reached diagnosis
      setPath([...path, `diagnosis-${nodeId}`]);
    }
  };

  const goBack = () => {
    if (path.length > 1) {
      setPath(path.slice(0, -1));
      setSelectedOptions(selectedOptions.slice(0, -1));
    }
  };

  const currentNode = logicTree[path[path.length - 1]];
  const isDiagnosis = path[path.length - 1].startsWith('diagnosis-');

  return (
    <div className="h-screen overflow-hidden bg-parchment-2 relative">
      {/* Header */}
      <div className="absolute top-8 left-8 z-10">
        <p className="font-system text-[0.65rem] text-bean-muted tracking-wider">
          THE LIBRARY
        </p>
      </div>

      {/* Horizontal scroll track */}
      <div
        ref={trackRef}
        className="h-full overflow-x-auto overflow-y-hidden flex snap-x snap-mandatory scroll-smooth"
        onWheel={(e) => {
          e.preventDefault();
          if (trackRef.current) {
            trackRef.current.scrollLeft += e.deltaY * 1.2;
          }
        }}
      >
        {path.map((nodeId, index) => {
          const node = logicTree[nodeId];
          const isDiag = nodeId.startsWith('diagnosis-');
          
          if (isDiag) {
            const prevNodeId = path[index - 1];
            const prevNode = logicTree[prevNodeId];
            const selectedOption = prevNode?.options.find(
              opt => opt.label === selectedOptions[index - 1]
            );

            return (
              <DiagnosisPanel
                key={nodeId}
                diagnosis={selectedOption?.diagnosis || ''}
                description={selectedOption?.description || ''}
                onBack={goBack}
              />
            );
          }

          return (
            <NodePanel
              key={nodeId}
              node={node}
              onSelect={(option) => handleSelectOption(nodeId, option)}
              onBack={index > 0 ? goBack : undefined}
              isFirst={index === 0}
            />
          );
        })}
      </div>

      {/* SVG tree background */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20 z-0"
        style={{ mixBlendMode: 'multiply' }}
      >
        {/* Draw connecting lines based on path */}
        {path.slice(0, -1).map((_, index) => (
          <motion.line
            key={index}
            x1={`${(index + 0.5) * 100}vw`}
            y1="50%"
            x2={`${(index + 1.5) * 100}vw`}
            y2="50%"
            stroke="var(--cognac)"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        ))}
      </svg>

      {/* Back hint: keyboard only — no visible button per spec */}
    </div>
  );
}

interface NodePanelProps {
  node: Node;
  onSelect: (option: any) => void;
  onBack?: () => void;
  isFirst: boolean;
}

function NodePanel({ node, onSelect, onBack, isFirst }: NodePanelProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Backspace' && onBack) {
        onBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="min-w-full h-full flex flex-col items-center justify-center px-12 snap-center"
    >
      <div className="max-w-2xl w-full">
        {/* Question */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-display text-[clamp(2rem,4vw,3rem)] text-bean text-center mb-16 leading-tight"
        >
          {node.question}
        </motion.h2>

        {/* Options */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4, staggerChildren: 0.1 }}
          className="space-y-6"
        >
          {node.options.map((option, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              onClick={() => onSelect(option)}
              className="block w-full text-left font-body text-lg py-4 px-6 text-bean hover:text-cognac hover:bg-cognac-light transition-all duration-200 rounded-sm group"
            >
              <span className="opacity-0 group-hover:opacity-100 transition-opacity mr-2">→</span>
              {option.label}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

interface DiagnosisPanelProps {
  diagnosis: string;
  description: string;
  onBack: () => void;
}

function DiagnosisPanel({ diagnosis, description, onBack }: DiagnosisPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="min-w-full h-full flex flex-col items-center justify-center px-12 snap-center bg-parchment-3"
    >
      <div className="max-w-2xl w-full space-y-8">
        {/* Diagnosis name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center"
        >
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] text-bean mb-4 leading-tight">
            {diagnosis}
          </h2>
          <div className="w-32 h-[1px] bg-cognac mx-auto" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-body text-lg text-bean-2 leading-[1.8] text-center max-w-xl mx-auto"
        >
          {description}
        </motion.p>

        {/* Recommended action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="pt-8 text-center space-y-4"
        >
          <p className="font-system text-[0.65rem] text-bean-muted tracking-wider">
            RECOMMENDED NEXT STEP
          </p>
          <a
            href="/studio"
            className="inline-block font-display text-cognac hover:underline text-lg"
          >
            → Begin the Studio Diagnostic
          </a>
        </motion.div>

        {/* Methodology note */}
        <p className="font-system text-[0.55rem] text-bean-muted text-center pt-12">
          Diagnosis based on UBUNTU OS methodology
        </p>
      </div>
    </motion.div>
  );
}
