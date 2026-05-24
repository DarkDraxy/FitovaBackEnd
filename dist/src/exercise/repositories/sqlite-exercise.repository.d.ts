import { Repository } from 'typeorm';
import { Exercise, IExerciseRepository } from '../interfaces/exercise-repository.interface';
import { ExerciseEntity } from '../entities/exercise.entity';
export declare class SQLiteExerciseRepository implements IExerciseRepository {
    private readonly orm;
    constructor(orm: Repository<ExerciseEntity>);
    private toDomain;
    save(data: Partial<Exercise>): Promise<Exercise>;
    findByUser(userId: string): Promise<Exercise[]>;
    findById(id: string): Promise<Exercise | null>;
    findByUserAndDateRange(userId: string, startDate: string, endDate: string): Promise<Exercise[]>;
    update(id: string, data: Partial<Exercise>): Promise<void>;
    delete(id: string): Promise<void>;
}
