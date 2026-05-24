import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateExerciseDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del ejercicio es obligatorio (RN-07)' })
  name: string;

  @IsPositive({ message: 'El peso debe ser un número positivo (RN-08)' })
  weight: number;

  @IsPositive({ message: 'Las series deben ser un número positivo (RN-08)' })
  sets: number;

  @IsPositive({ message: 'Las repeticiones deben ser un número positivo (RN-08)' })
  reps: number;

  @IsPositive({ message: 'La duración debe ser un número positivo' })
  durationMinutes: number;

  @IsDateString({}, { message: 'La fecha es obligatoria (RN-07)' })
  date: string;

  @IsString()
  @IsOptional()
  notes?: string;
}
