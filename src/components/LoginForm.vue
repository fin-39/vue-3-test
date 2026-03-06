<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
  loading: boolean;
  formError: string | null;
  networkError: string | null;
}>();

const emit = defineEmits<{
  (e: 'submit', payload: { username: string; phone: string }): void;
}>();

const username = ref('');
const phone = ref('');

const usernameError = ref<string | null>(null);
const phoneError = ref<string | null>(null);
const hasSubmitted = ref(false);

const usernamePattern = /^[A-Za-z]+$/;
const phonePattern = /^[0-9()\-\s+xX]+$/;

function handlePhoneInput(event: Event) {
  const target = event.target as HTMLInputElement;
  const cleaned = target.value.replace(/[^0-9()\- xX]/g, '');
  if (cleaned !== target.value) {
    target.value = cleaned;
  }
  phone.value = cleaned;
}

function handleSubmit() {
  hasSubmitted.value = true;

  emit('submit', {
    username: username.value.trim(),
    phone: phone.value.trim(),
  });
}
</script>

<template>
  <form class="form" @submit.prevent="handleSubmit">
    <div class="form__field">
      <label class="form__label" for="username">Username</label>
      <input
        id="username"
        v-model="username"
        type="text"
        class="form__input"
        name="username"
        autocomplete="username"
        :aria-invalid="!!usernameError"
        aria-describedby="username-error"
        placeholder="Enter username"
      />
      <p v-if="usernameError" id="username-error" class="form__error">
        {{ usernameError }}
      </p>
    </div>

    <div class="form__field">
      <label class="form__label" for="phone">Phone number</label>
      <input
        id="phone"
        v-model="phone"
        type="text"
        class="form__input"
        name="phone"
        autocomplete="tel"
        :aria-invalid="!!phoneError"
        aria-describedby="phone-error"
        @input="handlePhoneInput"
        placeholder="Enter phone"
      />
      <p v-if="phoneError" id="phone-error" class="form__error">
        {{ phoneError }}
      </p>
    </div>

    <div v-if="networkError" class="form__alert form__alert--error">
      {{ networkError }}
    </div>

    <div v-if="formError" class="form__alert form__alert--error">
      {{ formError }}
    </div>

    <button type="submit" class="form__submit" :disabled="loading">
      <span v-if="loading">Please wait…</span>
      <span v-else>Login</span>
    </button>

    <p
      v-if="hasSubmitted && !formError && !usernameError && !phoneError"
      class="form__hint"
    >
      If your credentials match a user from the API, you will be redirected to the
      todos page.
    </p>
  </form>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form__field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.form__label {
  font-size: 0.9rem;
  color: #374151;
}

.form__input {
  border-radius: 0.5rem;
  border: 1px solid #d1d5db;
  padding: 0.6rem 0.75rem;
  background-color: #ffffff;
  color: #111827;
  font-size: 0.95rem;
}

.form__input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.4);
}

.form__error {
  font-size: 0.8rem;
  color: #b91c1c;
}

.form__alert {
  font-size: 0.85rem;
  padding: 0.6rem 0.75rem;
  border-radius: 0.5rem;
}

.form__alert--error {
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
}

.form__submit {
  margin-top: 0.5rem;
  width: 100%;
  border-radius: 999px;
  border: none;
  padding: 0.7rem 1rem;
  background: #2563eb;
  color: #ffffff;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: background-color 120ms ease, opacity 120ms ease;
}

.form__submit:disabled {
  opacity: 0.65;
  cursor: default;
}

.form__submit:not(:disabled):hover {
  background: #1d4ed8;
}

.form__hint {
  margin-top: 1rem;
  font-size: 0.8rem;
  color: #6b7280;
}
</style>

