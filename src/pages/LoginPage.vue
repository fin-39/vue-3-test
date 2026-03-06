<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUsersQuery } from '../composables/useUsersQuery';
import { useAuthStore } from '../stores/authStore';
import LoginForm from '../components/LoginForm.vue';

const router = useRouter();
const authStore = useAuthStore();

const loginError = ref<string | null>(null);
const isSubmitting = ref(false);

const { data: users, isLoading, isError, error } = useUsersQuery();

const isUsersLoading = computed(() => isLoading.value);
const usersLoadErrorMessage = computed(() => {
  if (!isError.value || !error.value) return null;
  return 'Could not load users. Please try again.';
});

async function handleSubmitFromChild(payload: { username: string; phone: string }) {
  loginError.value = null;

  if (!users.value || users.value.length === 0) {
    loginError.value = 'Login error. Users are not available yet. Please try again.';
    return;
  }

  isSubmitting.value = true;

  const enteredUsername = payload.username;
  const enteredPhone = payload.phone;

  const matchingUser = users.value.find(
    (user) => user.username === enteredUsername && user.phone.trim() === enteredPhone,
  );

  if (!matchingUser) {
    loginError.value = 'Login error. Check your username or phone number.';
    isSubmitting.value = false;
    return;
  }

  authStore.setUser(matchingUser);
  isSubmitting.value = false;
  router.push({ name: 'todos' });
}
</script>

<template>
  <main class="page-container">
    <section class="card">
      <h1 class="card__title">Login</h1>
      <LoginForm
        :loading="isUsersLoading || isSubmitting"
        :form-error="loginError"
        :network-error="usersLoadErrorMessage"
        @submit="handleSubmitFromChild"
      />
    </section>
  </main>
</template>

<style scoped>
.page-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.card {
  width: 100%;
  max-width: 420px;
  background: #ffffff;
  border-radius: 0.75rem;
  padding: 1.75rem;
  border: 1px solid #e5e7eb;
}

.card__title {
  font-size: 1.75rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.card__subtitle {
  font-size: 0.95rem;
  color: #4b5563;
  margin-bottom: 1.5rem;
}
</style>
