import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Exercise,
  IExerciseRepository,
} from '../interfaces/exercise-repository.interface';
import { ExerciseEntity } from '../entities/exercise.entity';

@Injectable()
export class SQLiteExerciseRepository implements IExerciseRepository {
  constructor(
    @InjectRepository(ExerciseEntity)
    private readonly orm: Repository<ExerciseEntity>,
  ) {}

  private toDomain(entity: ExerciseEntity): Exercise {
    return {
      id: entity.id,
      userId: entity.userId,
      name: entity.name,
      weight: entity.weight,
      sets: entity.sets,
      reps: entity.reps,
      durationMinutes: entity.durationMinutes,
      date: entity.date,
      notes: entity.notes,
      createdAt: entity.createdAt,
    };
  }

  async save(data: Partial<Exercise>): Promise<Exercise> {
    const saved = await this.orm.save(data);
    return this.toDomain(saved);
  }

  async findByUser(userId: string): Promise<Exercise[]> {
    const entities = await this.orm.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
    return entities.map((e) => this.toDomain(e));
  }

  async findById(id: string): Promise<Exercise | null> {
    const entity = await this.orm.findOneBy({ id });
    return entity ? this.toDomain(entity) : null;
  }

  async findByUserAndDateRange(
    userId: string,
    startDate: string,
    endDate: string,
  ): Promise<Exercise[]> {
    const entities = await this.orm
      .createQueryBuilder('exercise')
      .where('exercise.userId = :userId', { userId })
      .andWhere('exercise.date >= :startDate', { startDate })
      .andWhere('exercise.date <= :endDate', { endDate })
      .orderBy('exercise.date', 'DESC')
      .getMany();
    return entities.map((e) => this.toDomain(e));
  }

  async update(id: string, data: Partial<Exercise>): Promise<void> {
    await this.orm.update(id, data);
  }

  async delete(id: string): Promise<void> {
    await this.orm.delete(id);
  }
}
