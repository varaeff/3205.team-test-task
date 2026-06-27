export type JobStatus =
  | 'pending'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'failed';

export type UrlStatus =
  | 'pending'
  | 'in_progress'
  | 'success'
  | 'error'
  | 'cancelled';

export interface UrlResult {
  url: string;
  status: UrlStatus;
  httpStatus?: number;
  error?: string;
  startedAt?: Date;
  finishedAt?: Date;
  durationMs?: number;
}

export interface Job {
  id: string;
  createdAt: Date;
  status: JobStatus;
  urls: UrlResult[];
}

export interface JobListItem {
  id: string;
  createdAt: Date;
  status: JobStatus;
  urlCount: number;
  stats: {
    success: number;
    error: number;
  };
}
