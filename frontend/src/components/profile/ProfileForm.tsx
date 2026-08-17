

// import { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';

// interface ProfileData extends Record<string, unknown> {
//   age?: number;
//   gender?: string;
//   state?: string;
//   district?: string;
//   occupation?: string;
//   isStudent?: boolean;
//   annualIncome?: number;
//   category?: string;
//   familySize?: number;
// }

// interface ProfileFormProps {
//   profile?: ProfileData;
//   isLoading: boolean;
//   onSave: (data: ProfileData) => void;
//   isSaving: boolean;
// }

// export default function ProfileForm({
//   profile,
//   isLoading,
//   onSave,
//   isSaving,
// }: ProfileFormProps) {
//   const [form, setForm] = useState<ProfileData>({});

//   useEffect(() => {
//     if (profile) {
//       setForm(profile);
//     }
//   }, [profile]);

//   const handleChange = (
//     field: keyof ProfileData,
//     value: string | number | boolean
//   ) => {
//     setForm((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   if (isLoading) {
//     return (
//       <p className="text-sm text-[var(--color-text-muted)]">
//         Loading profile...
//       </p>
//     );
//   }

//   return (
//     <form
//       onSubmit={(e) => {
//         e.preventDefault();
//         onSave(form);
//       }}
//       className="space-y-5"
//     >
//       <div className="grid gap-4 sm:grid-cols-2">
//         <div>
//           <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">
//             Age
//           </label>

//           <input
//             type="number"
//             value={form.age || ''}
//             onChange={(e) =>
//               handleChange('age', Number(e.target.value))
//             }
//             className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
//           />
//         </div>

//         <div>
//           <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">
//             Gender
//           </label>

//           <select
//             value={form.gender || ''}
//             onChange={(e) =>
//               handleChange('gender', e.target.value)
//             }
//             className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
//           >
//             <option value="">Select</option>
//             <option value="male">Male</option>
//             <option value="female">Female</option>
//             <option value="other">Other</option>
//           </select>
//         </div>
//       </div>

//       <div className="grid gap-4 sm:grid-cols-2">
//         <div>
//           <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">
//             State
//           </label>

//           <input
//             value={form.state || ''}
//             onChange={(e) =>
//               handleChange('state', e.target.value)
//             }
//             className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
//           />
//         </div>

//         <div>
//           <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">
//             District
//           </label>

//           <input
//             value={form.district || ''}
//             onChange={(e) =>
//               handleChange('district', e.target.value)
//             }
//             className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
//           />
//         </div>
//       </div>

//       <div>
//         <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">
//           Occupation
//         </label>

//         <input
//           value={form.occupation || ''}
//           onChange={(e) =>
//             handleChange('occupation', e.target.value)
//           }
//           className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
//         />
//       </div>

//       <label className="flex items-center gap-2 text-sm text-[var(--color-text)]">
//         <input
//           type="checkbox"
//           checked={form.isStudent || false}
//           onChange={(e) =>
//             handleChange('isStudent', e.target.checked)
//           }
//         />

//         I am currently a student
//       </label>

//       <div className="grid gap-4 sm:grid-cols-2">
//         <div>
//           <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">
//             Annual Income (₹)
//           </label>

//           <input
//             type="number"
//             value={form.annualIncome || ''}
//             onChange={(e) =>
//               handleChange('annualIncome', Number(e.target.value))
//             }
//             className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
//           />
//         </div>

//         <div>
//           <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">
//             Category
//           </label>

//           <select
//             value={form.category || ''}
//             onChange={(e) =>
//               handleChange('category', e.target.value)
//             }
//             className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
//           >
//             <option value="">Select</option>
//             <option value="General">General</option>
//             <option value="OBC">OBC</option>
//             <option value="SC">SC</option>
//             <option value="ST">ST</option>
//           </select>
//         </div>
//       </div>

//       <div>
//         <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">
//           Family Size
//         </label>

//         <input
//           type="number"
//           value={form.familySize || ''}
//           onChange={(e) =>
//             handleChange('familySize', Number(e.target.value))
//           }
//           className="w-full max-w-[200px] rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
//         />
//       </div>

//       <motion.button
//         type="submit"
//         whileTap={{ scale: 0.98 }}
//         disabled={isSaving}
//         className="rounded-lg gradient-primary px-6 py-2.5 text-sm font-medium text-white disabled:opacity-60"
//       >
//         {isSaving ? 'Saving...' : 'Save Profile'}
//       </motion.button>
//     </form>
//   );
// }

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { INDIAN_STATES } from '../../lib/indianStatesDistricts';

interface ProfileData {
age?: number;
gender?: string;
state?: string;
district?: string;
occupation?: string;
isStudent?: boolean;
annualIncome?: number;
category?: string;
familySize?: number;
}

