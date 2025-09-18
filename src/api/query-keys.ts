export const playersKeys = {
  all: ['players'] as const,
  list: () => [...playersKeys.all, 'list'] as const,
  detail: (userId: string) => [...playersKeys.all, 'detail', userId] as const,
}
