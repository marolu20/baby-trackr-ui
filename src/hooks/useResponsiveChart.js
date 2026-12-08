import { useEffect, useRef, useState } from "react";

export default function useResponsiveChart() {
    const chartRef = useRef(null);
    const [chartWidth, setChartWidth] = useState(0);

    useEffect(() => {
        const element = chartRef.current;

        if (!element) return;

        const observer = new ResizeObserver(entries => {
            const width = entries[0].contentRect.width;

            setChartWidth(width);
        });

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return {
        chartRef,
        chartWidth
    };
}