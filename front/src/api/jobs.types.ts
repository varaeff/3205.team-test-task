import type { Job, JobListItem } from "@/types";

export interface CreateJobDto {
  urls: string[];
}

export interface CreateJobResponse {
  jobId: string;
}

export type GetJobsResponse = JobListItem[];

export type GetJobByIdResponse = Job;
