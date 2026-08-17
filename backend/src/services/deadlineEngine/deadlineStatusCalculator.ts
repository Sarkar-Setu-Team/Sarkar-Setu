import DeadlineModel from '../../models/Deadline.model';
import { getDeadlineStatus, daysBetween } from '../../utils/dateHelpers';
import mongoose from 'mongoose';

export interface DeadlineWithStatus {
  id: string;
  schemeId: string;
  title: string;
  deadlineDate: Date;
  daysRemaining: number;
  status: 'safe' | 'approaching' | 'urgent';
}

export const getUpcomingDeadlines = async (schemeIds: string[]): Promise<DeadlineWithStatus[]> => {
  const deadlines = await DeadlineModel.find({
    schemeId: { $in: schemeIds.map((id) => new mongoose.Types.ObjectId(id)) },
    deadlineDate: { $gte: new Date() },
  }).sort({ deadlineDate: 1 });

  return deadlines.map((d) => ({
    id: d._id.toString(),
    schemeId: d.schemeId.toString(),
    title: d.title,
    deadlineDate: d.deadlineDate,
    daysRemaining: daysBetween(new Date(), d.deadlineDate),
    status: getDeadlineStatus(d.deadlineDate),
  }));
};