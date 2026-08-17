import { useState } from 'react';
import { motion } from 'framer-motion';

interface Tab { label: string; content: React.ReactNode; }

export default function Tabs({ tabs, defaultTab = 0 }: { tabs: Tab[]; defaultTab?: number }) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <div>
      <div className="relative flex gap-6 border-b border-[var(--color-border)]">
        {tabs.map((tab, index) => (
          <button key={tab.label} onClick={() => setActiveTab(index)} className={`relative pb-3 text-sm font-medium transition-colors ${activeTab === index ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'}`}>
            {tab.label}
            {activeTab === index && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-primary)]" />}
          </button>
        ))}
      </div>
      <div className="pt-4">{tabs[activeTab].content}</div>
    </div>
  );
}