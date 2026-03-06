<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
import { useMutation, useQueryClient } from '@tanstack/vue-query';
import { useAuthStore } from '../stores/authStore';
import { useFavoritesStore } from '../stores/favoritesStore';
import { useTodosQuery } from '../composables/useTodosQuery';
import type { Todo } from '../types/jsonplaceholder';
import UserHeader from '../components/UserHeader.vue';
import TodosFilters from '../components/TodosFilters.vue';
import CreateTodoForm from '../components/CreateTodoForm.vue';
import TodosList from '../components/TodosList.vue';

const router = useRouter();
const authStore = useAuthStore();
const { user } = storeToRefs(authStore);
const queryClient = useQueryClient();

const statusFilter = ref<'all' | 'completed' | 'uncompleted' | 'favorites'>('all');
const userFilter = ref<'all' | number>('all');
const searchText = ref('');

const newTodoUserId = ref('');
const newTodoTitle = ref('');
const createError = ref<string | null>(null);

const { data: todos, isLoading, isError, error, refetch } = useTodosQuery();

const favoritesStore = useFavoritesStore();
watch(user, (u) => favoritesStore.setUserId(u ? u.id : null), { immediate: true });

const distinctUserIds = computed<number[]>(() => {
  if (!todos.value) return [];
  const ids = new Set<number>();
  for (const todo of todos.value) {
    ids.add(todo.userId);
  }
  return Array.from(ids).sort((a, b) => a - b);
});

const filteredTodos = computed(() => {
  if (!todos.value) return [];

  let result = [...todos.value];

  if (userFilter.value !== 'all') {
    result = result.filter((todo) => todo.userId === userFilter.value);
  }

  if (statusFilter.value === 'completed') {
    result = result.filter((todo) => todo.completed);
  } else if (statusFilter.value === 'uncompleted') {
    result = result.filter((todo) => !todo.completed);
  } else if (statusFilter.value === 'favorites') {
    result = result.filter((todo) => favoritesStore.isFavorite(todo.id));
  }

  const query = searchText.value.trim().toLowerCase();
  if (query) {
    result = result.filter((todo) => todo.title.toLowerCase().includes(query));
  }

  return result;
});

const hasTodos = computed(() => filteredTodos.value.length > 0);

const isCreating = ref(false);

const createTodoMutation = useMutation<Todo, Error, { userId: number; title: string }>({
  mutationFn: async (payload) => {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: payload.userId,
        title: payload.title,
        completed: false,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      throw new Error(
        `todo_create_error status=${response.status} statusText=${response.statusText} body=${errorText}`,
      );
    }

    const created = (await response.json()) as Todo;
    return created;
  },
  onMutate: () => {
    isCreating.value = true;
  },
  onSuccess: (created) => {
    queryClient.setQueryData<Todo[] | undefined>(['todos'], (existing) => {
      if (!existing) return [created];
      return [created, ...existing];
    });
    newTodoUserId.value = '';
    newTodoTitle.value = '';
    createError.value = null;
  },
  onError: (err) => {
    createError.value = err.message || 'Could not create todo. Please try again.';
  },
  onSettled: () => {
    isCreating.value = false;
  },
});

function handleCreateTodo() {
  createError.value = null;

  const trimmedTitle = newTodoTitle.value.trim();
  const parsedUserId = Number.parseInt(newTodoUserId.value, 10);

  if (!Number.isFinite(parsedUserId) || parsedUserId <= 0) {
    createError.value = 'User ID must be a positive number.';
    return;
  }

  if (!trimmedTitle) {
    createError.value = 'Title is required.';
    return;
  }

  createTodoMutation.mutate({
    userId: parsedUserId,
    title: trimmedTitle,
  });
}
</script>

