import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

// Mock article content
const articleContent: Record<string, any> = {
  'structural-governance-crisis': {
    title: 'The Structural Governance Crisis',
    pillar: 'P1',
    date: '2026-03-15',
    content: `
The Structural Governance Crisis (SGC) is the most common pathology we diagnose at The Dullu Group. It manifests when a business outgrows its founder's personal capacity to make decisions, but lacks the architectural foundation to distribute decision-making authority.

This is not a people problem. It is a systems problem.

Most founders believe they need better team members. They hire more senior talent. They delegate more tasks. Nothing changes. Why? Because the issue is not capability—it is architecture.

## The Three Signs

1. **The Founder Bottleneck**: Every significant decision still requires the founder's approval, even when team members are capable of making those decisions.

2. **Role Ambiguity**: Team members are unclear about their decision-making authority. They wait for permission rather than act.

3. **Repeated Discussions**: The same strategic questions come up in every meeting because there is no documented decision-making framework.

## The Root Cause

SGC emerges when a business scales beyond informal coordination. In the early stages, the founder can hold all context in their head. As the business grows, this becomes impossible. Without intentional architecture to replace informal coordination, the founder becomes the single point of failure.

The solution is not to work harder or hire smarter. The solution is to install governance architecture: clear roles, documented processes, and explicit decision-making frameworks.

## Next Steps

If you recognize these patterns in your business, start with a diagnostic. Map your current decision-making structure. Identify bottlenecks. Design the architecture your business actually needs—not the one you think it should have.

The Dullu Group specializes in this exact work. We do not give generic advice. We diagnose your specific structural pathology and design the architecture to solve it.
    `,
  },
  'why-delegation-fails': {
    title: 'Why Delegation Fails',
    pillar: 'P2',
    date: '2026-03-10',
    content: `
Delegation is not a skill. It is a system.

Most founders approach delegation as if it were a personal capability issue: "I need to learn to let go." This framing is incorrect. The problem is not psychological—it is architectural.

Effective delegation requires three structural elements:

1. **Clear role boundaries**: Who owns what decision space?
2. **Documented processes**: How do we make this type of decision?
3. **Information systems**: How does context flow to the right people?

Without these, delegation will always feel risky because it is risky. You are asking someone to make decisions without the structural support needed to make them well.

The solution is not to trust more or micromanage less. The solution is to build the infrastructure that makes delegation safe and effective.
    `,
  },
  'ubuntu-os-first-principles': {
    title: 'Ubuntu OS: First Principles',
    pillar: 'P1',
    date: '2026-03-05',
    content: `
UBUNTU OS is not a framework. It is an operating system for business architecture.

Most business methodologies are prescriptive: "Do this, then this, then this." UBUNTU OS is diagnostic: "What is the structural pathology? What architecture does your specific business need?"

The name comes from the African philosophy: "I am because we are." A business is not a collection of individuals—it is a system of relationships and decision flows. UBUNTU OS treats the business as an organism, not a machine.

We diagnose structural pathologies (like SGC, Delegation Deficit, Semantic Decay) and design custom architecture to solve them. No templates. No generic playbooks. Just diagnostic precision and structural design.

This is sovereign business architecture.
    `,
  },
};

export default function ArticleDetail() {
  const { slug } = useParams();
  const [scrollProgress, setScrollProgress] = useState(0);

  const article = slug ? articleContent[slug] : null;

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const progress = (scrolled / documentHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <p className="font-display text-2xl text-bean mb-4">Article not found</p>
          <Link to="/articles" className="font-body text-cognac hover:underline">
            ← Back to Archive
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Reading progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-[2px] bg-cognac z-50"
        style={{ width: `${scrollProgress}%` }}
      />

      <article className="max-w-[680px] mx-auto px-6 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6 font-system text-[0.65rem] text-bean-muted">
            <span className="bg-cognac-light text-cognac px-3 py-1 rounded-sm">
              {article.pillar}
            </span>
            <span>{new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>

          <h1 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] text-bean leading-tight pressed-ink mb-8">
            {article.title}
          </h1>

          <div className="h-[1px] bg-cognac w-full" />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose-article"
        >
          {article.content.split('\n\n').map((paragraph: string, index: number) => {
            if (paragraph.startsWith('## ')) {
              return (
                <h2 key={index} className="font-display text-3xl text-bean mt-12 mb-6">
                  {paragraph.replace('## ', '')}
                </h2>
              );
            }

            if (paragraph.match(/^\d+\./)) {
              return (
                <p key={index} className="font-body text-[1rem] leading-[1.9] text-bean-2 mb-4 pl-6">
                  {paragraph}
                </p>
              );
            }

            return (
              <p key={index} className="font-body text-[1rem] leading-[1.9] text-bean-2 mb-6">
                {paragraph}
              </p>
            );
          })}
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 pt-8 border-t border-cognac"
        >
          <p className="font-system text-[0.65rem] text-bean-muted mb-8">
            Filed under: {article.pillar === 'P1' ? 'Pillar 1 - Governance' : article.pillar === 'P2' ? 'Pillar 2 - Operations' : 'Voice of Client'}
          </p>

          <div className="flex justify-between items-center">
            <Link
              to="/articles"
              className="font-display text-cognac hover:underline"
            >
              ← Back to Archive
            </Link>

            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                // Could add toast notification here
              }}
              className="font-system text-[0.65rem] text-bean-muted hover:text-cognac transition-colors"
            >
              Copy link
            </button>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
