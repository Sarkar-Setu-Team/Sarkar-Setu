// import { useState, useRef } from 'react';
// import { useMutation } from '@tanstack/react-query';
// import voiceService from '../services/voiceService';
// import { useLanguage } from './useLanguage';

// interface VoiceAssistantResponse {
//   transcript: string;
//   responseText: string;
//   audioResponseBase64?: string;
// }

// // Full voice query flow: record audio → send to backend (Whisper + LLM) → get spoken response.
// // Uses actual audio recording (not just Web Speech API transcript) so accuracy is backend-verified.
// export function useVoiceAssistant() {
//   const { language } = useLanguage();
//   const [isRecording, setIsRecording] = useState(false);
//   const [response, setResponse] = useState<VoiceAssistantResponse | null>(null);
//   const mediaRecorderRef = useRef<MediaRecorder | null>(null);
//   const chunksRef = useRef<BlobPart[]>([]);

//   const mutation = useMutation({
//     mutationFn: (audioBlob: Blob) => voiceService.sendVoiceQuery(audioBlob, language),
//     onSuccess: (data) => {
//       setResponse(data);
//       if (data.audioResponseBase64) {
//         const audio = new Audio(`data:audio/mp3;base64,${data.audioResponseBase64}`);
//         audio.play();
//       }
//     },
//   });

//   const startRecording = async () => {
//     const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
//     const recorder = new MediaRecorder(stream);
//     chunksRef.current = [];

//     recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
//     recorder.onstop = () => {
//       const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
//       mutation.mutate(blob);
//       stream.getTracks().forEach((track) => track.stop());
//     };

//     recorder.start();
//     mediaRecorderRef.current = recorder;
//     setIsRecording(true);
//     setResponse(null);
//   };

//   const stopRecording = () => {
//     mediaRecorderRef.current?.stop();
//     setIsRecording(false);
//   };

//   return {
//     isRecording,
//     startRecording,
//     stopRecording,
//     response,
//     isProcessing: mutation.isPending,
//   };
// }

import { useState, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import voiceService from '../services/voiceService';
import { useLanguage } from './useLanguage';

interface VoiceAssistantResponse {
  transcript: string;
  responseText: string;
  audioResponseBase64?: string;
}

export function useVoiceAssistant() {
  const { language } = useLanguage();
  const [isRecording, setIsRecording] = useState(false);
  const [response, setResponse] = useState<VoiceAssistantResponse | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);

  const mutation = useMutation({
    mutationFn: (audioBlob: Blob) => voiceService.sendVoiceQuery(audioBlob, language),
    onSuccess: (data) => {
      setResponse(data);
      if (data.audioResponseBase64) {
        const audio = new Audio(`data:audio/mp3;base64,${data.audioResponseBase64}`);
        audio.play();
      }
    },
  });

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    chunksRef.current = [];

    recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      mutation.mutate(blob);
      stream.getTracks().forEach((track) => track.stop());
    };

    recorder.start();
    mediaRecorderRef.current = recorder;
    setIsRecording(true);
    setResponse(null);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  return {
    isRecording,
    startRecording,
    stopRecording,
    response,
    isProcessing: mutation.isPending,
    error: mutation.isError ? (mutation.error as any)?.message || 'Voice assistant unavailable' : null,
  };
}