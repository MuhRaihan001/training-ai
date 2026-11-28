"use client";

import React, { useMemo, useState } from "react";
import { Lab, Note } from "./Layout";
import { Readout, Segmented, Slider } from "./Controls";
import { Plot } from "./Plot";
import { clamp, fmt, snap } from "./utils";

const LOSS_DEMOS = {
    mse: {
        name: "MSE",
        kind: "reg",
        xd: [0, 20],
        start: 3,
        f: (p, y) => (y - p) ** 2,
        xLabel: "Prediction",
        insight: "The difference is squared: being twice as far off means a loss 4 times larger. A single outlier can dominate.",
    },
    mae: {
        name: "MAE",
        kind: "reg",
        xd: [0, 20],
        start: 3,
        f: (p, y) => Math.abs(y - p),
        xLabel: "Prediction",
        insight: "The gradient is always ±1, so outliers do not dominate. But the push does not shrink as you get close to the bottom.",
    },
    mape: {
        name: "MAPE",
        kind: "reg",
        xd: [0, 20],
        start: 3,
        f: (p, y) => (100 * Math.abs(y - p)) / Math.abs(y),
        xLabel: "Prediction",
        insight: "Error as a percentage of the true value. It is asymmetric: predicting too low caps out at 100%, while predicting too high is unbounded.",
    },
    msle: {
        name: "MSLE",
        kind: "reg",
        xd: [0, 20],
        start: 3,
        f: (p, y) => (Math.log1p(Math.max(p, 0)) - Math.log1p(Math.max(y, 0))) ** 2,
        xLabel: "Prediction",
        insight: "Uses ln(1 + value), so what is measured is the relative difference. Missing by 2 on a target of 3 feels bigger than missing by 2 on a target of 300.",
    },
    poisson: {
        name: "Poisson",
        kind: "reg",
        xd: [0.05, 20],
        start: 3,
        f: (p, y) => p - y * Math.log(p),
        xLabel: "Prediction (must be positive)",
        insight: "For count data. The bottom of the curve stays at prediction equals target, but predicting too low is punished more sharply than predicting too high.",
    },
    bce: {
        name: "Binary crossentropy",
        kind: "bin",
        xd: [0.01, 0.99],
        start: 0.2,
        f: (p, y) => -(y * Math.log(p) + (1 - y) * Math.log(1 - p)),
        xLabel: "Model's probability of class 1",
        insight: "The loss shoots up when the model is confident but wrong. That is why crossentropy gives a strong correction to confident mistakes.",
    },
    hinge: {
        name: "Hinge",
        kind: "margin",
        xd: [-3, 3],
        start: -1,
        f: (s, y) => Math.max(0, 1 - y * s),
        xLabel: "Model score (s)",
        insight: "The loss is zero as soon as y·s ≥ 1. Samples that are already correct and confident no longer draw the model's attention.",
    },
    sqhinge: {
        name: "Squared hinge",
        kind: "margin",
        xd: [-3, 3],
        start: -1,
        f: (s, y) => Math.max(0, 1 - y * s) ** 2,
        xLabel: "Model score (s)",
        insight: "Like hinge but squared: the curve is smooth and large violations are punished harder.",
    },
};

