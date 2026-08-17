

// import { motion } from 'framer-motion';
// import Navbar from '../../components/common/Navbar';
// import Footer from '../../components/common/Footer';
// import ProfileForm from '../../components/profile/ProfileForm';
// import ProfileCompletionMeter from '../../components/profile/ProfileCompletionMeter';
// import { useProfile } from '../../hooks/useProfile';

// export default function ProfilePage() {
//   const { profile, isLoading, updateProfile, isUpdating } = useProfile();

//   const handleSave = (data: Parameters<typeof updateProfile>[0]) => {
//     updateProfile(data);
//   };

//   return (
//     <>
//       <Navbar />

//       <main className="mx-auto max-w-4xl px-6 py-10">
//         <h1 className="text-2xl font-bold text-[var(--color-text)]">
//           My Profile
//         </h1>

//         <p className="mt-1 text-sm text-[var(--color-text-muted)]">
//           Keep this updated — it's what we use to match you with eligible schemes.
//         </p>

//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="mt-6"
//         >
//           <ProfileCompletionMeter
//             profile={profile}
//             isLoading={isLoading}
//           />
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="mt-6 rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow"
//         >
//           <ProfileForm
//             profile={profile}
//             isLoading={isLoading}
//             onSave={handleSave}
//             isSaving={isUpdating}
//           />
//         </motion.div>
//       </main>

//       <Footer />
//     </>
//   );
// }

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import ProfileForm from '../../components/profile/ProfileForm';
import ProfileCompletionMeter from '../../components/profile/ProfileCompletionMeter';
import Toast from '../../components/common/Toast';
import { useProfile } from '../../hooks/useProfile';

export default function ProfilePage() {
const { t } = useTranslation('profile');
const { t: tCommon } = useTranslation('common');
const { profile, isLoading, updateProfile, isUpdating } = useProfile();
const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

const handleSave = (data: any) => {
updateProfile(data, {
onSuccess: () => setToast({ message: tCommon('toast.profileSaved'), type: 'success' }),
onError: () => setToast({ message: tCommon('toast.profileSaveFailed'), type: 'error' }),
});
};

return (
<>
<Navbar />
<main className="mx-auto max-w-4xl px-6 py-10">
<h1 className="text-2xl font-bold text-[var(--color-text)]">{t('title')}</h1>
<p className="mt-1 text-sm text-[var(--color-text-muted)]">{t('subtitle')}</p>

<motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">  
      <ProfileCompletionMeter profile={profile} isLoading={isLoading} />  
    </motion.div>  

    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-6 rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">  
      <ProfileForm profile={profile} isLoading={isLoading} onSave={handleSave} isSaving={isUpdating} />  
    </motion.div>  
  </main>  
  <Footer />  

  <Toast message={toast?.message || ''} type={toast?.type} isVisible={!!toast} onClose={() => setToast(null)} />  
</>

);
}