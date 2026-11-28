"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Lab, Note } from "./Layout";
import { Readout, Slider } from "./Controls";
import { Plot } from "./Plot";
import { btn, btnPrimary, clamp, fmt, snap } from "./utils";

const GD_STEPS = 30;
const gdLoss = (w) => (w - 2) ** 2;

export default function GradientLab() {
    const [lr, setLr] = useState(0.1);
    const [start, setStart] = useState(-1);
    const [step, setStep] = useState(0);
    const [playing, setPlaying] = useState(false);

    const path = useMemo(() => {
        const p = [start];
        for (let i = 0; i < GD_STEPS; i++) p.push(p[i] - lr * 2 * (p[i] - 2));
        return p;
    }, [start, lr]);

    const running = playing && step < GD_STEPS;
    useEffect(() => {
        if (!running) return;
        const timer = setTimeout(() => setStep((s) => s + 1), 400);
        return () => clearTimeout(timer);
    }, [running, step]);

    const restart = (setter) => (value) => {
        setter(value);
        setStep(0);
        setPlaying(false);
    };

    const current = path[step];
    const grad = 2 * (current - 2);
    const exploded = Math.abs(current - 2) > 50;
    const curve = useMemo(
        () => Array.from({ length: 81 }, (_, i) => -2 + i * 0.1).map((v) => [v, gdLoss(v)]),
        []
    );

    let verdict;
    let tone = "info";
    if (lr > 1.005) {
        verdict = "Learning rate too large: each step jumps farther from the bottom, so the loss grows and explodes instead.";
        tone = "warn";
    } else if (lr >= 0.995) {
        verdict = "Right at the limit: the point bounces back and forth across the bottom and never goes down.";
        tone = "warn";
    } else if (lr > 0.5) {
        verdict = "Fairly large: the point jumps over the bottom and comes back from the other side. It gets there eventually, but it oscillates.";
    } else if (lr >= 0.05) {
        verdict = "A healthy step size: the loss goes down smoothly to the bottom.";
        tone = "ok";
    } else {
        verdict = "Too small: the direction is right but it is very slow. It would take many more epochs.";
    }

    return (
        <Lab
            title="Descending the loss valley"
            hint="Drag the starting point on the chart, set the learning rate, then press Play. The orange line is the slope (gradient) at the current point."
        >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
                <Plot
                    xd={[-2, 6]}
                    yd={[-1, 17]}
                    xLabel="Weight value w"
                    yLabel="Loss"
                    onDrag={(x) => restart(setStart)(clamp(snap(x, 0.1), -1.9, 5.9))}
                    label={`Valley-shaped loss curve with its bottom at w equals 2. The current point is w equals ${fmt(current)}.`}
                >
                    {({ sx, sy }) => {
                        const shown = path.slice(0, step + 1);
                        return (
                            <>
                                <polyline
                                    points={curve.map(([cx, cy]) => `${sx(cx)},${sy(cy)}`).join(" ")}
                                    fill="none"
                                    stroke="#44403C"
                                    strokeWidth="2.5"
                                />
                                <line x1={sx(2)} x2={sx(2)} y1={sy(-1)} y2={sy(17)} stroke="#A8A29E" strokeDasharray="2 3" />
                                <polyline
                                    points={shown
                                        .map((p) => `${sx(clamp(p, -50, 50))},${sy(clamp(gdLoss(p), -50, 500))}`)
                                        .join(" ")}
                                    fill="none"
                                    stroke="#C2410C"
                                    strokeWidth="1.5"
                                    strokeOpacity="0.6"
                                />
                                {shown.map((p, i) => (
                                    <circle
                                        key={i}
                                        cx={sx(clamp(p, -50, 50))}
                                        cy={sy(clamp(gdLoss(p), -50, 500))}
                                        r={i === step ? 7 : 3.5}
                                        fill={i === step ? "#C2410C" : "#FFFFFF"}
                                        stroke="#C2410C"
                                        strokeWidth="2"
                                    />
                                ))}
                                <line
                                    x1={sx(current - 0.9)}
                                    y1={sy(gdLoss(current) - grad * 0.9)}
                                    x2={sx(current + 0.9)}
                                    y2={sy(gdLoss(current) + grad * 0.9)}
                                    stroke="#C2410C"
                                    strokeWidth="2"
                                />
                            </>
                        );
                    }}
                </Plot>

                <div className="space-y-4">
                    <Slider
                        label="Learning rate (η)"
                        value={lr}
                        min={0.01}
                        max={1.1}
                        step={0.01}
                        onChange={restart(setLr)}
                        format={(v) => fmt(v, 2)}
                    />
                    <Slider
                        label="Starting w"
                        value={start}
                        min={-1.9}
                        max={5.9}
                        step={0.1}
                        onChange={restart(setStart)}
                        format={(v) => fmt(v, 2)}
                    />
                    <Slider
                        label="Step"
                        value={step}
                        min={0}
                        max={GD_STEPS}
                        step={1}
                        onChange={(v) => {
                            setStep(v);
                            setPlaying(false);
                        }}
                        format={(v) => `${v} / ${GD_STEPS}`}
                    />
                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            className={btnPrimary}
                            onClick={() => {
                                if (step >= GD_STEPS) {
                                    setStep(0);
                                    setPlaying(true);
                                } else setPlaying((p) => !p);
                            }}
                        >
                            {running ? "Pause" : "Play"}
                        </button>
                        <button
                            type="button"
                            className={btn}
                            disabled={step >= GD_STEPS}
                            onClick={() => {
                                setPlaying(false);
                                setStep((s) => Math.min(GD_STEPS, s + 1));
                            }}
                        >
                            One step
                        </button>
                    </div>
                    <Readout
                        items={[
                            ["w", exploded ? "exploded" : fmt(current), exploded ? "warn" : undefined],
                            ["Loss", exploded ? "exploded" : fmt(gdLoss(current))],
                            ["Gradient", exploded ? "-" : fmt(grad)],
                            ["Factor per step", fmt(1 - 2 * lr, 2)],
                        ]}
                    />
                </div>
            </div>
            <div className="mt-4">
                <Note tone={tone} live>
                    {verdict}
                </Note>
            </div>
            <p className="mt-3 max-w-2xl text-xs text-stone-500">
                Formula for each step: new w = w − η × gradient. Here loss = (w − 2)², so the gradient is 2(w − 2) and
                each step multiplies the distance to the bottom by (1 − 2η).
            </p>
        </Lab>
    );
}
