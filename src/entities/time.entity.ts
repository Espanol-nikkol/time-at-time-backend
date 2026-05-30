import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './user.entity';

export enum TimeType {
  Rest = 'rest',
  Productive = 'productive',
}
@Entity()
export class Time {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: Date;

  @ManyToOne(() => User, (user) => user.times)
  user: User;

  @Column({ default: 0 })
  time: number;

  @Column({ type: 'enum', enum: TimeType })
  type: TimeType;
}
