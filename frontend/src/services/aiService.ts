import api from './api';

const aiService = {
  explainEligibility: async (schemeId: string) => {
    const res: any = await api.get(`/ai/explain/${schemeId}`);
    return res.data;
  },
};

export default aiService;