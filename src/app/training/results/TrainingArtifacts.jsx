"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { downloadBundle } from "@/utils/model/modelBundle";
import { downloadReport, printReport } from "@/utils/export/report";
import { downloadCode, generateNodeCode, generatePythonCode } from "@/utils/export/convert";
import { storageGet, storageSet } from "@/utils/storage/storage";
import SourceCodePanel from "@/app/training/results/SourceCodePanel";
import { btnPrimary, btnSecondary, btnText, focusRing, sectionHeading } from "@/app/training/shared/ui";

function Row({ title, detail, children }) {
    return (
        <li className="gap-4 py-3 sm:flex sm:items-center sm:justify-between">
            <div className="min-w-0">
                <p className="text-sm font-medium text-stone-900">{title}</p>
                <p className="text-xs text-stone-500">{detail}</p>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 sm:mt-0 sm:shrink-0">{children}</div>
        </li>
    );
}

export default function TrainingArtifacts({ run, bundle }) {
    const router = useRouter();
    const [error, setError] = useState("");
    const [opening, setOpening] = useState(false);
    const [zipping, setZipping] = useState(false);

    const attempt = (fn) => () => {
        try {
            setError("");
            fn();
        } catch (err) {
            setError(err.message || "This action could not be completed.");
        }
    };

    async function handleTestNow() {
        setError("");
        setOpening(true);
        try {
            await storageSet("handoff", bundle);
            router.push("/test?from=training");
        } catch {
            setOpening(false);
            setError("The model could not be handed over to the test page. Download the model and load it there instead.");
        }
    }

    async function handleExportZip() {
        setError("");
        setZipping(true);
        try {
            const datasetText = await storageGet(`dataset:${run.id}`).catch(() => null);
            const { exportRunZip } = await import("@/utils/export/zipExport");
            await exportRunZip({ run, bundle, datasetText });
        } catch (err) {
            setError(err.message || "The ZIP file could not be created.");
        } finally {
            setZipping(false);
        }
    }

    return (
        <section aria-labelledby="artifacts-title">
            <h2 id="artifacts-title" className={sectionHeading}>
                Artifacts &amp; Export
            </h2>

            <ul className="divide-y divide-stone-200">
                {bundle ? (
                    <Row title="Try the model" detail="Open the test page with this model already loaded. Nothing to upload.">
                        <button type="button" onClick={handleTestNow} disabled={opening} className={btnPrimary}>
                            {opening ? "Opening…" : "Test this model now"}
                        </button>
                    </Row>
                ) : null}

                <Row
                    title="Export package"
                    detail={
                        bundle
                            ? "ZIP with the dataset, the trained model, training scripts, and every evaluation result as its own PNG."
                            : "The weights of this run are no longer stored, so the ZIP will not include the model."
                    }
                >
                    <button type="button" onClick={handleExportZip} disabled={zipping} className={btnSecondary}>
                        {zipping ? "Creating ZIP…" : "Export ZIP"}
                    </button>
                    {bundle && (
                        <>
                            <button type="button" onClick={attempt(() => downloadBundle(bundle))} className={btnText}>
                                Model only (.json)
                            </button>
                            <Link href="/test" className={btnText}>
                                Open test page
                            </Link>
                        </>
                    )}
                </Row>

                <Row title="Source code" detail="Training script equivalent to this configuration.">
                    <button
                        type="button"
                        onClick={attempt(() => downloadCode("train.py", generatePythonCode(run)))}
                        className={btnSecondary}
                    >
                        Download train.py
                    </button>
                    <button
                        type="button"
                        onClick={attempt(() => downloadCode("train.js", generateNodeCode(run)))}
                        className={btnSecondary}
                    >
                        Download train.js
                    </button>
                </Row>

                <Row title="Training report" detail="Standalone HTML with configuration, results, chart, and notes.">
                    <button type="button" onClick={attempt(() => downloadReport(run))} className={btnSecondary}>
                        Download report
                    </button>
                    <button type="button" onClick={attempt(() => printReport(run))} className={btnText}>
                        Print or save as PDF
                    </button>
                </Row>
            </ul>

            {error && (
                <p role="alert" className="mt-3 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
                    <span className="font-semibold">Export failed: </span>
                    {error}
                </p>
            )}

            <details className="mt-4">
                <summary className={"inline-block cursor-pointer rounded-sm text-sm font-medium text-stone-900 " + focusRing}>
                    View source code (Python and Node.js)
                </summary>
                <div className="mt-4">
                    <SourceCodePanel run={run} />
                </div>
            </details>
        </section>
    );
}