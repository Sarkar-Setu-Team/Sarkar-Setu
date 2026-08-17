import api from './api';

const eligibilityService = {
  checkEligibility: async (schemeId: string) => {
    const res: any = await api.get(`/eligibility/check/${schemeId}`);
    return res.data;
  },

  checkAllEligibleSchemes: async () => {
    const res: any = await api.get('/eligibility/check-all');
    return res.data;
  },
};

export default eligibilityService;