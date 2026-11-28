"use client";

import React, { useState } from "react";
import { Lab, Note } from "./Layout";
import { Readout, Slider } from "./Controls";
import { Plot } from "./Plot";
import { avg, btn, clamp, fmt, snap } from "./utils";

const REG_NOISE = [-1.6, 1.3, -0.5, 2.2, -1.9, 0.7, 1.5, -2.3, 1.0, -0.6, 1.8, -1.1];
const REG_POINTS = REG_NOISE.map((n, i) => ({ x: i + 1, y: 1.5 * (i + 1) + 3 + n }));
const REG_MEAN = { x: avg(REG_POINTS.map((p) => p.x)), y: avg(REG_POINTS.map((p) => p.y)) };

const mseOf = (w, b) => avg(REG_POINTS.map((p) => (p.y - (w * p.x + b)) ** 2));

const BEST_FIT = (() => {
    let sxy = 0;
    let sxx = 0;
    for (const p of REG_POINTS) {
        sxy += (p.x - REG_MEAN.x) * (p.y - REG_MEAN.y);
        sxx += (p.x - REG_MEAN.x) ** 2;
    }
    const w = sxy / sxx;
    const b = REG_MEAN.y - w * REG_MEAN.x;
    return { w, b, mse: mseOf(w, b) };
})();

export default function RegressionLab() {
    const [w, setW] = useState(0.2);
    const [b, setB] = useState(12);
    const mse = mseOf(w, b);
    const close = mse <= BEST_FIT.mse * 1.1;

    function pivot(px, py) {
        if (Math.abs(px - REG_MEAN.x) < 0.5) return;
        const nextW = clamp(snap((py - REG_MEAN.y) / (px - REG_MEAN.x), 0.05), -1, 4);
        setW(nextW);
        setB(clamp(snap(REG_MEAN.y - nextW * REG_MEAN.x, 0.1), -15, 25));
    }

    return (
        <Lab
            title="Find the best line"
            hint="Click or drag anywhere on the chart and the line will rotate to pass through that point. The sliders do the same thing from the keyboard. The dashed orange lines are each point's error."
        >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
                <Plot
                    xd={[0, 13]}
                    yd={[0, 24]}
                    xLabel="House size"
                    yLabel="Price"
                    onDrag={pivot}
                    label={`Scatter plot of 12 house data points with prediction line y equals ${fmt(w)} x plus ${fmt(b)}. Mean squared error ${fmt(mse)}.`}
                >
                    {({ sx, sy }) => (
                        <>
                            {REG_POINTS.map((p) => (
                                <line
                                    key={`e${p.x}`}
                                    x1={sx(p.x)}
                                    x2={sx(p.x)}
                                    y1={sy(p.y)}
                                    y2={sy(w * p.x + b)}
                                    stroke="#C2410C"
                                    strokeOpacity="0.6"
                                    strokeDasharray="3 3"
                                />
                            ))}
                            <line
                                x1={sx(0)}
                                y1={sy(b)}
                                x2={sx(13)}
                                y2={sy(13 * w + b)}
                                stroke="#1C1917"
                                strokeWidth="2.5"
                            />
                            {REG_POINTS.map((p) => (
                                <circle key={p.x} cx={sx(p.x)} cy={sy(p.y)} r="4.5" fill="#C2410C" stroke="#9A3412" />
                            ))}
                        </>
                    )}
                </Plot>

                <div className="space-y-4">
                    <Slider label="Slope (w)" value={w} min={-1} max={4} step={0.05} onChange={setW} />
                    <Slider label="Intercept (b)" value={b} min={-15} max={25} step={0.1} onChange={setB} />
                    <Readout
                        items={[
                            ["Error (MSE)", fmt(mse)],
                            ["Best MSE", fmt(BEST_FIT.mse)],
                        ]}
                    />
                    <button
                        type="button"
                        className={btn}
                        onClick={() => {
                            setW(BEST_FIT.w);
                            setB(BEST_FIT.b);
                        }}
                    >
                        Show best line
                    </button>
                    <Note tone={close ? "ok" : "info"} live>
                        {close
                            ? "The line is almost as good as it can get. This is what it means for a model to have learned."
                            : "The error is still large. Rotate or move the line until the MSE number drops."}
                    </Note>
                </div>
            </div>
        </Lab>
    );
}
