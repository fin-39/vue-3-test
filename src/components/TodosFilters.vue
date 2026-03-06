<script setup lang="ts">
import { computed } from 'vue';

type StatusFilter = 'all' | 'completed' | 'uncompleted' | 'favorites';

const props = defineProps<{
  modelValueStatus: StatusFilter;
  modelValueUser: 'all' | number;
  modelValueSearch: string;
  userIds: number[];
}>();

const emit = defineEmits<{
  (e: 'update:modelValueStatus', value: StatusFilter): void;
  (e: 'update:modelValueUser', value: 'all' | number): void;
  (e: 'update:modelValueSearch', value: string): void;
}>();

const status = computed({
  get: () => props.modelValueStatus,
  set: (value: StatusFilter) => emit('update:modelValueStatus', value),
});

const user = computed({
  get: () => props.modelValueUser,
  set: (value: 'all' | number) => emit('update:modelValueUser', value),
});

const search = computed({
  get: () => props.modelValueSearch,
  set: (value: string) => emit('update:modelValueSearch', value),
});
</script>

<template>
  <div class="todos-filters">
    <label class="filter">
      <span class="filter__label">Status</span>
      <select v-model="status" class="filter__select">
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="uncompleted">Uncompleted</option>
        <option value="favorites">Favorites</option>
      </select>
    </label>

    <label class="filter">
      <span class="filter__label">User</span>
      <select v-model="user" class="filter__select">
        <option value="all">All users</option>
        <option v-for="id in userIds" :key="id" :value="id">
          User #{{ id }}
        </option>
      </select>
    </label>

    <label class="filter filter--search">
      <span class="filter__label">Search by title</span>
      <input
        v-model="search"
        type="search"
        class="filter__input"
        placeholder="Search todos…"
      />
    </label>
  </div>
</template>

<style scoped>
.todos-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: flex-end;
}

.filter {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.filter__label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}

.filter__select,
.filter__input {
  min-width: 150px;
  border-radius: 999px;
  border: 1px solid #d1d5db;
  padding: 0.4rem 0.75rem;
  background-color: #ffffff;
  color: #111827;
  font-size: 0.85rem;
}

.filter__input {
  min-width: 220px;
}

.filter__select:focus,
.filter__input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.4);
}
</style>

