import { useQuery } from '@tanstack/vue-query';
import type { Todo } from '../types/jsonplaceholder';

const TODOS_URL = 'https://jsonplaceholder.typicode.com/todos';

async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch(TODOS_URL);

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(
      `todos_fetch_error status=${response.status} statusText=${response.statusText} body=${errorText}`,
    );
  }

  return (await response.json()) as Todo[];
}

export function useTodosQuery() {
  return useQuery<Todo[], Error>({
    queryKey: ['todos'],
    queryFn: fetchTodos,
  });
}

