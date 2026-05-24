import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ExerciseService } from './exercise.service';
import { CreateExerciseDto } from './dto/create-exercise.dto';
import { AuthGuard } from '../common/guards/auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { DateRangeQueryDto } from '../common/dto/date-range-query.dto';

@Controller('exercises')
@UseGuards(AuthGuard)
export class ExerciseController {
  constructor(private readonly exerciseService: ExerciseService) {}

  @Post()
  create(
    @Body() dto: CreateExerciseDto,
    @CurrentUser() user: { userId: string },
  ) {
    return this.exerciseService.save(dto, user.userId);
  }

  @Get()
  findAll(
    @CurrentUser() user: { userId: string },
    @Query() query: DateRangeQueryDto,
  ) {
    return this.exerciseService.findByUser(user.userId, query);
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
    @CurrentUser() user: { userId: string },
  ) {
    return this.exerciseService.findById(id, user.userId);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: CreateExerciseDto,
    @CurrentUser() user: { userId: string },
  ) {
    return this.exerciseService.update(id, dto, user.userId);
  }

  @Delete(':id')
  delete(
    @Param('id') id: string,
    @CurrentUser() user: { userId: string },
  ) {
    return this.exerciseService.delete(id, user.userId);
  }
}
