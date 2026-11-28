"use client";

import React, { useMemo, useRef, useState } from "react";
import { Lab, Note } from "./Layout";
import { Segmented } from "./Controls";
import { fmt } from "./utils";

const N = 8;
const make = (fn) => Array.from({ length: N }, (_, r) => Array.from({ length: N }, (_, c) => (fn(r, c) ? 1 : 0)));

const PRESETS = {
    box: ["Square", () => make((r, c) => r >= 1 && r <= 6 && c >= 1 && c <= 6 && (r === 1 || r === 6 || c === 1 || c === 6))],
    vertical: ["Vertical line", () => make((r, c) => c === 3 || c === 4)],
    horizontal: ["Horizontal line", () => make((r) => r === 3 || r === 4)],
    diagonal: ["Diagonal", () => make((r, c) => r === c)],
    empty: ["Empty", () => make(() => false)],
};

const KERNELS = {
    vertical: {
        name: "Vertical edge detection",
        k: [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]],
        note: "Gives a large value where the color changes from left to right, which is a vertical edge.",
    },
    horizontal: {
        name: "Horizontal edge detection",
        k: [[-1, -2, -1], [0, 0, 0], [1, 2, 1]],
        note: "Gives a large value where the color changes from top to bottom, which is a horizontal edge.",
    },
    blur: {
        name: "Smooth (blur)",
        k: Array.from({ length: 3 }, () => Array(3).fill(1 / 9)),
        note: "Each result is the average of the 9 surrounding pixels, so the image becomes softer.",
    },
};

function convolve(img, k) {
    const size = img.length - 2;
    return Array.from({ length: size }, (_, r) =>
        Array.from({ length: size }, (_, c) => {
            let sum = 0;
            for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) sum += k[i][j] * img[r + i][c + j];
            return sum;
        })
    );
}

function maxPool(map) {
    const size = Math.floor(map.length / 2);
    return Array.from({ length: size }, (_, r) =>
        Array.from({ length: size }, (_, c) =>
            Math.max(map[2 * r][2 * c], map[2 * r][2 * c + 1], map[2 * r + 1][2 * c], map[2 * r + 1][2 * c + 1])
        )
    );
}

function Cells({ data, name, colorOf, numbers = false, highlight, onEnter, onLeave }) {
    const n = data.length;
    return (
        <div
            role="img"
            aria-label={name}
            onPointerLeave={onLeave}
            className="grid w-44 gap-px border border-stone-400 bg-stone-400"
            style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
        >
            {data.flatMap((row, r) =>
                row.map((v, c) => {
                    const { bg, fg } = colorOf(v);
                    return (
                        <div
                            key={`${r}-${c}`}
                            onPointerEnter={() => onEnter?.(r, c)}
                            className="flex aspect-square items-center justify-center font-mono text-[10px] tabular-nums"
                            style={{
                                background: bg,
                                color: fg,
                                boxShadow: highlight?.(r, c) ? "inset 0 0 0 2px #C2410C" : undefined,
                            }}
                        >
                            {numbers ? fmt(v, 2) : null}
                        </div>
                    );
                })
            )}
        </div>
    );
}

function heat(v, peak) {
    if (v === 0 || peak === 0) return { bg: "#FFFFFF", fg: "#78716C" };
    const t = Math.min(1, Math.abs(v) / peak);
    const alpha = 0.15 + 0.85 * t;
    return v > 0
        ? { bg: `rgba(194, 65, 12, ${alpha.toFixed(2)})`, fg: t > 0.5 ? "#FFFFFF" : "#1C1917" }
        : { bg: `rgba(68, 64, 60, ${alpha.toFixed(2)})`, fg: t > 0.5 ? "#FFFFFF" : "#1C1917" };
}

