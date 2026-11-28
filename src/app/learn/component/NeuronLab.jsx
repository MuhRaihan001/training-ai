"use client";

import React, { useMemo, useState } from "react";
import { Lab, Note } from "./Layout";
import { Segmented, Slider } from "./Controls";
import { Plot } from "./Plot";
import { clamp, fmt, snap } from "./utils";

const ACTS = {
    relu: {
        name: "ReLU",
        f: (z) => Math.max(0, z),
        yd: [-1, 11],
        note: "Negative values are clipped to 0. When z is negative, this neuron contributes nothing for that input.",
    },
    sigmoid: {
        name: "Sigmoid",
        f: (z) => 1 / (1 + Math.exp(-z)),
        yd: [-0.1, 1.1],
        note: "The output is squeezed into the range 0 to 1. At the ends the curve is nearly flat, so changing z barely changes the output.",
    },
    tanh: {
        name: "Tanh",
        f: Math.tanh,
        yd: [-1.2, 1.2],
        note: "Similar to sigmoid, but the range is -1 to 1 and it is centered on zero. Its ends are also flat.",
    },
    linear: {
        name: "Linear",
        f: (z) => z,
        yd: [-11, 11],
        note: "The output equals z. Used in the output layer for regression so predictions can take any value.",
    },
};

export default function NeuronLab() {
    const [x1, setX1] = useState(1);
    const [x2, setX2] = useState(-0.5);
    const [w1, setW1] = useState(1.2);
    const [w2, setW2] = useState(0.8);
    const [b, setB] = useState(0);
    const [act, setAct] = useState("relu");

    const spec = ACTS[act];
    const z = w1 * x1 + w2 * x2 + b;
    const a = spec.f(z);
    const curve = useMemo(
        () => Array.from({ length: 221 }, (_, i) => -11 + i * 0.1).map((v) => [v, spec.f(v)]),
        [spec]
    );

    return (
        <Lab
            title="Compute a single neuron"
            hint="Change the inputs, weights, and bias. You can also drag on the chart: the point moves and the bias adjusts to match."
        >
            <div className="mb-4">
                <Segmented
                    label="Activation function"
                    value={act}
                    onChange={setAct}
                    options={Object.entries(ACTS).map(([id, s]) => [id, s.name])}
                />
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
                <Plot
                    xd={[-11, 11]}
                    yd={spec.yd}
                    xLabel="z (weighted sum + bias)"
                    yLabel={`${spec.name}(z)`}
                    onDrag={(zx) => setB(clamp(snap(zx - (w1 * x1 + w2 * x2), 0.1), -3, 3))}
                    label={`${spec.name} curve. When z equals ${fmt(z)}, the neuron output is ${fmt(a)}.`}
                >
                    {({ sx, sy }) => (
                        <>
                            <line x1={sx(0)} x2={sx(0)} y1={sy(spec.yd[0])} y2={sy(spec.yd[1])} stroke="#D6D3D1" />
                            <line x1={sx(-11)} x2={sx(11)} y1={sy(0)} y2={sy(0)} stroke="#D6D3D1" />
                            <polyline
                                points={curve.map(([cx, cy]) => `${sx(cx)},${sy(cy)}`).join(" ")}
                                fill="none"
                                stroke="#44403C"
                                strokeWidth="2.5"
                            />
                            <line x1={sx(z)} x2={sx(z)} y1={sy(spec.yd[0])} y2={sy(a)} stroke="#C2410C" strokeDasharray="4 3" />
                            <circle cx={sx(z)} cy={sy(a)} r="6" fill="#C2410C" stroke="#fff" strokeWidth="2" />
                        </>
                    )}
                </Plot>

                <div className="space-y-3">
                    <Slider label="Input x₁" value={x1} min={-2} max={2} step={0.1} onChange={setX1} />
                    <Slider label="Input x₂" value={x2} min={-2} max={2} step={0.1} onChange={setX2} />
                    <Slider label="Weight w₁" value={w1} min={-2} max={2} step={0.1} onChange={setW1} />
                    <Slider label="Weight w₂" value={w2} min={-2} max={2} step={0.1} onChange={setW2} />
                    <Slider label="Bias b" value={b} min={-3} max={3} step={0.1} onChange={setB} />
                </div>
            </div>

            <div className="mt-5 space-y-2 font-mono text-sm leading-relaxed text-stone-900">
                <p className="break-words">
                    z = ({fmt(w1, 2)} × {fmt(x1, 2)}) + ({fmt(w2, 2)} × {fmt(x2, 2)}) + ({fmt(b, 2)}) ={" "}
                    <strong>{fmt(z)}</strong>
                </p>
                <p>
                    a = {spec.name}(z) = <strong>{fmt(a)}</strong>
                </p>
            </div>
            <div className="mt-3">
                <Note live>{spec.note}</Note>
            </div>
        </Lab>
    );
}
