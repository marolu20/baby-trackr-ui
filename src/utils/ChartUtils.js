export function getXAxisTickValues(buckets, maxTicks = 12) {
    const tickInterval = Math.max(
        1,
        Math.ceil(buckets.length / maxTicks)
    );

    return buckets
        .filter((_, index) => index % tickInterval === 0)
        .map(bucket => bucket.date);
}

export function getYAxisTickValues(buckets, metric, maxIntervals = 5) {
    const maxMetricValue = Math.max(
        1,
        ...buckets.map(bucket => bucket[metric])
    );

    const tickInterval = Math.max(
        1,
        Math.ceil(maxMetricValue / maxIntervals)
    );

    return Array.from(
        { length: Math.floor(maxMetricValue / tickInterval) + 1 },
        (_, index) => index * tickInterval
    );
}