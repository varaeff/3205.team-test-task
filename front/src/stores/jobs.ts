import { defineStore } from "pinia";
import type { Job, JobListItem, JobStatus } from "@/types";
import { jobsApi } from "@/api/jobs.api";
import { useUiStore } from "./UI";

let activePollingTimer: ReturnType<typeof setInterval> | null = null;
let activePollingToken = 0;
let activePollingJobId: string | null = null;

let listPollingTimer: ReturnType<typeof setInterval> | null = null;
let listPollingToken = 0;

function isFinalJobStatus(status: JobStatus) {
  return ["completed", "failed", "cancelled"].includes(status);
}

export const useJobsStore = defineStore("jobs", {
  state: () => ({
    jobs: [] as JobListItem[],
    activeJob: null as Job | null,
  }),

  actions: {
    async addJob(job: string) {
      const uiStore = useUiStore();

      const urls = job
        .split("\n")
        .map((url) => url.trim())
        .filter(Boolean);

      if (!urls.length) return;

      uiStore.setError(null);

      try {
        const { jobId } = await jobsApi.create({ urls });

        await this.loadJobs();
        await this.loadJob(jobId);
      } catch (error) {
        uiStore.setError(
          error instanceof Error ? error.message : "Failed to create job",
        );
      }
    },

    async loadJobs() {
      this.jobs = await jobsApi.getAll();
      this.syncListPolling();
    },

    async loadJob(id: string) {
      this.activeJob = await jobsApi.getById(id);
      this.startActivePolling(id);
      this.syncListPolling();
    },

    async cancelJob(id: string) {
      await jobsApi.cancel(id);
      await this.loadJob(id);
      await this.loadJobs();
    },

    makeJobActive(job: JobListItem) {
      if (this.activeJob?.id === job.id) return;

      this.activeJob = {
        id: job.id,
        createdAt: job.createdAt,
        status: job.status,
        urls: [],
      };

      this.startActivePolling(job.id);
      this.syncListPolling();
    },

    startActivePolling(id: string) {
      if (activePollingJobId === id && activePollingTimer) return;

      this.stopActivePolling();

      const uiStore = useUiStore();
      activePollingJobId = id;
      const token = ++activePollingToken;

      const poll = async () => {
        try {
          const updatedJob = await jobsApi.getById(id, false);

          if (token !== activePollingToken) return;
          if (this.activeJob?.id !== id) return;

          this.activeJob = updatedJob;
          this.updateJobInList(updatedJob);

          if (isFinalJobStatus(updatedJob.status)) {
            this.stopActivePolling();
            this.syncListPolling();
          }
        } catch (error) {
          if (token !== activePollingToken) return;

          uiStore.setError(
            error instanceof Error ? error.message : "Failed to poll job",
          );
        }
      };

      poll();

      activePollingTimer = setInterval(poll, 1000);
    },

    stopActivePolling() {
      activePollingToken++;
      activePollingJobId = null;

      if (activePollingTimer) {
        clearInterval(activePollingTimer);
        activePollingTimer = null;
      }
    },

    updateJobInList(job: Job) {
      const index = this.jobs.findIndex((item) => item.id === job.id);

      if (index === -1) return;

      const stats = job.urls.reduce(
        (acc, url) => {
          if (url.status === "success") acc.success++;
          if (url.status === "error") acc.error++;
          return acc;
        },
        { success: 0, error: 0 },
      );

      this.jobs = this.jobs.map((item) =>
        item.id === job.id
          ? {
              id: job.id,
              createdAt: job.createdAt,
              status: job.status,
              urlCount: job.urls.length,
              stats,
            }
          : item,
      );
    },

    hasUnfinishedInactiveJobs() {
      const activeJobId = this.activeJob?.id;

      return this.jobs.some((job) => {
        if (job.id === activeJobId) return false;

        return !isFinalJobStatus(job.status);
      });
    },

    syncListPolling() {
      if (this.hasUnfinishedInactiveJobs()) {
        this.startListPolling();
        return;
      }

      this.stopListPolling();
    },

    startListPolling() {
      if (listPollingTimer) return;

      const uiStore = useUiStore();
      const token = ++listPollingToken;

      const poll = async () => {
        try {
          const jobs = await jobsApi.getAll(false);

          if (token !== listPollingToken) return;

          this.jobs = jobs;

          if (!this.hasUnfinishedInactiveJobs()) {
            this.stopListPolling();
          }
        } catch (error) {
          if (token !== listPollingToken) return;

          uiStore.setError(
            error instanceof Error ? error.message : "Failed to poll jobs",
          );
        }
      };

      poll();
      listPollingTimer = setInterval(poll, 5000);
    },

    stopListPolling() {
      listPollingToken++;

      if (listPollingTimer) {
        clearInterval(listPollingTimer);
        listPollingTimer = null;
      }
    },
  },

  getters: {
    hasJobs: (state) => state.jobs.length > 0,

    getActiveJob: (state) => state.activeJob,

    getActiveJobId: (state) => state.activeJob?.id ?? null,

    getJobs: (state) => state.jobs,
  },
});
