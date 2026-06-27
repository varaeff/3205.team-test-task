<script setup lang="ts">
import { computed } from "vue";
import { CircleCheck, CircleX } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/date";
import { useJobsStore } from "@/stores/jobs";
import type { JobListItem } from "@/types";

const props = defineProps<{
  job: JobListItem;
}>();

const jobsStore = useJobsStore();

const makeJobActive = () => {
  jobsStore.makeJobActive(props.job);
};

const isActiveJob = computed(() => {
  return jobsStore.getActiveJobId === props.job.id;
});
</script>

<template>
  <div class="flex items-center justify-between gap-1 px-2 border">
    <div class="flex flex-col gap-1 min-[700px]:flex-row">
      <div>
        <b>id </b><span class="text-muted-foreground">{{ job.id }}</span>
      </div>
      <div>
        <b>создано </b
        ><span class="text-muted-foreground">{{
          formatDateTime(job.createdAt)
        }}</span>
      </div>
      <div>
        <b>статус </b><span class="text-muted-foreground"> </span
        ><span class="text-muted-foreground">{{ job.status }}</span>
      </div>
      <div class="flex gap-1">
        <div>
          <b>всего </b
          ><span class="text-muted-foreground">{{ job.urlCount }}</span>
        </div>
        <div class="flex items-center">
          <CircleCheck class="w-5 h-5 text-green-500" />{{
            job.stats.success || 0
          }}
        </div>
        <div class="flex items-center">
          <CircleX class="w-5 h-5 text-red-500" />{{ job.stats.error || 0 }}
        </div>
      </div>
    </div>

    <Button
      v-show="!isActiveJob"
      variant="link"
      class="h-6"
      @click="makeJobActive"
    >
      Сделать активным
    </Button>
  </div>
</template>
