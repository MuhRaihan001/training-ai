"use client";

import React, { useState } from "react";
import { Lab, Note } from "./Layout";
import { Readout, Segmented, Slider } from "./Controls";
import { fmt } from "./utils";

const PET_CLASSES = ["Cat", "Dog", "Bird"];

export default function SoftmaxLab() {
    const [z, setZ] = useState([2, 1, -1]);
    const [truth, setTruth] = useState(0);

    const peak = Math.max(...z);
    const exps = z.map((v) => Math.exp(v - peak));
    const total = exps.reduce((a, b) => a + b, 0);
    const p = exps.map((v) => v / total);
    const loss = -Math.log(Math.max(p[truth], 1e-12));
    const guess = p.indexOf(Math.max(...p));

    return (
        <Lab
            title="From raw scores to probabilities"
            hint="The last layer outputs one raw score (logit) per class. Softmax turns them into probabilities that add up to 100%."
        >
            <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium text-stone-900">This image is actually a:</span>
                <Segmented
                    label="True class"
                    value={truth}
                    onChange={setTruth}
                    options={PET_CLASSES.map((name, i) => [i, name])}
                />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-3">
                    {PET_CLASSES.map((name, i) => (
                        <Slider
                            key={name}
                            label={`${name} score`}
                            value={z[i]}
                            min={-5}
                            max={8}
                            step={0.1}
                            onChange={(v) => setZ((prev) => prev.map((old, k) => (k === i ? v : old)))}
                            format={(v) => fmt(v, 2)}
                        />
                    ))}
                </div>

                <div className="space-y-4">
                    <ul className="space-y-2">
                        {PET_CLASSES.map((name, i) => (
                            <li key={name} className="grid grid-cols-[5rem_minmax(0,1fr)_4rem] items-center gap-3 text-sm">
                                <span className={i === truth ? "font-semibold text-stone-900" : "text-stone-700"}>
                                    {name}
                                    {i === truth && <span className="sr-only"> (true class)</span>}
                                </span>
                                <span aria-hidden="true" className="h-3 rounded-sm bg-stone-200">
                                    <span
                                        className={"block h-3 rounded-sm " + (i === truth ? "bg-orange-700" : "bg-stone-500")}
                                        style={{ width: `${Math.max(0.5, p[i] * 100)}%` }}
                                    />
                                </span>
                                <span className="text-right font-mono tabular-nums text-stone-900">
                                    {(p[i] * 100).toFixed(1)}%
                                </span>
                            </li>
                        ))}
                    </ul>
                    <Readout
                        items={[
                            ["Model prediction", PET_CLASSES[guess]],
                            ["Loss = −ln(correct p)", fmt(loss), loss > 1.5 ? "warn" : undefined],
                        ]}
                    />
                    <Note tone={guess === truth ? "ok" : "warn"} live>
                        {guess === truth
                            ? loss < 0.2
                                ? "Correct and confident: the loss is close to 0."
                                : "The guess is correct, but the probability is not high yet, so the loss is still noticeable."
                            : "Wrong guess. The more confident the model is in the wrong answer, the larger the loss and the stronger the correction."}
                    </Note>
                </div>
            </div>
        </Lab>
    );
}
