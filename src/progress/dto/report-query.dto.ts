import { IsDateString, IsOptional } from 'class-validator';

export class ReportQuery {
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;
}
