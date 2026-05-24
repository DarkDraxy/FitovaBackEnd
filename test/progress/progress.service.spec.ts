import { ProgressService } from '../../src/progress/progress.service';
import { DashboardViewObserver } from '../../src/progress/observers/dashboard-view.observer';
import { ReportServiceObserver } from '../../src/progress/observers/report-service.observer';

describe('ProgressService Observer', () => {
  it('notifies all subscribed observers', () => {
    const metricsRepo = { recalculate: jest.fn(), getMetrics: jest.fn() };
    const caloriesRepo = { rebuildDailySummary: jest.fn(), getDailySummary: jest.fn() };
    const dashboard = new DashboardViewObserver(metricsRepo as any);
    const report = new ReportServiceObserver(caloriesRepo as any);

    const service = new ProgressService(
      {} as any,
      {} as any,
      {} as any,
      metricsRepo as any,
      caloriesRepo as any,
      dashboard,
      report,
    );

    service.subscribe(dashboard);
    service.subscribe(report);
    service.notify('user-123');

    expect(metricsRepo.recalculate).toHaveBeenCalledWith('user-123');
    expect(caloriesRepo.rebuildDailySummary).toHaveBeenCalledWith('user-123');
  });
});