interface ProfileFormProps {
profile?: ProfileData;
isLoading: boolean;
onSave: (data: ProfileData) => void;
isSaving: boolean;
}

export default function ProfileForm({ profile, isLoading, onSave, isSaving }: ProfileFormProps) {
const { t } = useTranslation(['profile', 'common']);
const [form, setForm] = useState<ProfileData>({});

useEffect(() => {
if (profile) setForm(profile);
}, [profile]);

const handleChange = (field: keyof ProfileData, value: string | number | boolean) => {
setForm((prev) => ({ ...prev, [field]: value }));
};

const handleStateChange = (stateName: string) => {
// Changing state clears district since districts are state-specific
setForm((prev) => ({ ...prev, state: stateName, district: '' }));
};

const selectedStateData = INDIAN_STATES.find((s) => s.name === form.state);
const districtOptions = selectedStateData?.districts || [];
// If a previously-saved district isn't in our curated list, keep it selectable
// rather than silently discarding existing data.
const districtNotInList = form.district && !districtOptions.includes(form.district);

if (isLoading) return <p className="text-sm text-[var(--color-text-muted)]">Loading profile...</p>;

return (
<form onSubmit={(e) => { e.preventDefault(); onSave(form); }} className="space-y-5">
<div className="grid gap-4 sm:grid-cols-2">
<div>
<label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">{t('fields.age')}</label>
<input type="number" value={form.age ?? ''} onChange={(e) => handleChange('age', Number(e.target.value))} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" />
</div>
<div>
<label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">{t('fields.gender')}</label>
<select value={form.gender || ''} onChange={(e) => handleChange('gender', e.target.value)} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]">
<option value="">{t('fields.genderOptions.select')}</option>
<option value="male">{t('fields.genderOptions.male')}</option>
<option value="female">{t('fields.genderOptions.female')}</option>
<option value="other">{t('fields.genderOptions.other')}</option>
</select>
</div>
</div>

<div className="grid gap-4 sm:grid-cols-2">  
    <div>  
      <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">{t('fields.state')}</label>  
      <select value={form.state || ''} onChange={(e) => handleStateChange(e.target.value)} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]">  
        <option value="">{t('fields.stateSelect')}</option>  
        {INDIAN_STATES.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}  
      </select>  
    </div>  
    <div>  
      <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">{t('fields.district')}</label>  
      <select  
        value={form.district || ''}  
        onChange={(e) => handleChange('district', e.target.value)}  
        disabled={!form.state}  
        className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)] disabled:bg-[var(--color-accent)] disabled:text-[var(--color-text-muted)]"  
      >  
        <option value="">{t('fields.districtSelect')}</option>  
        {districtNotInList && <option value={form.district}>{form.district}</option>}  
        {districtOptions.map((d) => <option key={d} value={d}>{d}</option>)}  
      </select>  
    </div>  
  </div>  

  <div>  
    <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">{t('fields.occupation')}</label>  
    <input value={form.occupation || ''} onChange={(e) => handleChange('occupation', e.target.value)} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" />  
  </div>  

  <label className="flex items-center gap-2 text-sm text-[var(--color-text)]">  
    <input type="checkbox" checked={form.isStudent || false} onChange={(e) => handleChange('isStudent', e.target.checked)} />  
    {t('fields.isStudent')}  
  </label>  

  <div className="grid gap-4 sm:grid-cols-2">  
    <div>  
      <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">{t('fields.annualIncome')}</label>  
      <input type="number" value={form.annualIncome ?? ''} onChange={(e) => handleChange('annualIncome', Number(e.target.value))} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" />  
    </div>  
    <div>  
      <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">{t('fields.category')}</label>  
      <select value={form.category || ''} onChange={(e) => handleChange('category', e.target.value)} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]">  
        <option value="">{t('fields.categorySelect')}</option>  
        <option value="General">General</option>  
        <option value="OBC">OBC</option>  
        <option value="SC">SC</option>  
        <option value="ST">ST</option>  
      </select>  
    </div>  
  </div>  

  <div>  
    <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">{t('fields.familySize')}</label>  
    <input type="number" value={form.familySize ?? ''} onChange={(e) => handleChange('familySize', Number(e.target.value))} className="w-full max-w-[200px] rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" />  
  </div>  

  <motion.button type="submit" whileTap={{ scale: 0.98 }} disabled={isSaving} className="rounded-lg gradient-primary px-6 py-2.5 text-sm font-medium text-white disabled:opacity-60">  
    {isSaving ? t('common:buttons.saving') : t('common:buttons.saveProfile')}  
  </motion.button>  
</form>

);
}