import { Inject, Injectable } from '@nestjs/common';
import { IFoodRepository } from './interfaces/food-repository.interface';
import { ProgressService } from '../progress/progress.service';
import { CreateFoodDto } from './dto/create-food.dto';
import { ValidationException } from '../common/exceptions/validation.exception';
import { NotFoundException } from '../common/exceptions/not-found.exception';
import { DateRangeQueryDto } from '../common/dto/date-range-query.dto';

@Injectable()
export class FoodService {
  constructor(
    @Inject('IFoodRepository')
    private readonly foodRepo: IFoodRepository,
    private readonly progressService: ProgressService,
  ) {}

  async register(data: CreateFoodDto, userId: string) {
    this.validate(data);
    const calories = await this.estimateCalories(data.name, data.quantity, data.unit);
    const food = await this.foodRepo.save({
      ...data,
      userId,
      calories,
      createdAt: new Date(),
    });
    this.progressService.notify(userId);
    return food;
  }

  async findByUser(userId: string, query?: DateRangeQueryDto) {
    if (query?.startDate || query?.endDate) {
      const startDate = query.startDate ?? '1970-01-01';
      const endDate = query.endDate ?? new Date().toISOString().split('T')[0];
      if (startDate > endDate) {
        throw new ValidationException('Rango de fechas inválido (RN-17)');
      }
      return this.foodRepo.findByUserAndDateRange(userId, startDate, endDate);
    }
    return this.foodRepo.findByUser(userId);
  }

  async findById(id: string, userId: string) {
    const food = await this.foodRepo.findById(id);
    if (!food || food.userId !== userId) {
      throw new NotFoundException('Alimento no encontrado (RN-14)');
    }
    return food;
  }

  async search(query: string) {
    if (!query || query.trim().length < 2) {
      throw new ValidationException(
        'Ingresa al menos 2 caracteres para buscar',
      );
    }
    const results = await this.foodRepo.searchLocal(query.trim());
    return {
      results: results.map((item) => this.toCatalogResponse(item)),
      ...(results.length === 0 ? { message: 'Sin resultados' } : {}),
    };
  }

  async getCatalog() {
    const items = await this.foodRepo.findAllCatalog();
    return items.map((item) => this.toCatalogResponse(item));
  }

  async update(id: string, data: Partial<CreateFoodDto>, userId: string) {
    const food = await this.foodRepo.findById(id);
    if (!food || food.userId !== userId) {
      throw new ValidationException(
        'No autorizado o alimento no encontrado (RN-14)',
      );
    }
    const calories =
      data.name && data.quantity && data.unit
        ? await this.estimateCalories(data.name, data.quantity, data.unit)
        : undefined;
    await this.foodRepo.update(id, { ...data, ...(calories !== undefined ? { calories } : {}) });
    this.progressService.notify(userId);
    return this.foodRepo.findById(id);
  }

  async delete(id: string, userId: string): Promise<void> {
    const food = await this.foodRepo.findById(id);
    if (!food || food.userId !== userId) {
      throw new ValidationException(
        'No autorizado o alimento no encontrado (RN-14)',
      );
    }
    await this.foodRepo.delete(id);
    this.progressService.notify(userId);
  }

  private toCatalogResponse(item: {
    id: number;
    name: string;
    caloriesPer100g: number;
    unit: string;
  }) {
    return {
      id: item.id,
      name: item.name,
      calories: item.caloriesPer100g,
      caloriesPer100g: item.caloriesPer100g,
      unit: item.unit,
      servingSize: `100 ${item.unit}`,
    };
  }

  private async estimateCalories(
    name: string,
    quantity: number,
    unit: string,
  ): Promise<number | undefined> {
    const catalogItem = await this.foodRepo.findCatalogByName(name);
    if (!catalogItem) {
      return undefined;
    }
    if (unit.toLowerCase() === catalogItem.unit.toLowerCase() || unit === 'g' || unit === 'ml') {
      return Math.round((quantity / 100) * catalogItem.caloriesPer100g);
    }
    return Math.round((quantity / 100) * catalogItem.caloriesPer100g);
  }

  private validate(data: CreateFoodDto): void {
    if (!data.name || !data.mealTime) {
      throw new ValidationException(
        'Nombre y horario son obligatorios (RN-12)',
      );
    }
    if (data.quantity <= 0) {
      throw new ValidationException(
        'La cantidad debe ser un valor positivo (RN-13)',
      );
    }
  }
}