export default function ConvLab() {
    const [grid, setGrid] = useState(PRESETS.box[1]);
    const [kernelId, setKernelId] = useState("vertical");
    const [relu, setRelu] = useState(true);
    const [focus, setFocus] = useState(null);

    const boxRef = useRef(null);
    const paint = useRef(null);

    const kernel = KERNELS[kernelId];
    const raw = useMemo(() => convolve(grid, kernel.k), [grid, kernel]);
    const map = useMemo(() => (relu ? raw.map((row) => row.map((v) => Math.max(0, v))) : raw), [raw, relu]);
    const pooled = useMemo(() => maxPool(map), [map]);
    const peak = Math.max(...map.flat().map(Math.abs), 0);
    const poolPeak = Math.max(...pooled.flat().map(Math.abs), 0);

    function cellAt(e) {
        const rect = boxRef.current?.getBoundingClientRect();
        if (!rect) return null;
        const c = Math.floor(((e.clientX - rect.left) / rect.width) * N);
        const r = Math.floor(((e.clientY - rect.top) / rect.height) * N);
        return r < 0 || r >= N || c < 0 || c >= N ? null : [r, c];
    }

    function apply(e) {
        const cell = cellAt(e);
        if (!cell || paint.current === null) return;
        const [r, c] = cell;
        const value = paint.current;
        setGrid((g) =>
            g[r][c] === value ? g : g.map((line, i) => (i === r ? line.map((v, j) => (j === c ? value : v)) : line))
        );
    }

    const inputHighlight = (r, c) => {
        if (!focus) return false;
        if (focus.layer === "conv") return r >= focus.r && r < focus.r + 3 && c >= focus.c && c < focus.c + 3;
        return r >= focus.r * 2 && r < focus.r * 2 + 4 && c >= focus.c * 2 && c < focus.c * 2 + 4;
    };
    const mapHighlight = (r, c) => {
        if (!focus) return false;
        if (focus.layer === "conv") return r === focus.r && c === focus.c;
        return r >= focus.r * 2 && r < focus.r * 2 + 2 && c >= focus.c * 2 && c < focus.c * 2 + 2;
    };
    const poolHighlight = (r, c) => focus?.layer === "pool" && focus.r === r && focus.c === c;

    return (
        <Lab
            title="Pixel images and convolution filters"
            hint="Draw in the left box by clicking or dragging (click a black pixel to erase it). Then hover over the result boxes to see which part of the image the filter reads."
        >
            <div className="mb-4 flex flex-wrap items-center gap-3">
                <Segmented
                    label="Example images"
                    value={null}
                    onChange={(id) => setGrid(PRESETS[id][1])}
                    options={Object.entries(PRESETS).map(([id, [name]]) => [id, name])}
                />
                <Segmented
                    label="Filter"
                    value={kernelId}
                    onChange={setKernelId}
                    options={Object.entries(KERNELS).map(([id, k]) => [id, k.name])}
                />
                <label className="flex items-center gap-2 text-sm font-medium text-stone-900">
                    <input
                        type="checkbox"
                        checked={relu}
                        onChange={(e) => setRelu(e.target.checked)}
                        className="h-5 w-5 accent-orange-700"
                    />
                    ReLU
                </label>
            </div>

            <div className="flex flex-wrap items-start gap-x-8 gap-y-6">
                <figure>
                    <div
                        ref={boxRef}
                        onPointerDown={(e) => {
                            const cell = cellAt(e);
                            if (!cell) return;
                            paint.current = 1 - grid[cell[0]][cell[1]];
                            e.currentTarget.setPointerCapture?.(e.pointerId);
                            apply(e);
                        }}
                        onPointerMove={(e) => {
                            apply(e);
                        }}
                        onPointerUp={() => {
                            paint.current = null;
                        }}
                        onPointerCancel={() => {
                            paint.current = null;
                        }}
                        style={{ touchAction: "none", cursor: "crosshair" }}
                    >
                        <Cells
                            data={grid}
                            name="8 by 8 pixel input image that can be drawn on"
                            colorOf={(v) => (v ? { bg: "#1C1917", fg: "#fff" } : { bg: "#FFFFFF", fg: "#000" })}
                            highlight={inputHighlight}
                        />
                    </div>
                    <figcaption className="mt-2 text-sm text-stone-700">Input image (8 × 8)</figcaption>
                </figure>

                <figure>
                    <Cells
                        data={map}
                        numbers
                        name={`6 by 6 feature map from the ${kernel.name} filter`}
                        colorOf={(v) => heat(v, peak)}
                        highlight={mapHighlight}
                        onEnter={(r, c) => setFocus({ layer: "conv", r, c })}
                        onLeave={() => setFocus(null)}
                    />
                    <figcaption className="mt-2 text-sm text-stone-700">Feature map (6 × 6)</figcaption>
                </figure>

                <figure>
                    <Cells
                        data={pooled}
                        numbers
                        name="3 by 3 max pooling result"
                        colorOf={(v) => heat(v, poolPeak)}
                        highlight={poolHighlight}
                        onEnter={(r, c) => setFocus({ layer: "pool", r, c })}
                        onLeave={() => setFocus(null)}
                    />
                    <figcaption className="mt-2 text-sm text-stone-700">After max pooling (3 × 3)</figcaption>
                </figure>
            </div>

            <div className="mt-5 grid gap-6 md:grid-cols-[auto_minmax(0,1fr)] md:items-start">
                <div>
                    <p className="mb-1 text-sm font-medium text-stone-900">3 × 3 filter values</p>
                    <div className="grid w-36 grid-cols-3 gap-px border border-stone-400 bg-stone-400">
                        {kernel.k.flat().map((v, i) => (
                            <div
                                key={i}
                                className="flex aspect-square items-center justify-center bg-white font-mono text-xs tabular-nums text-stone-900"
                            >
                                {fmt(v, 2)}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="space-y-3">
                    <Note live>{kernel.note}</Note>
                    <p className="max-w-2xl text-sm leading-relaxed text-stone-700">
                        The filter slides across the whole image. At each position, 9 pixels are multiplied by the 9
                        filter numbers and summed. Orange means the pattern was found, dark gray means the value is
                        negative. ReLU discards negative values, and max pooling takes the largest value in each 2 × 2
                        block so the size shrinks.
                    </p>
                </div>
            </div>
        </Lab>
    );
}
