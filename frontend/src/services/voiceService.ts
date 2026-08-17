import api from './api';

const voiceService = {
  sendVoiceQuery: async (audioBlob: Blob, language: string) => {
    const formData = new FormData();
    formData.append('audio', audioBlob, 'query.webm');
    formData.append('language', language);

    const res: any = await api.post('/voice/query', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  // Fallback path when browser's Web Speech API already produced text client-side
  sendTextFallback: async (text: string, language: string) => {
    const res: any = await api.post('/voice/query', { textFallback: text, language });
    return res.data;
  },
};

export default voiceService;