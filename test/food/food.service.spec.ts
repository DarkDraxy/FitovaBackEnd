import { ValidationException } from '../../src/common/exceptions/validation.exception';
import { FoodService } from '../../src/food/food.service';
import { ProgressService } from '../../src/progress/progress.service';
import { IFoodRepository } from '../../src/food/interfaces/food-repository.interface';

describe('FoodService', () => {
  const foodRepo: jest.Mocked<IFoodRepository> = {
    save: jest.fn(),
    findById: jest.fn(),
    findByUser: jest.fn(),
    findByUserAndDateRange: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    searchLocal: jest.fn(),
    findAllCatalog: jest.fn(),
    findCatalogByName: jest.fn(),
  };

  const progressService = {
    notify: jest.fn(),
  } as unknown as ProgressService;

  const service = new FoodService(foodRepo, progressService);

  beforeEach(() => jest.clearAllMocks());

  it('searches local catalog with at least 2 characters', async () => {
    foodRepo.searchLocal.mockResolvedValue([{ id: 1, name: 'Avena', caloriesPer100g: 389, unit: 'g' }]);
    const result = await service.search('ave');
    expect(result.results).toHaveLength(1);
    expect(result.results[0]).toMatchObject({
      name: 'Avena',
      calories: 389,
      servingSize: '100 g',
    });
  });

  it('rejects short search queries', async () => {
    await expect(service.search('a')).rejects.toBeInstanceOf(ValidationException);
  });
});
