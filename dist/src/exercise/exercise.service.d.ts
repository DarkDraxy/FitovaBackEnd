import { IExerciseRepository } from './interfaces/exercise-repository.interface';
import { ProgressService } from '../progress/progress.service';
import { CreateExerciseDto } from './dto/create-exercise.dto';
import { DateRangeQueryDto } from '../common/dto/date-range-query.dto';
export declare class ExerciseService {
    private readonly exerciseRepo;
    private readonly progressService;
    constructor(exerciseRepo: IExerciseRepository, progressService: ProgressService);
    save(data: CreateExerciseDto, userId: string): Promise<import("./interfaces/exercise-repository.interface").Exercise>;
    findByUser(userId: string, query?: DateRangeQueryDto): Promise<import("./interfaces/exercise-repository.interface").Exercise[]>;
    findById(id: string, userId: string): Promise<import("./interfaces/exercise-repository.interface").Exercise>;
    update(id: string, data: Partial<CreateExerciseDto>, userId: string): Promise<import("./interfaces/exercise-repository.interface").Exercise | null>;
    delete(id: string, userId: string): Promise<void>;
    private validate;
}
