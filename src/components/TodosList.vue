<script setup lang="ts">
import type { Todo } from '../types/jsonplaceholder';
import TodoItem from './TodoItem.vue';

defineProps<{
  todos: Todo[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (id: number) => void;
}>();
</script>

<template>
  <ul class="todos__list">
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      :is-favorite="isFavorite"
      :toggle-favorite="toggleFavorite"
    />
  </ul>
</template>

<style scoped>
.todos__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
</style>

