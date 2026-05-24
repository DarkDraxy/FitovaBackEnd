import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../common/guards/auth.guard';
import { ProgressService } from './progress.service';
import { ReportQuery } from './dto/report-query.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('progress')
@UseGuards(AuthGuard)
export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  @Get('dashboard')
  getDashboard(@CurrentUser() user: { userId: string }) {
    return this.progressService.getDashboardMetrics(user.userId);
  }

  @Get('history')
  getHistory(
    @Query() query: ReportQuery,
    @CurrentUser() user: { userId: string },
  ) {
    return this.progressService.getFilteredHistory(user.userId, query);
  }
}
