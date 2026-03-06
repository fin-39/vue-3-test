import { useQuery } from '@tanstack/vue-query';
import type { User } from '../types/jsonplaceholder';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

async function fetchUsers(): Promise<User[]> {
  const response = await fetch(USERS_URL);

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    // Basic structured error detail for easier debugging
    throw new Error(
      `users_fetch_error status=${response.status} statusText=${response.statusText} body=${errorText}`,
    );
  }

  return (await response.json()) as User[];
}

export function useUsersQuery() {
  return useQuery<User[], Error>({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });
}

