const buckets = new Map();
const maxAddresses = 2000;
const windowMs = 10 * 60_000;
let nextCleanup = 0;

// Each function instance keeps a bounded set of counters.
export function contactRetryAfter(address, now = Date.now()) {
	if (now >= nextCleanup || buckets.size >= maxAddresses) {
		for (const [key, bucket] of buckets) {
			if (bucket.expires <= now) buckets.delete(key);
		}
		nextCleanup = now + 60_000;
	}

	let bucket = buckets.get(address);
	if (!bucket || bucket.expires <= now) {
		if (!bucket && buckets.size >= maxAddresses) return 60;
		bucket = { count: 0, expires: now + windowMs };
		buckets.set(address, bucket);
	}

	if (bucket.count >= 5) return Math.ceil((bucket.expires - now) / 1000);
	bucket.count += 1;
	return 0;
}
