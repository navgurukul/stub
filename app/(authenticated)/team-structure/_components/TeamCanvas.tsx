"use client";

import React, { useEffect, useRef, useState } from "react";
import { TeamCanvasProps } from "@/lib/team-structure-type";
import { TreeNode } from "./TreeNode";

const CHART_TOP_PADDING = 120;
const CHART_SIDE_PADDING = 48;
const CHART_BOTTOM_PADDING = 32;

export function TeamCanvas({
  filteredData,
  expandedKeys,
  onToggle,
  searchQuery,
  matchedEmails,
  focusedEmail,
  onSelectNode,
}: TeamCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const didCenterInitialViewRef = useRef(false);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [chartSize, setChartSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const chart = chartRef.current;
    if (!canvas || !chart) return;

    const measure = () => {
      setCanvasSize({ width: canvas.clientWidth, height: canvas.clientHeight });
      setChartSize({ width: chart.offsetWidth, height: chart.offsetHeight });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(canvas);
    observer.observe(chart);
    measure();

    return () => observer.disconnect();
  }, []);

  const contentWidth = Math.max(
    canvasSize.width,
    chartSize.width + CHART_SIDE_PADDING
  );
  const contentHeight = Math.max(
    canvasSize.height,
    CHART_TOP_PADDING + chartSize.height + CHART_BOTTOM_PADDING
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (
      !canvas ||
      filteredData.length === 0 ||
      chartSize.width === 0 ||
      didCenterInitialViewRef.current
    ) return;

    if (canvas.scrollWidth > canvas.clientWidth) {
      canvas.scrollLeft = (canvas.scrollWidth - canvas.clientWidth) / 2;
    }
    didCenterInitialViewRef.current = true;
  }, [canvasSize.width, chartSize.width, contentWidth, filteredData.length]);

  return (
    <div className="relative h-full min-h-0 w-full min-w-0 overflow-hidden select-none">
      <div
        ref={canvasRef}
        className="absolute inset-0 overflow-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div
          className="relative"
          style={{
            width: contentWidth,
            height: contentHeight,
            minWidth: "100%",
            minHeight: "100%",
          }}
        >
          <div
            ref={chartRef}
            style={{
              position: "absolute",
              top: CHART_TOP_PADDING,
              left: "50%",
              width: "max-content",
              transform: "translateX(-50%)",
            }}
            className="flex flex-row items-start justify-center gap-10 px-6"
          >
            {filteredData.map((rootNode) => (
              <TreeNode
                key={rootNode.email}
                node={rootNode}
                expandedKeys={expandedKeys}
                onToggle={onToggle}
                searchQuery={searchQuery}
                matchedEmails={matchedEmails}
                focusedEmail={focusedEmail}
                onSelectNode={onSelectNode}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
