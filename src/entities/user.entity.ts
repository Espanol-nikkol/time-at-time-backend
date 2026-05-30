import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Settings } from './settings.entity';
import { Time } from './time.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @OneToOne(() => Settings)
  @JoinColumn()
  settings: Settings;

  // check
  @OneToMany(() => Time, (time) => time.user)
  times: Time[];
}
