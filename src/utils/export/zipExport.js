import { buildCsv } from "@/utils/export/csvExport";
import { buildEvaluationImages } from "@/utils/export/evaluationImages";
import { generateNodeCode, generatePythonCode } from "@/utils/export/convert";
import { IMAGE_GENERATORS } from "@/utils/export/convertImage";
import { accuracyOf } from "@/utils/model/insight";
import { maeOf } from "@/utils/model/evaluation";

const slug = (text) =>
    String(text)
        .toLowerCase()
        .replace(/\.[a-z0-9]+$/, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "model";

function saveBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
}

function historyCsv(history) {
    const headers = ["epoch", "loss", "val_loss", "accuracy", "val_accuracy", "mae", "val_mae"];
    const rows = history.map((h, i) => [
        h.epoch ?? i + 1,
        h.loss,
        h.val_loss,
        accuracyOf(h),
        accuracyOf(h, true),
        maeOf(h),
        maeOf(h, true),
    ]);
    return buildCsv(headers, rows);
}

function summaryJson(run) {
    return JSON.stringify(
        {
            run: run.label ?? null,
            createdAt: run.createdAt ? new Date(run.createdAt).toISOString() : null,
            dataset: run.dataset && { ...run.dataset, rows: Array.isArray(run.dataset.rows) ? run.dataset.rows.length : run.dataset.rows },
            config: run.config,
            epochsCompleted: run.history.length,
            stoppedBy: run.stoppedBy ?? null,
            durationMs: run.durationMs ?? null,
            split: run.meta?.split ?? null,
            classes: run.meta?.classes ?? null,
            evaluation: run.evaluation ?? null,
            featureImportance: run.importance ?? null,
        },
        null,
        2
    );
}

async function addReportFiles(zip, run) {
    zip.file("history.csv", historyCsv(run.history));
    zip.file("summary.json", summaryJson(run));

    for (const { path, blob } of await buildEvaluationImages(run)) {
        zip.file(path, blob);
    }
}

function addCode(zip, run) {
    try {
        zip.file("train.py", run.generators.python(run.code));
        zip.file("train.js", run.generators.node(run.code));
    } catch {
        // some losses cannot be exported as code, the rest of the package is still useful
    }
}

async function generate(zip, filename) {
    const blob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
    });
    saveBlob(blob, filename);
}

export async function exportRunZip({ run, bundle, datasetText }) {
    const { default: JSZip } = await import("jszip");
    const zip = new JSZip();

    const fileName = run.dataset.fileName;
    const dataPath = `data/${fileName}`;

    if (datasetText) zip.file(dataPath, datasetText);
    if (bundle) zip.file("model/model.json", JSON.stringify(bundle));

    addCode(zip, {
        generators: { python: generatePythonCode, node: generateNodeCode },
        code: { ...run, dataset: { ...run.dataset, fileName: dataPath } },
    });

    await addReportFiles(zip, run);

    zip.file(
        "README.txt",
        [
            "Neural Network Playground export",
            "================================",
            `Run: ${run.label ?? "Training run"}`,
            `Dataset: ${fileName}`,
            "",
            "Contents",
            datasetText
                ? "  data/              The CSV file used for training, unchanged."
                : "  (no data folder)   The dataset of this run was not stored in the browser, so it is not included.",
            bundle
                ? "  model/model.json   Trained model bundle. Load it on the Test page."
                : "  (no model folder)  The weights of this run are no longer stored in the browser.",
            "  train.py, train.js Training scripts for this run. Run them from this folder.",
            "  evaluation/        Every chart and table as its own PNG file.",
            "                     Top level: loss curve, accuracy or MAE curve, split comparison, feature importance.",
            "                     test/, validation/, train/: confusion matrix and classification report,",
            "                     or actual vs predicted and residual plot for regression.",
            "  history.csv        Loss and metrics for every epoch.",
            "  summary.json       Settings and numeric results.",
            "",
        ].join("\n")
    );

    await generate(zip, `${slug(run.label ?? "run")}-${slug(fileName)}.zip`);
}

function uniquePath(label, fileName, used) {
    const first = `data/${label}/${fileName}`;
    if (!used.has(first)) {
        used.add(first);
        return first;
    }

    const dot = fileName.lastIndexOf(".");
    const stem = dot > 0 ? fileName.slice(0, dot) : fileName;
    const extension = dot > 0 ? fileName.slice(dot) : "";

    let n = 2;
    let path;
    do {
        path = `data/${label}/${stem}-${n++}${extension}`;
    } while (used.has(path));

    used.add(path);
    return path;
}

export async function exportImageRunZip({ run, model, images }) {
    const { default: JSZip } = await import("jszip");
    const { buildImageBundle } = await import("@/utils/image/imageBundle");
    const zip = new JSZip();

    const splitOf = new Array(images.length).fill("");
    if (Array.isArray(run.order) && run.meta?.split) {
        let position = 0;
        for (const name of ["train", "validation", "test"]) {
            for (let k = 0; k < (run.meta.split[name] ?? 0); k++) splitOf[run.order[position++]] = name;
        }
    }

    // Layout matches what train.py and train.js expect: data/<class>/<image>
    const used = new Set();
    const manifest = images.map((item, i) => {
        const path = uniquePath(item.label, item.file.name, used);
        zip.file(path, item.file, { compression: "STORE" });
        return [path.replace(/^data\//, ""), item.label, splitOf[i]];
    });
    zip.file("data/manifest.csv", buildCsv(["path", "class", "split"], manifest));

    if (model) {
        zip.file("model/image-classifier.json", JSON.stringify(await buildImageBundle(model)));
    }

    addCode(zip, {
        generators: IMAGE_GENERATORS,
        code: { ...run, dataset: { ...run.dataset, fileName: "data" } },
    });

    await addReportFiles(zip, run);

    zip.file(
        "README.txt",
        [
            "Neural Network Playground export (image classifier)",
            "====================================================",
            `Folder: ${run.dataset.fileName}`,
            `Classes: ${run.meta.classes.join(", ")}`,
            "",
            "Contents",
            "  data/<class>/...             The images used for training, one folder per class.",
            "  data/manifest.csv            Every image with its class and the split it landed in (train, validation, test).",
            "  model/image-classifier.json  Trained model. Load it on the Test image page.",
            "  train.py, train.js           Training scripts for this run. Run them from this folder.",
            "                               The Node.js script skips WebP files, because tfjs-node cannot decode them.",
            "  evaluation/                  Every chart and table as its own PNG file.",
            "                               Top level: loss curve, accuracy curve, split comparison.",
            "                               test/, validation/, train/: confusion matrix and classification report.",
            "  history.csv                  Loss and accuracy for every epoch.",
            "  summary.json                 Settings and numeric results.",
            "",
        ].join("\n")
    );

    await generate(zip, `image-classifier-${slug(run.dataset.fileName)}.zip`);
}