import { ValidationException } from '../../src/common/exceptions/validation.exception';
import { ExerciseService } from '../../src/exercise/exercise.service';
import { ProgressService } from '../../src/progress/progress.service';
import { IExerciseRepository } from '../../src/exercise/interfaces/exercise-repository.interface';

describe('ExerciseService', () => {
  const exerciseRepo: jest.Mocked<IExerciseRepository> = {
    save: jest.fn(),
    findByUser: jest.fn(),
    findById: jest.fn(),
    findByUserAndDateRange: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  const progressService = {
    notify: jest.fn(),
  } as unknown as ProgressService;

  const service = new ExerciseService(exerciseRepo, progressService);

  beforeEach(() => jest.clearAllMocks());

  it('saves a valid exercise and notifies progress observers', async () => {
    exerciseRepo.save.mockResolvedValue({
      id: '1',
      userId: 'u1',
      name: 'Press banca',
      weight: 60,
      sets: 3,
      reps: 10,
      durationMinutes: 30,
      date: '2025-01-01',
    });

    await service.save(
      {
        name: 'Press banca',
        weight: 60,
        sets: 3,
        reps: 10,
        durationMinutes: 30,
        date: '2025-01-01',
      },
      'u1',
    );

    expect(exerciseRepo.save).toHaveBeenCalled();
    expect(progressService.notify).toHaveBeenCalledWith('u1');
  });

  it('rejects non-positive numeric values', async () => {
    await expect(
      service.save(
        {
          name: 'Sentadilla',
          weight: 0,
          sets: 3,
          reps: 10,
          durationMinutes: 20,
          date: '2025-01-01',
        },
        'u1',
      ),
    ).rejects.toBeInstanceOf(ValidationException);
  });
});
