import { Injectable } from '@nestjs/common';
import { runWithConcurrency } from './concurrency';
import { JobsRepository } from './jobs.repository';
import { UrlCheckerService } from './url-checker.service';

@Injectable()
export class JobsProcessor {
  private readonly concurrencyLimit = 5;

  constructor(
    private readonly repository: JobsRepository,
    private readonly urlChecker: UrlCheckerService,
  ) {}

  async process(jobId: string): Promise<void> {
    const job = this.repository.findById(jobId);

    if (!job || job.status === 'cancelled') {
      return;
    }

    job.status = 'in_progress';

    try {
      await runWithConcurrency(
        job.urls,
        this.concurrencyLimit,
        async (item) => {
          if (item.status === 'cancelled') {
            return;
          }

          if (this.isCancelled(jobId)) {
            if (item.status === 'pending') {
              item.status = 'cancelled';
            }

            return;
          }

          item.status = 'in_progress';
          item.startedAt = new Date();

          const started = Date.now();
          const controller = new AbortController();

          this.repository.addAbortController(jobId, controller);

          try {
            const response = await this.urlChecker.check(
              item.url,
              controller.signal,
            );

            await this.urlChecker.delayRandom();

            if (this.isCancelled(jobId)) {
              item.status = 'cancelled';
              return;
            }

            item.httpStatus = response.status;
            item.status = response.ok ? 'success' : 'error';

            if (!response.ok) {
              item.error = `HTTP status ${response.status}`;
            }
          } catch (error) {
            if (this.isCancelled(jobId)) {
              item.status = 'cancelled';
              return;
            }

            item.status = 'error';
            item.error =
              error instanceof Error ? error.message : 'Unknown error';
          } finally {
            item.finishedAt = new Date();
            item.durationMs = Date.now() - started;

            this.repository.removeAbortController(jobId, controller);
          }
        },
      );

      if (!this.isCancelled(jobId)) {
        const hasErrors = job.urls.some((item) => item.status === 'error');

        job.status = hasErrors ? 'failed' : 'completed';
      }
    } catch {
      if (!this.isCancelled(jobId)) {
        job.status = 'failed';
      }
    } finally {
      this.repository.deleteAbortControllers(jobId);
    }
  }

  private isCancelled(jobId: string): boolean {
    return this.repository.findById(jobId)?.status === 'cancelled';
  }
}
