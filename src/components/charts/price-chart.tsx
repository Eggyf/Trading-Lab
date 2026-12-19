"use client";

import { useEffect, useRef, useCallback } from "react";
import { createChart, ColorType, IChartApi, ISeriesApi, PriceScaleOptions, TimeScaleOptions, CandlestickData } from "lightweight-charts";
import { MarketDataCandle } from "@/types";

interface PriceChartProps {
  symbol: string;
  candles: MarketDataCandle[];
  timeframe?: string;
  className?: string;
  height?: number;
}

export default function PriceChart({ symbol, candles, timeframe = "1d", className, height = 320 }: PriceChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);

  const applyTheme = useCallback((chart: IChartApi) => {
    const options = {
      layout: {
        background: { type: ColorType.Solid, color: "rgb(11 13 17)" },
        textColor: "rgb(140 150 165)",
        fontSize: 11,
        fontFamily: '"JetBrains Mono", "Fira Code", monospace',
      },
      grid: {
        vertLines: { color: "rgb(31 41 55 / 0.4)" },
        horzLines: { color: "rgb(31 41 55 / 0.4)" },
      },
      width: containerRef.current?.clientWidth || 600,
      height,
      rightPriceScale: {
        scaleMargins: { top: 0.1, bottom: 0.15 },
        borderColor: "rgb(31 41 55 / 0.4)",
      } as PriceScaleOptions,
      timeScale: {
        borderColor: "rgb(31 41 55 / 0.4)",
        timeVisible: true,
        secondsVisible: false,
      } as TimeScaleOptions,
      handleScroll: true,
      handlePinch: true,
    };
    chart.applyOptions(options);
  }, [height]);

  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current);
    chartRef.current = chart;

    applyTheme(chart);

    const candleSeries = chart.addCandlestickSeries({
      upColor: "rgb(16 185 129)",
      downColor: "rgb(239 68 68)",
      borderVisible: false,
      wickUpColor: "rgb(16 185 129)",
      wickDownColor: "rgb(239 68 68)",
    });
    seriesRef.current = candleSeries;

    if (candles.length > 0) {
      const data: CandlestickData<string>[] = candles.map((c) => ({
        time: String(Math.floor(c.timestamp / 1000)),
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
      }));
      candleSeries.setData(data);
    }

    const resizeObserver = new ResizeObserver(() => {
      chart.applyOptions({
        width: containerRef.current?.clientWidth || 600,
        height,
      });
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
    };
  }, [symbol, timeframe, height, applyTheme]);

  useEffect(() => {
    const series = seriesRef.current;
    if (series && candles.length > 0) {
      const data: CandlestickData<string>[] = candles.map((c) => ({
        time: String(Math.floor(c.timestamp / 1000)),
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
      }));
      series.setData(data);
    }
  }, [candles]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ height, width: "100%" }}
    />
  );
}
