import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('food_entries')
export class FoodEntryEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  name: string;

  @Column('float')
  quantity: number;

  @Column()
  unit: string;

  @Column()
  mealTime: string;

  @Column('float', { nullable: true })
  calories: number;

  @CreateDateColumn()
  createdAt: Date;
}
