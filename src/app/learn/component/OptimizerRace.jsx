"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Lab } from "./Layout";
import { Slider } from "./Controls";
import { Plot } from "./Plot";
import { OPTIMIZERS, OPT_STYLES } from "./optimizers";
import { btn, btnPrimary, clamp, fmt, snap } from "./utils";

const RACE_STEPS = 80;
const raceLoss = (x, y) => 0.1 * x * x + 2 * y * y;

function simulate(id, lr, start, steps) {
    const p = [start.x, start.y];
    const pts = [[p[0], p[1]]];
    const v = [0, 0];
    const a = id === "adagrad" ? [0.1, 0.1] : [0, 0];
    const m = [0, 0];
    const d = [0, 0];
    let diverged = false;

    for (let t = 1; t <= steps; t++) {
        const g = [0.2 * p[0], 4 * p[1]];
        for (let k = 0; k < 2; k++) {
            const gk = g[k];
            let u;
            switch (id) {
                case "sgd":
                    u = lr * gk;
                    break;
                case "momentum":
                    v[k] = 0.9 * v[k] + gk;
                    u = lr * v[k];
                    break;
                case "rmsprop":
                    a[k] = 0.9 * a[k] + 0.1 * gk * gk;
                    u = (lr * gk) / Math.sqrt(a[k] + 1e-7);
                    break;
                case "adam":
                    m[k] = 0.9 * m[k] + 0.1 * gk;
                    a[k] = 0.999 * a[k] + 0.001 * gk * gk;
                    u = (lr * (m[k] / (1 - 0.9 ** t))) / (Math.sqrt(a[k] / (1 - 0.999 ** t)) + 1e-7);
                    break;
                case "adagrad":
                    a[k] += gk * gk;
                    u = (lr * gk) / Math.sqrt(a[k] + 1e-7);
                    break;
                default: {
                    a[k] = 0.95 * a[k] + 0.05 * gk * gk;
                    const delta = (gk * Math.sqrt(d[k] + 1e-3)) / Math.sqrt(a[k] + 1e-3);
                    d[k] = 0.95 * d[k] + 0.05 * delta * delta;
                    u = lr * delta;
                }
            }
            p[k] -= u;
        }
        const f = raceLoss(p[0], p[1]);
        if (!Number.isFinite(f) || f > 1e6) {
            diverged = true;
            break;
        }
        pts.push([p[0], p[1]]);
    }
    return { pts, diverged };
}

