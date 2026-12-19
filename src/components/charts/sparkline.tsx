"use client";

import { useEffect, useRef } from "react";
import { createChart, ColorType, IChartApi, ISeriesApi, LineData } from "lightweight-charts";
import { MarketDataCandle } from "@/types";

interface SparklineProps {
  data: MarketDataCandle[];
  className?: string;
  showLastCloseLine?: boolean;
}

export default function Sparkline({ data, className, showLastCloseLine = false }: SparklineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Line"> | null>(null);

  useEffect(() => {
    if (!containerRef.current || data.length === 0) return;

    const chart = createChart(containerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: "transparent",
        fontSize: 10,
        fontFamily: '"JetBrains Mono", monospace',
      },
      grid: { vertLines: { visible: false }, horzLines: { visible: false } },
      width: containerRef.current.clientWidth || 100,
      height: 28,
      rightPriceScale: { visible: false, scaleMargins: { top: 0.2, bottom: 0.2 } },
      leftPriceScale: { visible: false },
      timeScale: { visible: false },
      handleScroll: false,
      crosshair: { mode: 0 as const },
    });
    chartRef.current = chart;

    const lineSeries = chart.addLineSeries({
      color: "rgb(16 185 129)",
      lineWidth: 1,
      pointMarkersVisible: false,
      lastValueVisible: false,
    });
    seriesRef.current = lineSeries;

    const lineData: LineData[] = data.map((d, i) => ({ time: String(i), value: d.close }));
    lineSeries.setData(lineData);

    return () => {
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
    };
  }, [data, showLastCloseLine]);

  useEffect(() => {
    const series = seriesRef.current;
    if (series && data.length > 0) {
      const lineData: LineData[] = data.map((d, i) => ({ time: String(i), value: d.close }));
      series.update(lineData[lineData.length - 1]);
    }
  }, [data]);

  return <div ref={containerRef} className={className} style={{ width: "100%", height: 28 }} />;
}
