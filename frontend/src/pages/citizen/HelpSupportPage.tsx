import { motion } from 'framer-motion';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Does Sarkar Setu replace official government portals?',
    a: 'No. Sarkar Setu helps you discover schemes and check eligibility, but final applications must be submitted through official government portals.',
  },
  {
    q: 'How is my eligibility decided?',
    a: 'Eligibility is calculated using rule-based logic set by each scheme\'s official criteria — not by AI. The voice assistant only helps explain results.',
  },
  {
    q: 'Is my document data safe?',
    a: 'Yes. Documents are stored securely and only used to calculate your document readiness for schemes you\'re checking.',
  },
];

export default function HelpSupportPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-2xl px-6 py-10">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">Help & Support</h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">Frequently asked questions</p>

        <div className="mt-6 space-y-2">
          {FAQS.map((faq, i) => (
            <div key={faq.q} className="rounded-lg border border-[var(--color-border)] overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-[var(--color-text)]"
              >
                {faq.q}
                <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }}>
                  <ChevronDown size={16} className="text-[var(--color-primary)]" />
                </motion.div>
              </button>
              {openIndex === i && (
                <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="overflow-hidden">
                  <p className="px-4 pb-3 text-sm text-[var(--color-text-muted)]">{faq.a}</p>
                </motion.div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl bg-[var(--color-accent)] p-5 text-center">
          <p className="text-sm text-[var(--color-text)]">Still need help?</p>
          <a href="mailto:support@sarkarsetu.gov.in" className="mt-1 inline-block text-sm font-medium text-[var(--color-primary)]">
            support@sarkarsetu.gov.in
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}