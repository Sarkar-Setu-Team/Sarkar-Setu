import api from './api';

const documentService = {
  listMyDocuments: async () => {
    const res: any = await api.get('/documents');
    return res.data;
  },

  uploadDocument: async (documentName: string, file: File) => {
    const formData = new FormData();
    formData.append('documentName', documentName);
    formData.append('file', file);

    const res: any = await api.post('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  getReadiness: async (schemeId: string) => {
    const res: any = await api.get(`/documents/readiness/${schemeId}`);
    return res.data;
  },
};

export default documentService;