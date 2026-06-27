<script setup lang="ts">
import { ref, computed } from "vue";
import { useUiStore } from "@/stores/UI";
import { NewJob } from "@/widgets/NewJob";
import { JobsList } from "@/widgets/JobsList";
import { ActiveJobInfo } from "@/widgets/ActiveJobInfo";
import { Loader } from "@/widgets/Loader";
import { Alert } from "@/widgets/Alert";
import { Button } from "@/components/ui/button";

const uiStore = useUiStore();
const isLoading = computed(() => uiStore.isLoading);
const errorMessage = computed(() => uiStore.errorMessage);
const newJobVisible = ref(false);

const showNewJob = () => {
  newJobVisible.value = true;
};

const hideNewJob = () => {
  newJobVisible.value = false;
};
</script>

<template>
  <div
    class="w-full h-dvh overflow-hidden max-w-300 mx-auto flex flex-col items-center gap-4 py-4"
  >
    <h1 class="text-2xl shrink-0">Тестовое задание Сергей Вараев</h1>
    <div
      class="w-full flex-1 min-h-0 px-2 grid grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-4 bg-background"
    >
      <JobsList class="w-full minmax(0, 1fr)" />
      <ActiveJobInfo class="w-full minmax(0, 1fr)" />
    </div>
    <Button class="shrink-0" @click="showNewJob">Добавить задачу</Button>

    <NewJob v-if="newJobVisible" @hide-new-job="hideNewJob" class="w-full" />
    <Loader v-if="isLoading" />
    <Alert
      v-if="errorMessage"
      :message="errorMessage"
      @close="uiStore.setError(null)"
    />
  </div>
</template>