export default function OptimizerRace() {
    const [lr, setLr] = useState(0.1);
    const [start, setStart] = useState({ x: -5, y: 2 });
    const [step, setStep] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [shown, setShown] = useState(OPTIMIZERS.map((o) => o.id));

    const paths = useMemo(
        () => OPTIMIZERS.map((o) => ({ id: o.id, ...simulate(o.id, lr, start, RACE_STEPS) })),
        [lr, start]
    );

    const running = playing && step < RACE_STEPS;
    useEffect(() => {
        if (!running) return;
        const timer = setTimeout(() => setStep((s) => s + 1), 120);
        return () => clearTimeout(timer);
    }, [running, step]);

    const restart = () => {
        setStep(0);
        setPlaying(false);
    };
    const moveStart = (x, y) => {
        setStart({ x: clamp(snap(x, 0.1), -5.9, 5.9), y: clamp(snap(y, 0.1), -2.9, 2.9) });
        restart();
    };
    const toggle = (id) => setShown((prev) => (prev.includes(id) ? prev.filter((k) => k !== id) : [...prev, id]));

    const levels = [0.3, 1, 2.5, 5, 9, 16];

    return (
        <Lab
            title="Optimizer race"
            hint="All optimizers start from the same point and head toward the bottom of the valley (the cross mark). The valley is deliberately long and narrow. Click or drag on the chart to move the starting point, then press Play."
        >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
                <Plot
                    xd={[-6, 6]}
                    yd={[-3, 3]}
                    xLabel="Weight 1"
                    yLabel="Weight 2"
                    onDrag={moveStart}
                    xt={7}
                    yt={7}
                    label="Contour map of an elliptical loss valley with the paths of six optimizers from the same starting point."
                >
                    {({ sx, sy }) => (
                        <>
                            {levels.map((c) => (
                                <ellipse
                                    key={c}
                                    cx={sx(0)}
                                    cy={sy(0)}
                                    rx={sx(Math.sqrt(c / 0.1)) - sx(0)}
                                    ry={sy(0) - sy(Math.sqrt(c / 2))}
                                    fill="none"
                                    stroke="#D6D3D1"
                                />
                            ))}
                            <path
                                d={`M${sx(-0.3)} ${sy(0)}H${sx(0.3)}M${sx(0)} ${sy(-0.3)}V${sy(0.3)}`}
                                stroke="#1C1917"
                                strokeWidth="2"
                            />
                            {paths.map((path, k) => {
                                if (!shown.includes(path.id)) return null;
                                const style = OPT_STYLES[k];
                                const visible = path.pts.slice(0, step + 1);
                                const end = visible[visible.length - 1];
                                return (
                                    <g key={path.id}>
                                        <polyline
                                            points={visible
                                                .map(([x, y]) => `${sx(clamp(x, -50, 50))},${sy(clamp(y, -50, 50))}`)
                                                .join(" ")}
                                            fill="none"
                                            stroke={style.stroke}
                                            strokeWidth="2"
                                            strokeDasharray={style.dash}
                                            strokeLinejoin="round"
                                        />
                                        <circle
                                            cx={sx(clamp(end[0], -50, 50))}
                                            cy={sy(clamp(end[1], -50, 50))}
                                            r="5"
                                            fill="#fff"
                                            stroke={style.stroke}
                                            strokeWidth="2.5"
                                        />
                                    </g>
                                );
                            })}
                            <circle cx={sx(start.x)} cy={sy(start.y)} r="6" fill="#1C1917" stroke="#fff" strokeWidth="2" />
                        </>
                    )}
                </Plot>

                <div className="space-y-4">
                    <Slider
                        label="Learning rate (η)"
                        value={lr}
                        min={0.01}
                        max={1}
                        step={0.01}
                        onChange={(v) => {
                            setLr(v);
                            restart();
                        }}
                        format={(v) => fmt(v, 2)}
                    />
                    <Slider
                        label="Starting point, weight 1"
                        value={start.x}
                        min={-5.9}
                        max={5.9}
                        step={0.1}
                        onChange={(v) => moveStart(v, start.y)}
                        format={(v) => fmt(v, 2)}
                    />
                    <Slider
                        label="Starting point, weight 2"
                        value={start.y}
                        min={-2.9}
                        max={2.9}
                        step={0.1}
                        onChange={(v) => moveStart(start.x, v)}
                        format={(v) => fmt(v, 2)}
                    />
                    <Slider
                        label="Step"
                        value={step}
                        min={0}
                        max={RACE_STEPS}
                        step={1}
                        onChange={(v) => {
                            setStep(v);
                            setPlaying(false);
                        }}
                        format={(v) => `${v} / ${RACE_STEPS}`}
                    />
                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            className={btnPrimary}
                            onClick={() => {
                                if (step >= RACE_STEPS) {
                                    setStep(0);
                                    setPlaying(true);
                                } else setPlaying((p) => !p);
                            }}
                        >
                            {running ? "Pause" : "Play"}
                        </button>
                        <button type="button" className={btn} onClick={restart}>
                            Reset
                        </button>
                    </div>
                </div>
            </div>

            <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                {OPTIMIZERS.map((o, k) => {
                    const path = paths[k];
                    const idx = Math.min(step, path.pts.length - 1);
                    const [x, y] = path.pts[idx];
                    const burst = path.diverged && step >= path.pts.length;
                    const f = raceLoss(x, y);
                    return (
                        <li key={o.id}>
                            <label className="flex min-h-9 items-center gap-2 text-sm text-stone-900">
                                <input
                                    type="checkbox"
                                    checked={shown.includes(o.id)}
                                    onChange={() => toggle(o.id)}
                                    className="h-5 w-5 shrink-0 accent-orange-700"
                                />
                                <span
                                    aria-hidden="true"
                                    className="inline-block w-6 shrink-0"
                                    style={{ borderTop: `3px ${OPT_STYLES[k].dash ? "dashed" : "solid"} ${OPT_STYLES[k].stroke}` }}
                                />
                                <span className="min-w-0 flex-1 truncate">{o.name}</span>
                                <span
                                    className={
                                        "font-mono text-xs tabular-nums " + (burst ? "text-orange-800" : "text-stone-700")
                                    }
                                >
                                    {burst ? "exploded" : f < 0.001 ? "≈ 0" : fmt(f)}
                                </span>
                            </label>
                        </li>
                    );
                })}
            </ul>
            <p className="mt-3 max-w-2xl text-xs text-stone-500">
                The number on the right is the loss at the current step. The loss function is 0.1·x² + 2·y², so the y
                axis is much steeper than x. Adadelta uses ε = 0.001 in this simulation so its motion is visible. Try
                raising the learning rate to 0.5 or more to see SGD start to become unstable.
            </p>
        </Lab>
    );
}
