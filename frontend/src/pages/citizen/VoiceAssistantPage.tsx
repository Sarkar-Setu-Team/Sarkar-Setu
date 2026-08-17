// import { motion } from 'framer-motion';
// import Navbar from '../../components/common/Navbar';
// import Footer from '../../components/common/Footer';
// import VoiceOrb from '../../components/voice-assistant/VoiceOrb';
// import VoiceTranscriptBubble from '../../components/voice-assistant/VoiceTranscriptBubble';
// import VoiceResponsePlayer from '../../components/voice-assistant/VoiceResponsePlayer';
// import ChatWindow from '../../components/voice-assistant/ChatWindow';
// import { useVoiceAssistant } from '../../hooks/useVoiceAssistant';
// import { useState } from 'react';

// export default function VoiceAssistantPage() {
//   const { isRecording, startRecording, stopRecording, response, isProcessing } = useVoiceAssistant();
//   const [useTextFallback, setUseTextFallback] = useState(false);

//   return (
//     <>
//       <Navbar />
//       <main className="mx-auto max-w-2xl px-6 py-10">
//         <div className="text-center">
//           <h1 className="text-2xl font-bold text-[var(--color-text)]">Voice Assistant</h1>
//           <p className="mt-1 text-sm text-[var(--color-text-muted)]">
//             Bolke puchhiye — "Mujhe education ke liye scheme chahiye"
//           </p>
//         </div>

//         {!useTextFallback ? (
//           <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-10 flex flex-col items-center gap-8 rounded-2xl border border-[var(--color-border)] bg-white p-10 card-shadow">
//             <VoiceOrb isListening={isRecording} isProcessing={isProcessing} onPress={isRecording ? stopRecording : startRecording} />

//             <p className="text-sm text-[var(--color-text-muted)]">
//               {isRecording ? 'Listening... tap to stop' : isProcessing ? 'Processing...' : 'Tap to speak'}
//             </p>

//             {response && (
//               <div className="w-full space-y-4">
//                 <VoiceTranscriptBubble role="user" text={response.transcript} />
//                 <VoiceTranscriptBubble role="ai" text={response.responseText} />
//                 {response.audioResponseBase64 && (
//                   <VoiceResponsePlayer audioBase64={response.audioResponseBase64} />
//                 )}
//               </div>
//             )}

//             <button
//               onClick={() => setUseTextFallback(true)}
//               className="text-xs font-medium text-[var(--color-primary)]"
//             >
//               Prefer typing instead?
//             </button>
//           </motion.div>
//         ) : (
//           <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
//             <ChatWindow />
//             <button
//               onClick={() => setUseTextFallback(false)}
//               className="mt-3 text-xs font-medium text-[var(--color-primary)]"
//             >
//               Switch back to voice
//             </button>
//           </motion.div>
//         )}
//       </main>
//       <Footer />
//     </>
//   );
// }

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import VoiceOrb from '../../components/voice-assistant/VoiceOrb';
import VoiceTranscriptBubble from '../../components/voice-assistant/VoiceTranscriptBubble';
import VoiceResponsePlayer from '../../components/voice-assistant/VoiceResponsePlayer';
import ChatWindow from '../../components/voice-assistant/ChatWindow';
import { useVoiceAssistant } from '../../hooks/useVoiceAssistant';
import { useState } from 'react';

export default function VoiceAssistantPage() {
  const { t } = useTranslation('voice');
  const { isRecording, startRecording, stopRecording, response, isProcessing, error } = useVoiceAssistant();
  const [useTextFallback, setUseTextFallback] = useState(false);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-2xl px-6 py-10">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[var(--color-text)]">{t('title')}</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">{t('subtitle')}</p>
        </div>

        {!useTextFallback ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-10 flex flex-col items-center gap-8 rounded-2xl border border-[var(--color-border)] bg-white p-10 card-shadow">
            <VoiceOrb isListening={isRecording} isProcessing={isProcessing} onPress={isRecording ? stopRecording : startRecording} />

            <p className="text-sm text-[var(--color-text-muted)]">
              {isRecording ? t('listening') : isProcessing ? t('processing') : t('tapToSpeak')}
            </p>

            {error && (
              <p className="rounded-lg bg-[#FFF4E0] px-4 py-3 text-center text-xs text-[var(--color-warning)]">
                {t('notConfigured')}
              </p>
            )}

            {response && (
              <div className="w-full space-y-4">
                <VoiceTranscriptBubble role="user" text={response.transcript} />
                <VoiceTranscriptBubble role="ai" text={response.responseText} />
                {response.audioResponseBase64 && <VoiceResponsePlayer audioBase64={response.audioResponseBase64} />}
              </div>
            )}

            <button onClick={() => setUseTextFallback(true)} className="text-xs font-medium text-[var(--color-primary)]">
              {t('preferTyping')}
            </button>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
            <ChatWindow />
            <button onClick={() => setUseTextFallback(false)} className="mt-3 text-xs font-medium text-[var(--color-primary)]">
              {t('switchToVoice')}
            </button>
          </motion.div>
        )}
      </main>
      <Footer />
    </>
  );
}
