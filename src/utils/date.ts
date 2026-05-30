import { format, parse } from 'date-fns';
import { Period, PeriodDto } from '../modules/time/dto/get-time-for-period.dto';

export const parseDate = (dateString: string): Date =>
  parse(dateString, 'dd.MM.yyyy', new Date());

export const formatDate = (date: Date): string => format(date, 'dd.MM.yyyy');

export const parsePeriodDto = (data: PeriodDto): Period => ({
  startDate: parseDate(data.startDate),
  endDate: parseDate(data.endDate),
});
