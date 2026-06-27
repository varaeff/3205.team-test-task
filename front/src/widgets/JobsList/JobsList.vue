<script setup lang="ts">
import { storeToRefs } from "pinia";
import { onMounted } from "vue";
import { useJobsStore } from "@/stores/jobs";
import { JobCard } from "@/widgets/JobCard";

const jobsStore = useJobsStore();
const { getJobs, hasJobs } = storeToRefs(jobsStore);

onMounted(() => {
  void jobsStore.loadJobs();
});
</script>

<template>
  <div class="min-h-0 flex flex-col gap-2 rounded-md border p-2">
    <h2 class="shrink-0 text-center">Список заданий</h2>

    <div class="flex-1 min-h-0 gap-2 overflow-y-auto">
      <JobCard v-for="job in getJobs" :key="job.id" :job="job" />

      <p v-if="!hasJobs" class="py-4 text-center text-muted-foreground">
        Заданий пока нет
      </p>
    </div>
  </div>
</template>
