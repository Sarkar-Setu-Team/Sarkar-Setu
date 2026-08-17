// import { useState } from 'react';
// import Navbar from '../../components/common/Navbar';
// import Footer from '../../components/common/Footer';
// import SchemeGrid from '../../components/scheme/SchemeGrid';
// import SchemeFilterPanel from '../../components/scheme/SchemeFilterPanel';
// import SchemeSearchInput from '../../components/scheme/SchemeSearchInput';
// import { useSchemes } from '../../hooks/useSchemes';
// import { useDebounce } from '../../hooks/useDebounce';

// export default function SchemeSearchPage() {
//   const [search, setSearch] = useState('');
//   const [category, setCategory] = useState('');
//   const debouncedSearch = useDebounce(search, 400);

//   const { data: schemes, isLoading } = useSchemes({ search: debouncedSearch, category });

//   return (
//     <>
//       <Navbar />
//       <main className="mx-auto max-w-7xl px-6 py-10">
//         <h1 className="text-2xl font-bold text-[var(--color-text)]">Find a Scheme</h1>
//         <p className="mt-1 text-sm text-[var(--color-text-muted)]">Search or browse by category</p>

//         <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//           <SchemeSearchInput value={search} onChange={setSearch} />
//           <SchemeFilterPanel active={category} onChange={setCategory} />
//         </div>

//         <div className="mt-8">
//           <SchemeGrid schemes={schemes} isLoading={isLoading} />
//         </div>
//       </main>
//       <Footer />
//     </>
//   );
// }

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import SchemeGrid from '../../components/scheme/SchemeGrid';
import SchemeFilterPanel from '../../components/scheme/SchemeFilterPanel';
import SchemeSearchInput from '../../components/scheme/SchemeSearchInput';
import { useSchemes } from '../../hooks/useSchemes';
import { useDebounce } from '../../hooks/useDebounce';

export default function SchemeSearchPage() {
  const { t } = useTranslation('schemes');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const debouncedSearch = useDebounce(search, 400);

  const { data: schemes, isLoading } = useSchemes({ search: debouncedSearch, category });

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">{t('title')}</h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">{t('subtitle')}</p>

        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <SchemeSearchInput value={search} onChange={setSearch} />
          <SchemeFilterPanel active={category} onChange={setCategory} />
        </div>

        <div className="mt-8">
          <SchemeGrid schemes={schemes} isLoading={isLoading} />
        </div>
      </main>
      <Footer />
    </>
  );
}
