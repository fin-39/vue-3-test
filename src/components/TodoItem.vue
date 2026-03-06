<script setup lang="ts">
import type { Todo } from '../types/jsonplaceholder';

const props = defineProps<{
  todo: Todo;
  isFavorite: (id: number) => boolean;
  toggleFavorite: (id: number) => void;
}>();
</script>

<template>
  <li class="todo">
    <div class="todo__main">
      <h3 class="todo__title">
        {{ todo.title }}
      </h3>
      <p class="todo__meta">
        User #{{ todo.userId }}
      </p>
    </div>
    <div class="todo__right">
      <span
        class="todo__badge"
        :class="todo.completed ? 'todo__badge--completed' : 'todo__badge--open'"
      >
        {{ todo.completed ? 'Completed' : 'Uncompleted' }}
      </span>

      <button
        type="button"
        class="todo__favorite"
        :class="{ 'todo__favorite--active': isFavorite(todo.id) }"
        @click="toggleFavorite(todo.id)"
      >
        <span class="todo__favorite-icon">★</span>
        <span class="todo__favorite-label">
          {{ isFavorite(todo.id) ? 'Unfavorite' : 'Favorite' }}
        </span>
      </button>
    </div>
  </li>
</template>

<style scoped>
.todo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.7rem 0.9rem;
  border-radius: 0.6rem;
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
}

.todo__main {
  min-width: 0;
}

.todo__title {
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 0.2rem;
}

.todo__meta {
  font-size: 0.8rem;
  color: #6b7280;
}

.todo__right {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.todo__badge {
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 500;
  border: 1px solid transparent;
}

.todo__badge--completed {
  background-color: #dcfce7;
  color: #166534;
  border-color: #22c55e;
}

.todo__badge--open {
  background-color: #ffedd5;
  color: #9a3412;
  border-color: #f97316;
}

.todo__favorite {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  border: 1px solid #d1d5db;
  background-color: transparent;
  color: #374151;
  font-size: 0.75rem;
  cursor: pointer;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.todo__favorite-icon {
  font-size: 0.8rem;
}

.todo__favorite--active {
  background-color: #fef9c3;
  border-color: #eab308;
  color: #854d0e;
}

.todo__favorite:not(:disabled):hover {
  background-color: #f3f4f6;
}
</style>
