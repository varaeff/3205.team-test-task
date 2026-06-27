<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { CircleAlert, CircleX } from "@lucide/vue";

defineProps<{
  title?: string;
  message: string;
}>();

const emit = defineEmits<{
  close: [];
}>();
</script>

<template>
  <div class="fixed inset-0 z-50">
    <div class="absolute inset-0 bg-black/50" />

    <div class="absolute inset-0 flex items-center justify-center p-4">
      <div class="w-full max-w-md rounded-lg bg-background">
        <div class="flex items-center justify-between p-4">
          <h2 class="text-lg font-semibold">
            {{ title ?? "Ошибка" }}
          </h2>

          <CircleX
            class="cursor-pointer text-muted-foreground hover:text-foreground"
            @click="emit('close')"
          />
        </div>

        <div class="flex gap-3 p-4">
          <CircleAlert :size="32" class="shrink-0 text-destructive" />

          <p class="text-sm wrap-break-words text-muted-foreground">
            {{ message }}
          </p>
        </div>

        <div class="p-4">
          <Button class="w-full" @click="emit('close')"> Закрыть </Button>
        </div>
      </div>
    </div>
  </div>
</template>
