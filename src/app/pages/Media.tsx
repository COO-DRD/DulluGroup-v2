import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Youtube, ExternalLink } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import BackToFoyer from '../components/BackToFoyer';
import { fetchArticles, Article } from '../../lib/content';

export default function Media() {
  const [email, setEmail] = useState('');
  const [latestArticles, setLatestArticles] = useState<Article[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      const data = await fetchArticles();
      setLatestArticles(data.slice(0, 3));
    }
    load();
  }, []);

  return (
    <div className="min-h-screen relative bg-parchment">
      <BackToFoyer />
      
      <div className="pt-32 pb-20 px-6 max-w-5xl mx-auto space-y-32">
        {/* 1. Hero — Newsletter Signup */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <p className="font-system text-[0.65rem] text-cognac uppercase tracking-widest mb-4">The Dispatch</p>
            <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] text-bean pressed-ink mb-6 leading-[1.1]">
              The Young African Founder.
            </h1>
            <p className="font-body text-lg text-bean-2 mb-8 leading-[1.7]">
              Structural intelligence for founders building sovereign businesses in Africa. 
              No motivational fluff. One architecture manifesto sent every week.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-transparent border-b border-bean text-bean font-body text-lg pb-2 focus:outline-none focus:border-cognac"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="bg-bean text-parchment px-8 py-3 font-system text-[0.7rem] uppercase tracking-widest hover:bg-cognac transition-colors">
                Receive Dispatch →
              </button>
            </form>
          </div>
          <div className="hidden md:block relative aspect-square bg-parchment-2 border border-[var(--border)] overflow-hidden">
             {/* Abstract visual anchor */}
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(139,69,19,0.08)_0%,transparent_60%)]" />
             <div className="absolute bottom-6 right-6 font-system text-[0.55rem] text-bean-muted">VOL. I / ISSUE 04</div>
          </div>
        </motion.section>

        {/* 2. Latest Synthesis Articles */}
        <section>
          <div className="flex justify-between items-end mb-8 border-b border-[var(--border)] pb-4">
            <h2 className="font-display text-3xl text-bean">Synthesis</h2>
            <Link to="/articles" className="font-system text-[0.65rem] text-bean-muted hover:text-cognac">View Archive →</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestArticles.length === 0 ? (
               <div className="md:col-span-3 py-10 text-center font-system text-bean-muted text-[0.65rem] animate-pulse">
                 Reading latest broadcasts...
               </div>
            ) : (
                latestArticles.map((article, i) => (
                  <div key={i} className="group cursor-pointer" onClick={() => navigate(`/articles/${article.slug}`)}>
                    <p className="font-system text-[0.6rem] text-cognac mb-3">{article.pillar} <span className="text-bean-muted mx-2">/</span> {new Date(article.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric'})}</p>
                    <h3 className="font-display text-xl text-bean group-hover:text-cognac transition-colors mb-4">{article.title}</h3>
                    <div className="h-[1px] w-12 bg-bean-muted group-hover:w-full transition-all duration-300" />
                  </div>
                ))
            )}
          </div>
        </section>

        {/* 3. Founder Vault Signup */}
        <section className="bg-parchment-2 border border-[var(--border)] p-10 md:p-16 text-center">
          <p className="font-system text-[0.65rem] text-bean-muted uppercase tracking-widest mb-4">Sovereign Membership</p>
          <h2 className="font-display text-4xl text-bean mb-6">The Founder Vault</h2>
          <p className="font-body text-bean-2 max-w-2xl mx-auto mb-10 leading-[1.8]">
            A private environment containing the exact frameworks, architectures, and systems we use to fix broken 
            businesses. Includes a live Gap Score tracker and your personal Architecture Memo.
          </p>
          <div className="flex flex-col items-center gap-4">
             <Link to="/vault/upgrade" className="bg-cognac text-parchment px-8 py-4 font-system text-[0.7rem] uppercase tracking-widest hover:bg-bean transition-colors">
               Unlock the Vault — KES 500 / Month
             </Link>
             <p className="font-system text-[0.6rem] text-bean-muted">Or save 2 months with an Annual Pass (KES 5,000).</p>
          </div>
        </section>

        {/* 4. Featured Playbook */}
        <section className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2 order-2 md:order-1 bg-parchment-3 aspect-[3/4] flex justify-center p-8 border border-[var(--border)]">
             <div className="border border-bean w-full h-full bg-parchment flex items-center justify-center relative shadow-sm">
                <span className="font-display text-2xl text-bean-muted opacity-50 block rotate-90">SGC PLAYBOOK</span>
             </div>
          </div>
          <div className="md:col-span-3 order-1 md:order-2">
            <p className="font-system text-[0.65rem] text-cognac uppercase tracking-widest mb-4">Featured Playbook</p>
            <h2 className="font-display text-4xl text-bean mb-6">The Structural Governance Playbook</h2>
            <p className="font-body text-bean-2 mb-8 leading-[1.8] max-w-lg">
              A 42-page step-by-step framework mapping your decision-making structure. Identify gaps, assign authority safely, 
              and build a team that can execute without you.
            </p>
            <Link to="/shop/playbook-sgc" className="font-display text-xl text-cognac italic hover:underline">
              Acquire for KES 1,999 →
            </Link>
          </div>
        </section>

        {/* 5. YouTube Embed */}
        <section>
          <div className="flex justify-between items-end mb-8 border-b border-[var(--border)] pb-4">
            <h2 className="font-display text-3xl text-bean">Field Notes</h2>
            <a href="javascript:void(0)" className="flex items-center gap-2 font-system text-[0.65rem] text-bean-muted">
               <Youtube className="w-4 h-4" /> Coming Soon
            </a>
          </div>
          
          <div className="relative aspect-video bg-parchment-2 border border-[var(--border)] flex flex-col items-center justify-center overflow-hidden">
            <p className="font-system text-[0.65rem] text-bean-muted uppercase tracking-widest text-center">
              Make.com webhook sync pending.<br/>Data connection to YouTube channel drops dropping shortly.
            </p>
          </div>
        </section>

        {/* 6. Network Apply CTA */}
        <section className="border-t border-[var(--border)] pt-20 text-center">
          <p className="font-system text-[0.65rem] text-bean-muted uppercase tracking-widest mb-4">Beyond Consumption</p>
          <h2 className="font-display text-[2.5rem] text-bean mb-6">Build the Architecture.</h2>
          <p className="font-body text-bean-2 max-w-xl mx-auto mb-10 leading-[1.8]">
            Ready to stop studying pathology and start fixing your structure? The Logic Tree Installation 
            is available for serious operators.
          </p>
          <Link to="/contact" className="font-display text-lg text-cognac italic hover:underline">
            Request an audit →
          </Link>
        </section>
      </div>

      {/* Footer minimal */}
      <footer className="border-t border-[var(--border)] py-8 mt-20">
        <div className="max-w-5xl mx-auto px-6 flex justify-between items-center text-bean-muted">
           <span className="font-system text-[0.6rem] uppercase">© DULLU GROUP · NAIROBI</span>
           <span className="font-system text-[0.6rem] uppercase">UBUNTU OS</span>
        </div>
      </footer>
    </div>
  );
}