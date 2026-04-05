import { motion } from 'motion/react';
import { Handshake, Target, Lightbulb, TrendingUp, Mail } from 'lucide-react';
import MainNav from '../components/MainNav';

interface Partnership {
  type: string;
  description: string;
  criteria: string[];
  icon: any;
}

const partnershipTypes: Partnership[] = [
  {
    type: 'Strategic Alliances',
    description: 'Organizations aligned with our mission to build sovereign business infrastructure across Africa.',
    criteria: [
      'Shared commitment to architectural excellence',
      'Track record of systems thinking',
      'Focus on African markets',
      'No motivational theater',
    ],
    icon: Handshake,
  },
  {
    type: 'Corporate Training',
    description: 'Ubuntu OS workshops and governance architecture consulting for established companies.',
    criteria: [
      '50+ employees minimum',
      'C-suite buy-in required',
      'Willingness to install new systems',
      '6-month minimum engagement',
    ],
    icon: Target,
  },
  {
    type: 'Research Collaboration',
    description: 'Academic institutions and think tanks studying business architecture and organizational design.',
    criteria: [
      'Focus on operational research',
      'Access to case study subjects',
      'Publication opportunities',
      'Data sharing agreements',
    ],
    icon: Lightbulb,
  },
  {
    type: 'Investment Partners',
    description: 'Venture funds and angels who understand that operations are the real moat.',
    criteria: [
      'Portfolio support beyond capital',
      'Operational expertise required',
      'Patient capital mindset',
      'African market experience',
    ],
    icon: TrendingUp,
  },
];

export default function Partnerships() {
  return (
    <>
      <MainNav />
      <div className="min-h-screen py-20 px-6 pt-32">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h1 className="font-display text-[clamp(3rem,8vw,6rem)] text-bean pressed-ink mb-6">
              Partnerships
            </h1>
            <p className="font-body text-lg text-bean-2 max-w-2xl mb-4">
              We partner with organizations that share our commitment to structural clarity and sovereign systems.
            </p>
            <p className="font-body text-bean-2 max-w-2xl">
              This is not about networking. This is about installing architecture at scale.
            </p>
            <div className="h-[1px] bg-cognac mt-8" />
          </motion.div>

          {/* Partnership Types */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8 mb-16"
          >
            {partnershipTypes.map((partnership, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                className="bg-parchment-2 border border-bean rounded-sm p-8"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-cognac-light rounded-sm flex items-center justify-center">
                      <partnership.icon className="w-8 h-8 text-cognac" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-display text-2xl text-bean mb-3">
                      {partnership.type}
                    </h3>
                    <p className="font-body text-bean-2 mb-6">
                      {partnership.description}
                    </p>
                    
                    <div>
                      <p className="font-system text-[0.6rem] text-bean-muted mb-3">
                        SELECTION CRITERIA:
                      </p>
                      <ul className="space-y-2">
                        {partnership.criteria.map((criterion, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 font-body text-sm text-bean-2"
                          >
                            <span className="text-cognac mt-1">•</span>
                            {criterion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Current Partners */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-16"
          >
            <h2 className="font-display text-2xl text-bean mb-6">Current Partners</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                'Nairobi Innovation Hub',
                'African Leadership University',
                'Savannah Fund',
                'The Hive Kenya',
              ].map((partner, index) => (
                <div
                  key={index}
                  className="aspect-square bg-parchment-2 border border-bean rounded-sm flex items-center justify-center p-4"
                >
                  <p className="font-system text-[0.65rem] text-bean-muted text-center">
                    {partner}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-cognac-light border border-cognac rounded-sm p-8 text-center"
          >
            <Mail className="w-12 h-12 text-cognac mx-auto mb-6" />
            <h3 className="font-display text-2xl text-bean mb-4">
              Interested in Partnering?
            </h3>
            <p className="font-body text-bean-2 mb-6 max-w-xl mx-auto">
              Send a brief proposal outlining your organization, the partnership type you're interested in, 
              and why you believe there's alignment.
            </p>
            <a
              href="mailto:partnerships@dullugroup.co.ke?subject=Partnership Inquiry"
              className="inline-block bg-cognac text-parchment px-8 py-3 rounded-sm font-display hover:bg-bean transition-colors"
            >
              partnerships@dullugroup.co.ke
            </a>
            <p className="font-system text-[0.6rem] text-bean-muted mt-4">
              We review proposals monthly and respond within 10 business days.
            </p>
          </motion.div>
        </div>
      </div>
    </>
  );
}