<script setup lang="ts">
import type { UrlResult } from "@/types";

defineProps<{
  urlResult: UrlResult;
}>();
</script>

<template>
  <div class="flex flex-col border px-2">
    <div>
      <b>URL </b><span class="text-muted-foreground">{{ urlResult.url }}</span>
    </div>
    <div class="flex gap-2">
      <div>
        <b>Статус </b
        ><span class="text-muted-foreground">{{ urlResult.status }}</span>
      </div>
      <div v-if="urlResult.httpStatus">
        <b>HTTP-код </b
        ><span class="text-muted-foreground">{{ urlResult.httpStatus }}</span>
      </div>
    </div>
    <div v-if="urlResult.error" class="flex gap-2">
      <b>Ошибка </b>
      <span class="text-muted-foreground">{{ urlResult.error }}</span>
    </div>
  </div>
</template>
