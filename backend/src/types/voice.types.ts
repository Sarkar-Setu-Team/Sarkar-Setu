export interface VoiceQueryRequest {
  audioBuffer?: Buffer;
  textFallback?: string;
  language: 'en' | 'hi';
}

export interface VoiceQueryResponse {
  transcript: string;
  responseText: string;
  audioResponseBase64?: string;
  queryType: string;
}