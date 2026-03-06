<script setup lang="ts">
import type { User } from '../types/jsonplaceholder';

defineProps<{
  user: User;
}>();
</script>

<template>
  <section class="user">
    <div class="user__row">
      <span class="user__label">Name</span>
      <span class="user__value">{{ user.name }}</span>
    </div>
    <div class="user__row">
      <span class="user__label">Username</span>
      <span class="user__value">{{ user.username }}</span>
    </div>
    <div class="user__row">
      <span class="user__label">Email</span>
      <span class="user__value">{{ user.email }}</span>
    </div>
    <div class="user__row">
      <span class="user__label">Phone</span>
      <span class="user__value">{{ user.phone }}</span>
    </div>
    <div class="user__row">
      <span class="user__label">City</span>
      <span class="user__value">{{ user.address.city }}</span>
    </div>
    <div class="user__row">
      <span class="user__label">Company</span>
      <span class="user__value">{{ user.company.name }}</span>
    </div>
  </section>
</template>

<style scoped>
.user {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(148, 163, 184, 0.35);
}

.user__row {
  display: flex;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.user__label {
  width: 80px;
  color: #6b7280;
}

.user__value {
  color: #111827;
}
</style>


