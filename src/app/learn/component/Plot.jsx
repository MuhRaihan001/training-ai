"use client";

import React, { useId, useRef } from "react";
import { fmt } from "./utils";

/* SVG chart with axes, grid, and (optionally) direct drag interaction on the chart. */
export function Plot({
    xd,
    yd,
    xLabel,
    yLabel,
    label,
    children,
    onDrag,
    w = 560,
    h = 300,
    fx = fmt,
    fy = fmt,
    xt = 5,
    yt = 5,
}) {
    const m = { l: 54, r: 14, t: 12, b: 42 };
    const pw = w - m.l - m.r;
    const ph = h - m.t - m.b;
    const sx = (v) => m.l + ((v - xd[0]) / (xd[1] - xd[0])) * pw;
    const sy = (v) => m.t + ph - ((v - yd[0]) / (yd[1] - yd[0])) * ph;
    const ix = (px) => xd[0] + ((px - m.l) / pw) * (xd[1] - xd[0]);
    const iy = (py) => yd[0] + ((m.t + ph - py) / ph) * (yd[1] - yd[0]);
    const ticks = (d, n) => Array.from({ length: n }, (_, i) => d[0] + ((d[1] - d[0]) * i) / (n - 1));

    const clipId = "clip" + useId().replace(/:/g, "");
    const svgRef = useRef(null);
    const down = useRef(false);

    function read(e) {
        const el = svgRef.current;
        if (!el || !onDrag) return;
        const rect = el.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * w;
        const py = ((e.clientY - rect.top) / rect.height) * h;
        onDrag(ix(px), iy(py));
    }

    const handlers = onDrag
        ? {
              onPointerDown: (e) => {
                  down.current = true;
                  e.currentTarget.setPointerCapture?.(e.pointerId);
                  read(e);
              },
              onPointerMove: (e) => {
                  if (down.current) read(e);
              },
              onPointerUp: () => {
                  down.current = false;
              },
              onPointerCancel: () => {
                  down.current = false;
              },
          }
        : {};

    return (
        <div className="overflow-x-auto rounded-md border border-stone-200 bg-white">
            <svg
                ref={svgRef}
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label={label}
                className="block w-full min-w-[420px] select-none"
                style={onDrag ? { touchAction: "none", cursor: "crosshair" } : undefined}
                fontFamily="system-ui, sans-serif"
                {...handlers}
            >
                <defs>
                    <clipPath id={clipId}>
                        <rect x={m.l} y={m.t} width={pw} height={ph} />
                    </clipPath>
                </defs>

                {ticks(yd, yt).map((v) => (
                    <g key={`y${v}`}>
                        <line x1={m.l} x2={w - m.r} y1={sy(v)} y2={sy(v)} stroke="#E7E5E4" />
                        <text x={m.l - 8} y={sy(v) + 4} textAnchor="end" fontSize="11" fill="#57534E">
                            {fy(v)}
                        </text>
                    </g>
                ))}
                {ticks(xd, xt).map((v) => (
                    <text key={`x${v}`} x={sx(v)} y={h - 24} textAnchor="middle" fontSize="11" fill="#57534E">
                        {fx(v)}
                    </text>
                ))}
                <text x={m.l + pw / 2} y={h - 6} textAnchor="middle" fontSize="11" fill="#57534E">
                    {xLabel}
                </text>
                <text
                    transform={`translate(13 ${m.t + ph / 2}) rotate(-90)`}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#57534E"
                >
                    {yLabel}
                </text>

                <g clipPath={`url(#${clipId})`}>{children({ sx, sy, ix, iy, m, pw, ph })}</g>
            </svg>
        </div>
    );
}
