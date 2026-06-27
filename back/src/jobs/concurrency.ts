export async function runWithConcurrency<T>(
  items: T[],
  limit: number,
  handler: (item: T) => Promise<void>,
): Promise<void> {
  const workersCount = Math.min(limit, items.length);
  let index = 0;

  const workers = Array.from({ length: workersCount }, async () => {
    while (index < items.length) {
      const currentIndex = index;
      index += 1;

      const item = items[currentIndex];

      if (item === undefined) {
        continue;
      }

      await handler(item);
    }
  });

  await Promise.all(workers);
}
