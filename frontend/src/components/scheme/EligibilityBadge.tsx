// import { CheckCircle, XCircle, HelpCircle } from 'lucide-react';

// const CONFIG = {
//   eligible: { icon: CheckCircle, color: 'var(--color-success)', bg: '#E6F4EA', label: 'Eligible' },
//   not_eligible: { icon: XCircle, color: 'var(--color-danger)', bg: '#FBEAEA', label: 'Not Eligible' },
//   more_info_required: { icon: HelpCircle, color: 'var(--color-warning)', bg: '#FFF4E0', label: 'More Info Needed' },
// };

// export default function EligibilityBadge({ result }: { result: keyof typeof CONFIG }) {
//   const config = CONFIG[result];
//   const Icon = config.icon;

//   return (
//     <span
//       className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold"
//       style={{ backgroundColor: config.bg, color: config.color }}
//     >
//       <Icon size={13} />
//       {config.label}
//     </span>
//   );
// }

import { useTranslation } from 'react-i18next';
import { CheckCircle, XCircle, HelpCircle } from 'lucide-react';

const ICON_CONFIG = {
  eligible: { icon: CheckCircle, color: 'var(--color-success)', bg: '#E6F4EA' },
  not_eligible: { icon: XCircle, color: 'var(--color-danger)', bg: '#FBEAEA' },
  more_info_required: { icon: HelpCircle, color: 'var(--color-warning)', bg: '#FFF4E0' },
};

const LABEL_KEY = {
  eligible: 'eligibilityResult.eligible',
  not_eligible: 'eligibilityResult.notEligible',
  more_info_required: 'eligibilityResult.moreInfo',
};

export default function EligibilityBadge({ result }: { result: keyof typeof ICON_CONFIG }) {
  const { t } = useTranslation('schemes');
  const config = ICON_CONFIG[result];
  const Icon = config.icon;

  return (
    <span className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold" style={{ backgroundColor: config.bg, color: config.color }}>
      <Icon size={13} />
      {t(LABEL_KEY[result])}
    </span>
  );
}