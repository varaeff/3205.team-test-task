<script setup lang="ts">
import { ref } from "vue";

import { useJobsStore } from "@/stores/jobs";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const emit = defineEmits<{
  hideNewJob: [];
}>();

const jobsStore = useJobsStore();
const jobInput = ref("");

const addJob = () => {
  if (jobInput.value.trim()) {
    jobsStore.addJob(jobInput.value.trim());
    jobInput.value = "";
    emit("hideNewJob");
  }
};

const closeNewJob = () => {
  jobInput.value = "";
  emit("hideNewJob");
};
</script>

<template>
  <div
    class="absolute inset-0 z-50 flex items-center justify-center bg-black/50"
  >
    <div
      class="w-200 h-[50%] flex flex-col gap-4 rounded-md border bg-background p-4"
    >
      <Textarea
        v-model="jobInput"
        class="w-full h-full resize-none"
        placeholder="Введите список URL"
      />
      <div class="flex justify-end gap-2">
        <Button @click="addJob" :disabled="!jobInput.trim()">
          Запустить проверку
        </Button>
        <Button variant="outline" @click="closeNewJob"> Закрыть </Button>
      </div>
    </div>
  </div>
</template>
