/**
 * Interface for a cache entry, containing the data and its expiry time.
 */
interface CacheEntry<T> {
  data: T;
  expiry: number;
}

/**
 * Type definition for the fetch function that retrieves fresh data.
 */
type FetchFunction<T> = () => Promise<T>;

/**
 * In-memory cache using a Map to store key-value pairs with TTL.
 */
const cache = new Map<string, CacheEntry<unknown>>();

/**
 * Retrieves data from cache or fetches it if not available or expired.
 * @param key - The unique key for the cache entry.
 * @param fetchFn - The function to fetch fresh data if cache is invalid.
 * @param ttl - Time-to-live in milliseconds (default: 5 minutes).
 * @returns The cached or freshly fetched data.
 * @throws Error if fetchFn fails.
 */
export const getCachedData = async <T>(
  key: string,
  fetchFn: FetchFunction<T>,
  ttl: number = 5 * 60 * 1000
): Promise<T> => {
  // Validate inputs
  if (typeof key !== "string" || key.length === 0) {
    throw new TypeError("Cache key must be a non-empty string");
  }
  if (typeof ttl !== "number" || ttl <= 0) {
    throw new TypeError("TTL must be a positive number");
  }

  const now = Date.now();
  const cached = cache.get(key);

  // Return cached data if it exists and hasn't expired
  if (cached && now < cached.expiry) {
    return cached.data as T;
  }

  // Fetch new data
  const data = await fetchFn();

  // Store in cache
  cache.set(key, {
    data,
    expiry: now + ttl,
  });

  // Clean up expired entries
  for (const [k, v] of cache) {
    if (now > v.expiry) {
      cache.delete(k);
    }
  }

  return data;
};

/**
 * Clears all entries in the cache.
 */
export const clearCache = (): void => {
  cache.clear();
};

// Export types for external use
export type { CacheEntry, FetchFunction };
