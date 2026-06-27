import { Injectable } from '@nestjs/common';
import { Job } from './jobs.types';

@Injectable()
export class JobsRepository {
  private readonly jobs = new Map<string, Job>();
  private readonly abortControllers = new Map<string, AbortController[]>();

  create(job: Job): void {
    this.jobs.set(job.id, job);
    this.abortControllers.set(job.id, []);
  }

  findAll(): Job[] {
    return [...this.jobs.values()];
  }

  findById(id: string): Job | undefined {
    return this.jobs.get(id);
  }

  addAbortController(jobId: string, controller: AbortController): void {
    const controllers = this.abortControllers.get(jobId);

    if (!controllers) {
      this.abortControllers.set(jobId, [controller]);
      return;
    }

    controllers.push(controller);
  }

  removeAbortController(jobId: string, controller: AbortController): void {
    const controllers = this.abortControllers.get(jobId);

    if (!controllers) {
      return;
    }

    const index = controllers.indexOf(controller);

    if (index !== -1) {
      controllers.splice(index, 1);
    }
  }

  abortJobControllers(jobId: string): void {
    const controllers = this.abortControllers.get(jobId) ?? [];

    controllers.forEach((controller) => controller.abort());
  }

  deleteAbortControllers(jobId: string): void {
    this.abortControllers.delete(jobId);
  }
}
