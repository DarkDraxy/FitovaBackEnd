export interface Exercise {
    id?: string;
    userId: string;
    name: string;
    weight: number;
    sets: number;
    reps: number;
    durationMinutes: number;
    date: string;
    notes?: string;
    createdAt?: Date;
}
export interface IExerciseRepository {
    save(exercise: Partial<Exercise>): Promise<Exercise>;
    findByUser(userId: string): Promise<Exercise[]>;
    findById(id: string): Promise<Exercise | null>;
    findByUserAndDateRange(userId: string, startDate: string, endDate: string): Promise<Exercise[]>;
    update(id: string, data: Partial<Exercise>): Promise<void>;
    delete(id: string): Promise<void>;
}
