<script setup lang="ts">
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { useJobsStore } from "@/stores/jobs";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { UrlCard } from "@/components/UrlCard";

const jobsStore = useJobsStore();

const { getActiveJob: activeJob } = storeToRefs(jobsStore);

const processedCount = computed(() => {
  if (!activeJob.value) return 0;

  if (activeJob.value.status === "cancelled") {
    return activeJob.value.urls.length;
  }

  return (
    activeJob.value.urls.filter(
      (url) => !["pending", "in_progress"].includes(url.status),
    ).length ?? 0
  );
});

const totalCount = computed(() => activeJob.value?.urls.length ?? 0);

const progress = computed(() => {
  if (!totalCount.value) return 0;

  return Math.round((processedCount.value / totalCount.value) * 100);
});

const canCancel = computed(() => {
  return activeJob.value
    ? ["pending", "in_progress"].includes(activeJob.value.status)
    : false;
});

const cancelJob = () => {
  if (!activeJob.value) return;

  void jobsStore.cancelJob(activeJob.value.id);
};
</script>

<template>
  <div class="flex flex-col min-h-0 gap-4 items-center border rounded-md p-2">
    <h2 class="shrink-0">Информация по активной задаче</h2>

    <p v-if="!activeJob" class="py-4 text-muted-foreground">
      Активная задача не выбрана
    </p>

    <template v-else>
      <div class="shrink-0 w-full flex justify-between gap-2 items-center px-2">
        <div class="w-full flex items-center gap-2">
          <div>
            <b>Статус </b>
            <span class="text-muted-foreground">
              {{ activeJob.status }}
            </span>
          </div>

          <div class="w-[50%] flex items-center gap-2">
            <Progress :model-value="progress" class="w-full" />
            <span class="text-xs text-muted-foreground whitespace-nowrap">
              {{ processedCount }} из {{ totalCount }}
            </span>
          </div>
        </div>

        <Button
          variant="destructive"
          size="sm"
          :disabled="!canCancel"
          @click="cancelJob"
        >
          <span class="text-xs">Отменить</span>
        </Button>
      </div>

      <div class="flex-1 min-h-0 w-full overflow-y-auto border">
        <UrlCard
          v-for="url in activeJob.urls"
          :key="url.url"
          :url-result="url"
        />
      </div>
    </template>
  </div>
</template>