<template>
  <main class="page-container">
    <section class="card" v-if="user">
      <UserHeader :user="user" />

      <section class="todos">
        <div class="todos__header">
          <h2 class="todos__title">Todo list</h2>
          <TodosFilters
            v-model:modelValueStatus="statusFilter"
            v-model:modelValueUser="userFilter"
            v-model:modelValueSearch="searchText"
            :user-ids="distinctUserIds"
          />
        </div>

        <CreateTodoForm
          v-model:user-id="newTodoUserId"
          v-model:title="newTodoTitle"
          :is-submitting="isCreating"
          :error="createError"
          @submit="handleCreateTodo"
        />

        <div v-if="isLoading" class="todos__state">
          <p>Loading todos…</p>
        </div>

        <div v-else-if="isError" class="todos__state todos__state--error">
          <p>Could not load todos. Please try again.</p>
          <button type="button" class="todos__retry" @click="refetch">
            Retry
          </button>
          <p v-if="error?.message" class="todos__error-detail">
            {{ error.message }}
          </p>
        </div>

        <TodosList
          v-else-if="hasTodos"
          :todos="filteredTodos"
          :is-favorite="favoritesStore.isFavorite"
          :toggle-favorite="favoritesStore.toggleFavorite"
        />

        <div v-else class="todos__state">
          <p>No todos found.</p>
        </div>
      </section>
    </section>
    <section class="card" v-else>
      <p>You are not logged in.</p>
    </section>
  </main>
</template>

<style scoped>
.page-container {
  flex: 1;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 2rem 1.5rem;
}

.card {
  width: 100%;
  max-width: 960px;
  background: #ffffff;
  border-radius: 0.75rem;
  padding: 1.75rem;
  border: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.user-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1.25rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid rgba(148, 163, 184, 0.35);
}

.user-header__primary {
  min-width: 0;
}

.user-header__name {
  font-size: 1.6rem;
  font-weight: 600;
  margin-bottom: 0.35rem;
}

.user-header__meta {
  font-size: 0.9rem;
  color: #6b7280;
}

.user-header__secondary {
  font-size: 0.9rem;
  color: #374151;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.user-header__line {
  display: flex;
  gap: 0.4rem;
}

.user-header__label {
  color: #6b7280;
}

.todos {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.todos__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.todos__title {
  font-size: 1.2rem;
  font-weight: 600;
}

.todos__filters {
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

.todos__state {
  font-size: 0.95rem;
  color: #374151;
}

.todos__state--error {
  color: #b91c1c;
}

.todos__retry {
  margin-top: 0.5rem;
  padding: 0.4rem 0.8rem;
  border-radius: 999px;
  border: 1px solid #fecaca;
  background-color: #fef2f2;
  color: #b91c1c;
  font-size: 0.85rem;
  cursor: pointer;
}

.todos__error-detail {
  margin-top: 0.35rem;
  font-size: 0.8rem;
  color: #b91c1c;
}

.todos__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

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

.create {
  padding: 1.1rem 1rem;
  border-radius: 0.75rem;
  background-color: #f9fafb;
  border: 1px dashed #d1d5db;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.create__title {
  font-size: 1rem;
  font-weight: 600;
}

.create__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
  align-items: end;
}

.create__field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.create__field--wide {
  grid-column: span 2;
}

.create__label {
  font-size: 0.8rem;
  color: #6b7280;
}

.create__input {
  border-radius: 0.6rem;
  border: 1px solid #d1d5db;
  padding: 0.45rem 0.7rem;
  background-color: #ffffff;
  color: #111827;
  font-size: 0.9rem;
}

.create__input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.4);
}

.create__actions {
  display: flex;
  justify-content: flex-end;
}

.create__submit {
  border-radius: 999px;
  border: none;
  padding: 0.5rem 1rem;
  background: #16a34a;
  color: #ffffff;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 120ms ease, opacity 120ms ease;
}

.create__submit:disabled {
  opacity: 0.7;
  cursor: default;
}

.create__submit:not(:disabled):hover {
  background: #15803d;
}

.create__error {
  margin-top: 0.25rem;
  font-size: 0.8rem;
  color: #b91c1c;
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
