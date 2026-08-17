// import SearchBar from '../common/SearchBar';

// interface SchemeSearchInputProps {
//   value: string;
//   onChange: (value: string) => void;
// }

// export default function SchemeSearchInput({ value, onChange }: SchemeSearchInputProps) {
//   return (
//     <div className="max-w-md flex-1">
//       <SearchBar value={value} onChange={onChange} placeholder="Search schemes, benefits..." />
//     </div>
//   );
// }

import { useTranslation } from 'react-i18next';
import SearchBar from '../common/SearchBar';

interface SchemeSearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SchemeSearchInput({ value, onChange }: SchemeSearchInputProps) {
  const { t } = useTranslation('schemes');
  return (
    <div className="max-w-md flex-1">
      <SearchBar value={value} onChange={onChange} placeholder={t('searchPlaceholder')} />
    </div>
  );
}