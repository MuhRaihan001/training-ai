"use client";

import React, { useState } from "react";
import { Lab, Note } from "./Layout";
import { Slider } from "./Controls";
import { DataTable } from "./Data";
import { btn, intFormat } from "./utils";

function NetPreview({ sizes }) {
    const W = 560;
    const H = 190;
    const MAX_DOTS = 8;
    const xs = sizes.map((_, i) => 44 + (i * (W - 88)) / Math.max(1, sizes.length - 1));
    const ys = sizes.map((size) => {
        const count = Math.min(size, MAX_DOTS);
        return Array.from({ length: count }, (_, k) => 78 + (k - (count - 1) / 2) * 16);
    });
    const names = sizes.map((_, i) => (i === 0 ? "Input" : i === sizes.length - 1 ? "Output" : `Hidden ${i}`));

    const lines = [];
    for (let l = 1; l < sizes.length; l++) {
        ys[l - 1].forEach((y1, a) =>
            ys[l].forEach((y2, b) =>
                lines.push(
                    <line key={`${l}-${a}-${b}`} x1={xs[l - 1]} y1={y1} x2={xs[l]} y2={y2} stroke="#D6D3D1" strokeWidth="0.7" />
                )
            )
        );
    }

    return (
        <div className="overflow-x-auto rounded-md border border-stone-200 bg-white">
            <svg
                viewBox={`0 0 ${W} ${H}`}
                role="img"
                aria-label={`Network diagram with layer sizes ${sizes.join(", ")}.`}
                className="block w-full min-w-[420px]"
                fontFamily="system-ui, sans-serif"
            >
                {lines}
                {ys.map((column, l) =>
                    column.map((y, k) => (
                        <circle
                            key={`${l}-${k}`}
                            cx={xs[l]}
                            cy={y}
                            r="5.5"
                            fill={l === 0 || l === sizes.length - 1 ? "#292524" : "#FFFFFF"}
                            stroke="#44403C"
                            strokeWidth="1.2"
                        />
                    ))
                )}
                {sizes.map((size, l) => (
                    <g key={`t${l}`}>
                        {size > MAX_DOTS && (
                            <text x={xs[l]} y={156} textAnchor="middle" fontSize="10" fill="#57534E">
                                +{size - MAX_DOTS}
                            </text>
                        )}
                        <text x={xs[l]} y={171} textAnchor="middle" fontSize="10" fontWeight="600" fill="#1C1917">
                            {names[l]}
                        </text>
                        <text x={xs[l]} y={184} textAnchor="middle" fontSize="10" fill="#57534E">
                            {size}
                        </text>
                    </g>
                ))}
            </svg>
        </div>
    );
}

export default function ArchitectureLab() {
    const [inputs, setInputs] = useState(4);
    const [layers, setLayers] = useState([16, 8]);
    const [outputs, setOutputs] = useState(3);
    const [rows, setRows] = useState(500);

    const sizes = [inputs, ...layers, outputs];
    const table = sizes.slice(1).map((units, i) => {
        const prev = sizes[i];
        return {
            name: i === sizes.length - 2 ? "Output" : `Hidden ${i + 1}`,
            shape: `${prev} → ${units}`,
            params: (prev + 1) * units,
        };
    });
    const total = table.reduce((s, r) => s + r.params, 0);
    const risky = total > rows;

    return (
        <Lab
            title="Design a network and count its parameters"
            hint="Set the number of inputs, hidden layers, and neurons. Parameters are all the weights and biases that must be learned."
        >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div className="space-y-3">
                    <Slider label="Number of inputs (features)" value={inputs} min={1} max={30} step={1} onChange={setInputs} />
                    {layers.map((units, i) => (
                        <div key={i} className="flex items-end gap-3">
                            <div className="min-w-0 flex-1">
                                <Slider
                                    label={`Neurons in hidden ${i + 1}`}
                                    value={units}
                                    min={1}
                                    max={64}
                                    step={1}
                                    onChange={(v) => setLayers((prev) => prev.map((old, k) => (k === i ? v : old)))}
                                />
                            </div>
                            <button
                                type="button"
                                className={btn}
                                disabled={layers.length <= 1}
                                aria-label={`Remove hidden ${i + 1}`}
                                onClick={() => setLayers((prev) => prev.filter((_, k) => k !== i))}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        className={btn}
                        disabled={layers.length >= 6}
                        onClick={() => setLayers((prev) => [...prev, 8])}
                    >
                        Add layer
                    </button>
                    <Slider
                        label="Output neurons (number of classes)"
                        value={outputs}
                        min={1}
                        max={10}
                        step={1}
                        onChange={setOutputs}
                    />
                    <Slider
                        label="Number of training rows"
                        value={rows}
                        min={50}
                        max={5000}
                        step={50}
                        onChange={setRows}
                        format={(v) => intFormat.format(v)}
                    />
                </div>

                <div className="min-w-0 space-y-4">
                    <NetPreview sizes={sizes} />
                    <DataTable
                        caption="Number of parameters in each layer"
                        head={["Layer", "Shape", "Parameters"]}
                        rows={[
                            ...table.map((r) => [r.name, r.shape, intFormat.format(r.params)]),
                            ["Total", "", intFormat.format(total)],
                        ]}
                    />
                    <Note tone={risky ? "warn" : "ok"} live>
                        {risky
                            ? `There are ${intFormat.format(total)} parameters for ${intFormat.format(rows)} rows of data. More parameters than data makes it easy for the model to memorize (overfitting).`
                            : `${intFormat.format(total)} parameters for ${intFormat.format(rows)} rows of data. This ratio is still reasonable, but keep watching the validation loss.`}
                    </Note>
                    <p className="text-xs text-stone-500">
                        Parameters in one layer = (number of inputs to that layer + 1 bias) × its number of neurons.
                    </p>
                </div>
            </div>
        </Lab>
    );
}