export default function LossExplorer() {
    const [id, setId] = useState("mse");
    const [target, setTarget] = useState(8);
    const [label, setLabel] = useState(1);
    const [x, setX] = useState(3);

    const demo = LOSS_DEMOS[id];
    const y = demo.kind === "reg" ? target : label;
    const [lo, hi] = demo.xd;
    const xStep = demo.kind === "reg" ? 0.1 : demo.kind === "bin" ? 0.01 : 0.05;
    const xs = clamp(x, lo, hi);

    const { curve, yd } = useMemo(() => {
        const pts = Array.from({ length: 161 }, (_, i) => {
            const px = lo + ((hi - lo) * i) / 160;
            return [px, demo.f(px, y)];
        });
        const vals = pts.map((pt) => pt[1]);
        const top = Math.max(...vals);
        const bottom = Math.min(...vals);
        return { curve: pts, yd: [bottom < 0 ? bottom * 1.15 : 0, top * 1.05 || 1] };
    }, [demo, y, lo, hi]);

    const fx = demo.f(xs, y);
    const h = (hi - lo) * 1e-4;
    const a = Math.max(lo, xs - h);
    const b = Math.min(hi, xs + h);
    const slope = (demo.f(b, y) - demo.f(a, y)) / (b - a);
    const dir = slope > 1e-3 ? -1 : slope < -1e-3 ? 1 : 0;

    function select(next) {
        setId(next);
        setX(LOSS_DEMOS[next].start);
        setLabel(1);
    }

    let push;
    if (dir === 1) push = "Negative gradient: increasing this value lowers the loss, so the optimizer will push it to the right.";
    else if (dir === -1) push = "Positive gradient: decreasing this value lowers the loss, so the optimizer will push it to the left.";
    else push = "The gradient is almost zero: there is no push. This is the bottom of the curve, or a flat section such as hinge once the margin is satisfied.";

    return (
        <Lab
            title="Compare the shapes of loss functions"
            hint="Choose a loss, then drag the point on the chart or use the slider. The height of the curve is the loss, and the orange arrow shows the direction of the optimizer's push."
        >
            <div className="mb-4">
                <Segmented
                    label="Loss function"
                    value={id}
                    onChange={select}
                    options={Object.entries(LOSS_DEMOS).map(([key, d]) => [key, d.name])}
                />
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
                <Plot
                    xd={demo.xd}
                    yd={yd}
                    xLabel={demo.xLabel}
                    yLabel={`${demo.name} loss`}
                    onDrag={(px) => setX(clamp(snap(px, xStep), lo, hi))}
                    label={`${demo.name} curve. At value ${fmt(xs)} the loss equals ${fmt(fx)} and the gradient is ${fmt(slope)}.`}
                >
                    {({ sx, sy }) => (
                        <>
                            {demo.kind === "reg" && (
                                <line x1={sx(y)} x2={sx(y)} y1={sy(yd[0])} y2={sy(yd[1])} stroke="#16A34A" strokeDasharray="3 3" />
                            )}
                            <polyline
                                points={curve.map(([cx, cy]) => `${sx(cx)},${sy(cy)}`).join(" ")}
                                fill="none"
                                stroke="#44403C"
                                strokeWidth="2.5"
                            />
                            {dir !== 0 && (
                                <g>
                                    <line
                                        x1={sx(xs)}
                                        y1={sy(fx)}
                                        x2={sx(xs) + dir * 38}
                                        y2={sy(fx)}
                                        stroke="#C2410C"
                                        strokeWidth="3"
                                    />
                                    <polygon
                                        points={`${sx(xs) + dir * 48},${sy(fx)} ${sx(xs) + dir * 36},${sy(fx) - 6} ${sx(xs) + dir * 36},${sy(fx) + 6}`}
                                        fill="#C2410C"
                                    />
                                </g>
                            )}
                            <circle cx={sx(xs)} cy={sy(fx)} r="6" fill="#C2410C" stroke="#fff" strokeWidth="2" />
                        </>
                    )}
                </Plot>

                <div className="space-y-4">
                    {demo.kind === "reg" ? (
                        <Slider
                            label="True target value"
                            value={target}
                            min={1}
                            max={15}
                            step={0.5}
                            onChange={setTarget}
                        />
                    ) : (
                        <div>
                            <p className="mb-1 text-sm font-medium text-stone-900">True class</p>
                            <Segmented
                                label="True class"
                                value={label}
                                onChange={setLabel}
                                options={demo.kind === "bin" ? [[1, "1"], [0, "0"]] : [[1, "+1"], [-1, "−1"]]}
                            />
                        </div>
                    )}
                    <Slider
                        label={demo.kind === "reg" ? "Model prediction" : demo.kind === "bin" ? "Probability p" : "Score s"}
                        value={xs}
                        min={lo}
                        max={hi}
                        step={xStep}
                        onChange={setX}
                        format={(v) => fmt(v, 3)}
                    />
                    <Readout
                        items={[
                            ["Loss", fmt(fx)],
                            ["Gradient", fmt(slope)],
                        ]}
                    />
                </div>
            </div>
            <div className="mt-4 space-y-2">
                <Note live>{push}</Note>
                <Note>{demo.insight}</Note>
            </div>
        </Lab>
    );
}
