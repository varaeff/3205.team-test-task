import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateJobDto } from './dto/create-job.dto';
import { JobsProcessor } from './jobs.processor';
import { JobsRepository } from './jobs.repository';
import { Job, JobListItem } from './jobs.types';

@Injectable()
export class JobsService {
  constructor(
    private readonly repository: JobsRepository,
    private readonly processor: JobsProcessor,
  ) {}

  create(dto: CreateJobDto): { jobId: string } {
    const job: Job = {
      id: randomUUID(),
      createdAt: new Date(),
      status: 'pending',
      urls: dto.urls.map((url) => ({
        url,
        status: 'pending',
      })),
    };

    this.repository.create(job);

    void this.processor.process(job.id);

    return { jobId: job.id };
  }

  findAll(): JobListItem[] {
    return this.repository.findAll().map((job) => {
      const success = job.urls.filter(
        (item) => item.status === 'success',
      ).length;
      const error = job.urls.filter((item) => item.status === 'error').length;

      return {
        id: job.id,
        createdAt: job.createdAt,
        status: job.status,
        urlCount: job.urls.length,
        stats: {
          success,
          error,
        },
      };
    });
  }

  findOne(id: string): Job {
    const job = this.repository.findById(id);

    if (!job) {
      throw new NotFoundException('Job not found');
    }

    return job;
  }

  cancel(id: string): Job {
    const job = this.findOne(id);

    if (job.status === 'completed' || job.status === 'failed') {
      return job;
    }

    job.status = 'cancelled';

    for (const item of job.urls) {
      if (item.status === 'pending') {
        item.status = 'cancelled';
      }
    }

    this.repository.abortJobControllers(id);

    return job;
  }
}
