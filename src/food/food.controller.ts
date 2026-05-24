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
import { FoodService } from './food.service';
import { CreateFoodDto } from './dto/create-food.dto';
import { AuthGuard } from '../common/guards/auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { DateRangeQueryDto } from '../common/dto/date-range-query.dto';

@Controller('foods')
export class FoodController {
  constructor(private readonly foodService: FoodService) {}

  @Get('catalog')
  getCatalog() {
    return this.foodService.getCatalog();
  }

  @Get('search')
  search(@Query('q') query: string) {
    return this.foodService.search(query);
  }

  @Get()
  @UseGuards(AuthGuard)
  findAll(
    @CurrentUser() user: { userId: string },
    @Query() query: DateRangeQueryDto,
  ) {
    return this.foodService.findByUser(user.userId, query);
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  findOne(
    @Param('id') id: string,
    @CurrentUser() user: { userId: string },
  ) {
    return this.foodService.findById(id, user.userId);
  }

  @Post()
  @UseGuards(AuthGuard)
  register(
    @Body() dto: CreateFoodDto,
    @CurrentUser() user: { userId: string },
  ) {
    return this.foodService.register(dto, user.userId);
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  update(
    @Param('id') id: string,
    @Body() dto: CreateFoodDto,
    @CurrentUser() user: { userId: string },
  ) {
    return this.foodService.update(id, dto, user.userId);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  delete(
    @Param('id') id: string,
    @CurrentUser() user: { userId: string },
  ) {
    return this.foodService.delete(id, user.userId);
  }
}
