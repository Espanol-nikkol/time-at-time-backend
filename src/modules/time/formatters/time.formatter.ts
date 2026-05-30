import { Time } from '../../../entities/time.entity';
import { TimeDto } from '../dto/time.dto';
import { formatDate } from '../../../utils/date';
import List = Global.List;

export class TimeFormatter {
  constructor() {}
  public static format(data: Time): TimeDto {
    const { time, type, date, id } = data;
    return {
      date: formatDate(date),
      type,
      value: time,
      id,
    };
  }

  //Time напрямую из таблицы уже возвращаются в подходящем виде
  // проверить, почему при создании нового, он не такой
  // добавить общий форматтер для оборачивания в List
  public static formatList(items: Time[]): List<TimeDto> {
    return {
      items: items.map(TimeFormatter.format),
    };
  }
}
