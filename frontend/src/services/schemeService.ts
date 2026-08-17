import api from './api';

interface SchemeFilters {
  category?: string;
  state?: string;
  search?: string;
}

const schemeService = {
  list: async (filters: SchemeFilters = {}) => {
    const res: any = await api.get('/schemes', { params: filters });
    return res.data;
  },

  getById: async (id: string) => {
    const res: any = await api.get(`/schemes/${id}`);
    return res.data;
  },
};

export default schemeService;