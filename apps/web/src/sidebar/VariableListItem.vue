<script setup lang="ts">
import type { Variable, VariableId } from "@loopcraft/core/schema";
import { UNNAMED } from "../editor/boxes.ts";
import ListRow from "./ListRow.vue";

const { variable, index, active, causes, effects } = defineProps<{
  variable: Variable;
  index: number;
  active: boolean;
  causes: number;
  effects: number;
}>();

const emit = defineEmits<{ "click:row": [id: VariableId] }>();

function choose() {
  emit("click:row", variable.id);
}
</script>

<template>
  <ListRow :active :index @click:row="choose">
    <template #title>{{ variable.label || UNNAMED }}</template>
    <template #route>原因 {{ causes }} ・ 結果 {{ effects }}</template>
  </ListRow>
</template>
