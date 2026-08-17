import api from './api';

const deadlineService = {
  getMyDeadlines: async () => {
    const res: any = await api.get('/deadlines/my-deadlines');
    return res.data;
  },
};

export default deadlineService;