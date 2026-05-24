import { IsIn, IsNotEmpty, IsPositive, IsString } from 'class-validator';

export class CreateFoodDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del alimento es obligatorio (RN-12)' })
  name: string;

  @IsPositive({ message: 'La cantidad debe ser un valor positivo (RN-13)' })
  quantity: number;

  @IsString()
  @IsNotEmpty({ message: 'La unidad es obligatoria' })
  unit: string;

  @IsIn(['desayuno', 'almuerzo', 'cena', 'snack'], {
    message: 'El horario debe ser: desayuno, almuerzo, cena o snack (RN-12)',
  })
  mealTime: string;
}
