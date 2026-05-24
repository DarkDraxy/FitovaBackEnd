import { Inject, Injectable } from '@nestjs/common';
import { IExerciseRepository } from './interfaces/exercise-repository.interface';
import { ProgressService } from '../progress/progress.service';
import { CreateExerciseDto } from './dto/create-exercise.dto';
import { ValidationException } from '../common/exceptions/validation.exception';
import { NotFoundException } from '../common/exceptions/not-found.exception';
import { DateRangeQueryDto } from '../common/dto/date-range-query.dto';

@Injectable()
export class ExerciseService {
  constructor(
    @Inject('IExerciseRepository')
    private readonly exerciseRepo: IExerciseRepository,
    private readonly progressService: ProgressService,
  ) {}

  async save(data: CreateExerciseDto, userId: string) {
    this.validate(data);
    const exercise = await this.exerciseRepo.save({ ...data, userId });
    this.progressService.notify(userId);
    return exercise;
  }

  async findByUser(userId: string, query?: DateRangeQueryDto) {
    if (query?.startDate || query?.endDate) {
      const startDate = query.startDate ?? '1970-01-01';
      const endDate = query.endDate ?? new Date().toISOString().split('T')[0];
      if (startDate > endDate) {
        throw new ValidationException('Rango de fechas inválido (RN-17)');
      }
      return this.exerciseRepo.findByUserAndDateRange(
        userId,
        startDate,
        endDate,
      );
    }
    return this.exerciseRepo.findByUser(userId);
  }

  async findById(id: string, userId: string) {
    const exercise = await this.exerciseRepo.findById(id);
    if (!exercise || exercise.userId !== userId) {
      throw new NotFoundException('Ejercicio no encontrado (RN-09)');
    }
    return exercise;
  }

  async update(id: string, data: Partial<CreateExerciseDto>, userId: string) {
    const exercise = await this.exerciseRepo.findById(id);
    if (!exercise || exercise.userId !== userId) {
      throw new ValidationException(
        'No autorizado o ejercicio no encontrado (RN-09)',
      );
    }
    await this.exerciseRepo.update(id, data);
    this.progressService.notify(userId);
    return this.exerciseRepo.findById(id);
  }

  async delete(id: string, userId: string): Promise<void> {
    const exercise = await this.exerciseRepo.findById(id);
    if (!exercise || exercise.userId !== userId) {
      throw new ValidationException(
        'No autorizado o ejercicio no encontrado (RN-09)',
      );
    }
    await this.exerciseRepo.delete(id);
    this.progressService.notify(userId);
  }

  private validate(data: CreateExerciseDto): void {
    if (!data.name || !data.date) {
      throw new ValidationException(
        'Nombre y fecha son obligatorios (RN-07)',
      );
    }
    if (data.sets <= 0 || data.reps <= 0 || data.weight <= 0) {
      throw new ValidationException(
        'Peso, series y repeticiones deben ser positivos (RN-08)',
      );
    }
  }
}
