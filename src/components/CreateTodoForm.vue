<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  userId: string;
  title: string;
  isSubmitting: boolean;
  error: string | null;
}>();

const emit = defineEmits<{
  (e: 'update:userId', value: string): void;
  (e: 'update:title', value: string): void;
  (e: 'submit'): void;
}>();

const localUserId = computed({
  get: () => props.userId,
  set: (value: string) => emit('update:userId', value),
});

const localTitle = computed({
  get: () => props.title,
  set: (value: string) => emit('update:title', value),
});
</script>

<template>
  <section class="create">
    <div class="create__row">
      <input
        v-model="localUserId"
        type="number"
        min="1"
        step="1"
        class="create__input create__input--id"
        placeholder="User ID"
      />
      <input
        v-model="localTitle"
        type="text"
        class="create__input create__input--title"
        placeholder="Title"
      />
      <button
        type="button"
        class="create__submit"
        :disabled="isSubmitting"
        @click="emit('submit')"
      >
        <span v-if="isSubmitting">Adding…</span>
        <span v-else>Add</span>
      </button>
    </div>
    <p v-if="error" class="create__error">
      {{ error }}
    </p>
  </section>
</template>

<style scoped>
.create {
  padding: 0.7rem 0.9rem;
  border-radius: 0.6rem;
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.create__row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.create__input {
  border-radius: 0.6rem;
  border: 1px solid #d1d5db;
  padding: 0.45rem 0.7rem;
  background-color: #ffffff;
  color: #111827;
  font-size: 0.9rem;
}

.create__input--id {
  width: 100px;
}

.create__input--title {
  flex: 1;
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
</style>


