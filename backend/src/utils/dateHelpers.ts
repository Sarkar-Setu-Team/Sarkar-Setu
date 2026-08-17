import { DEADLINE_WARNING_DAYS } from '../config/constants';

export const daysBetween = (date1: Date, date2: Date): number => {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.ceil((date2.getTime() - date1.getTime()) / msPerDay);
};

export const getDeadlineStatus = (deadlineDate: Date): 'safe' | 'approaching' | 'urgent' => {
  const daysLeft = daysBetween(new Date(), deadlineDate);
  if (daysLeft <= DEADLINE_WARNING_DAYS.URGENT_THRESHOLD) return 'urgent';
  if (daysLeft <= DEADLINE_WARNING_DAYS.APPROACHING_THRESHOLD) return 'approaching';
  return 'safe';
};

export const formatDate = (date: Date): string => {
  return new Date(date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const isPastDate = (date: Date): boolean => {
  return new Date(date).getTime() < Date.now();
};