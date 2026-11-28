"use client";

import React, { useState } from "react";
import { Lab, Note } from "./Layout";
import { Readout, Slider } from "./Controls";
import { Plot } from "./Plot";
import { clamp, fmt } from "./utils";

const CURVE_EPOCHS = 100;
const CURVE = Array.from({ length: CURVE_EPOCHS }, (_, i) => {
    const e = i + 1;
    return {
        e,
        train: 0.05 + 0.95 * Math.exp(-e / 20),
        val: 0.22 + 0.78 * Math.exp(-e / 14) + 0.00009 * Math.max(0, e - 28) ** 2 + 0.004 * Math.sin(e * 1.7),
    };
});
const BEST_EPOCH = CURVE.reduce((best, p) => (p.val < best.val ? p : best)).e;

function stopEpochFor(patience) {
    let best = Infinity;
    let bestEpoch = 0;
    for (const p of CURVE) {
        if (p.val < best) {
            best = p.val;
            bestEpoch = p.e;
        } else if (p.e - bestEpoch >= patience) return p.e;
    }
    return CURVE_EPOCHS;
}

export default function CurvesLab() {
    const [epoch, setEpoch] = useState(30);
    const [early, setEarly] = useState(false);
    const [patience, setPatience] = useState(10);

    const stop = stopEpochFor(patience);
    const eff = early ? Math.min(epoch, stop) : epoch;
    const now = CURVE[eff - 1];
    const stopped = early && epoch >= stop;

    let phase;
    let tone = "info";
    if (eff < BEST_EPOCH - 10) {
        phase = "Underfitting: both losses are still high, the model has not captured the pattern yet. Keep training.";
    } else if (eff <= BEST_EPOCH + 10) {
        phase = "A good point: the validation loss is near its lowest and the gap to the training loss is still small.";
        tone = "ok";
    } else {
        phase = "Overfitting: the training loss keeps falling, but the validation loss rises. The model is starting to memorize the training data.";
        tone = "warn";
    }

    const line = (key, upto) => (sx, sy) =>
        CURVE.slice(0, upto)
            .map((p) => `${sx(p.e)},${sy(p[key])}`)
            .join(" ");

    return (
        <Lab
            title="When should training stop?"
            hint="Drag the epoch line on the chart. Turn on early stopping to see training stop automatically. These curves are an illustration for learning, not the result of real training."
        >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
                <Plot
                    xd={[0, CURVE_EPOCHS]}
                    yd={[0, 1.1]}
                    xLabel="Epoch"
                    yLabel="Loss"
                    onDrag={(x) => setEpoch(clamp(Math.round(x), 1, CURVE_EPOCHS))}
                    label={`Training and validation loss curves. The lowest validation loss is at epoch ${BEST_EPOCH}. The current epoch is ${eff}.`}
                >
                    {({ sx, sy, m, ph }) => (
                        <>
                            <polyline points={line("train", CURVE_EPOCHS)(sx, sy)} fill="none" stroke="#C2410C" strokeOpacity="0.25" strokeWidth="2" />
                            <polyline points={line("val", CURVE_EPOCHS)(sx, sy)} fill="none" stroke="#44403C" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="6 4" />
                            <polyline points={line("train", eff)(sx, sy)} fill="none" stroke="#C2410C" strokeWidth="2.5" />
                            <polyline points={line("val", eff)(sx, sy)} fill="none" stroke="#44403C" strokeWidth="2.5" strokeDasharray="6 4" />

                            <line x1={sx(BEST_EPOCH)} x2={sx(BEST_EPOCH)} y1={m.t} y2={m.t + ph} stroke="#16A34A" strokeDasharray="2 3" />
                            <text
                                x={sx(BEST_EPOCH) + 5}
                                y={m.t + 14}
                                fontSize="11"
                                fill="#166534"
                            >
                                Best validation ({BEST_EPOCH})
                            </text>
                            {early && (
                                <>
                                    <line x1={sx(stop)} x2={sx(stop)} y1={m.t} y2={m.t + ph} stroke="#C2410C" strokeDasharray="2 3" />
                                    <text x={sx(stop) + 5} y={m.t + 30} fontSize="11" fill="#9A3412">
                                        Stopped ({stop})
                                    </text>
                                </>
                            )}

                            <line x1={sx(eff)} x2={sx(eff)} y1={m.t} y2={m.t + ph} stroke="#1C1917" strokeWidth="1.5" />
                            <circle cx={sx(eff)} cy={sy(now.train)} r="5" fill="#fff" stroke="#C2410C" strokeWidth="2" />
                            <circle cx={sx(eff)} cy={sy(now.val)} r="5" fill="#fff" stroke="#44403C" strokeWidth="2" />
                        </>
                    )}
                </Plot>

                <div className="space-y-4">
                    <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-stone-700">
                        <span className="inline-flex items-center gap-2">
                            <span aria-hidden="true" className="inline-block w-6" style={{ borderTop: "3px solid #C2410C" }} />
                            Training loss
                        </span>
                        <span className="inline-flex items-center gap-2">
                            <span aria-hidden="true" className="inline-block w-6" style={{ borderTop: "3px dashed #44403C" }} />
                            Validation loss
                        </span>
                    </div>
                    <Slider
                        label="Epoch"
                        value={epoch}
                        min={1}
                        max={CURVE_EPOCHS}
                        step={1}
                        onChange={setEpoch}
                        format={(v) => (stopped ? `${v} (stopped at ${stop})` : String(v))}
                    />
                    <label className="flex items-start gap-3 text-sm font-medium text-stone-900">
                        <input
                            type="checkbox"
                            checked={early}
                            onChange={(e) => setEarly(e.target.checked)}
                            className="mt-0.5 h-5 w-5 accent-orange-700"
                        />
                        Early stopping
                    </label>
                    {early && (
                        <Slider
                            label="Patience"
                            value={patience}
                            min={3}
                            max={30}
                            step={1}
                            onChange={setPatience}
                            format={(v) => `${v} epochs`}
                        />
                    )}
                    <Readout
                        items={[
                            ["Epochs run", String(eff)],
                            ["Training loss", fmt(now.train)],
                            ["Validation loss", fmt(now.val)],
                            ["Gap", fmt(now.val - now.train)],
                        ]}
                    />
                </div>
            </div>
            <div className="mt-4 space-y-2">
                <Note tone={tone} live>
                    {phase}
                </Note>
                {early && (
                    <Note>
                        The playground stops training if the validation loss does not improve for {patience} epochs in
                        a row. Patience that is too small can stop too early because the validation loss does
                        fluctuate.
                    </Note>
                )}
            </div>
        </Lab>
    );
}
