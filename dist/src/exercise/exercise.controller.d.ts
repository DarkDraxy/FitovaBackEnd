import { ExerciseService } from './exercise.service';
import { CreateExerciseDto } from './dto/create-exercise.dto';
import { DateRangeQueryDto } from '../common/dto/date-range-query.dto';
export declare class ExerciseController {
    private readonly exerciseService;
    constructor(exerciseService: ExerciseService);
    create(dto: CreateExerciseDto, user: {
        userId: string;
    }): Promise<import("./interfaces/exercise-repository.interface").Exercise>;
    findAll(user: {
        userId: string;
    }, query: DateRangeQueryDto): Promise<import("./interfaces/exercise-repository.interface").Exercise[]>;
    findOne(id: string, user: {
        userId: string;
    }): Promise<import("./interfaces/exercise-repository.interface").Exercise>;
    update(id: string, dto: CreateExerciseDto, user: {
        userId: string;
    }): Promise<import("./interfaces/exercise-repository.interface").Exercise | null>;
    delete(id: string, user: {
        userId: string;
    }): Promise<void>;
}
