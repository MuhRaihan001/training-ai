"use client";

import React, { useState } from "react";
import { Lab, Note } from "./Layout";
import { Readout, Segmented, Slider } from "./Controls";
import { fmt, intFormat } from "./utils";

export default function TensorLab() {
    const [mode, setMode] = useState("image");
    const [batch, setBatch] = useState(32);
    const [size, setSize] = useState(64);
    const [rgb, setRgb] = useState(true);
    const [features, setFeatures] = useState(3);

    const shape = mode === "image" ? [batch, size, size, rgb ? 3 : 1] : [batch, features];
    const count = shape.reduce((a, b) => a * b, 1);
    const bytes = count * 4;
    const memory = bytes >= 1024 * 1024 ? `${fmt(bytes / 1024 / 1024, 3)} MB` : `${fmt(bytes / 1024, 3)} KB`;
    const rank = shape.length === 2 ? "2 (matrix)" : "4 (4D tensor)";

    return (
        <Lab
            title="How big is one batch of data?"
            hint="Data enters the model as a tensor. Change the sizes and see the shape and memory required."
        >
            <div className="mb-4">
                <Segmented
                    label="Data type"
                    value={mode}
                    onChange={setMode}
                    options={[
                        ["table", "CSV table"],
                        ["image", "Image"],
                    ]}
                />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-3">
                    <Slider label="Batch size" value={batch} min={1} max={128} step={1} onChange={setBatch} />
                    {mode === "table" ? (
                        <Slider label="Number of features" value={features} min={1} max={50} step={1} onChange={setFeatures} />
                    ) : (
                        <>
                            <Slider
                                label="Image side (pixels)"
                                value={size}
                                min={8}
                                max={128}
                                step={8}
                                onChange={setSize}
                            />
                            <label className="flex items-center gap-3 text-sm font-medium text-stone-900">
                                <input
                                    type="checkbox"
                                    checked={rgb}
                                    onChange={(e) => setRgb(e.target.checked)}
                                    className="h-5 w-5 accent-orange-700"
                                />
                                Color (3 RGB channels). Turn off for grayscale (1 channel).
                            </label>
                        </>
                    )}
                </div>
                <div className="space-y-4">
                    <p className="break-words font-mono text-lg text-stone-900">[{shape.join(", ")}]</p>
                    <Readout
                        items={[
                            ["Rank (dimensions)", rank],
                            ["Total numbers", intFormat.format(count)],
                            ["float32 memory", memory],
                            [
                                "Per sample",
                                intFormat.format(count / batch) + (mode === "image" ? " numbers" : " features"),
                            ],
                        ]}
                    />
                    <Note live>
                        {mode === "image"
                            ? "The order is [batch, height, width, channels]. This playground uses 64 × 64 × 3, which is 12,288 numbers per image."
                            : "The order is [batch, features]. Each CSV row becomes one feature vector after text is converted into numbers."}
                    </Note>
                </div>
            </div>
        </Lab>
    );
}
