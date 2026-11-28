export const TF_CODE = `import * as tf from "@tensorflow/tfjs";

// 1. Build the model: 3 features in, 1 number out (regression)
const model = tf.sequential();
model.add(tf.layers.dense({ units: 16, activation: "relu", inputShape: [3] }));
model.add(tf.layers.dense({ units: 8, activation: "relu" }));
model.add(tf.layers.dense({ units: 1, activation: "linear" }));

// 2. Choose the optimizer and loss
model.compile({
    optimizer: tf.train.adam(0.001),
    loss: "meanSquaredError",
    metrics: ["mae"],
});

// 3. Train
await model.fit(xTrain, yTrain, {
    epochs: 100,
    batchSize: 32,
    validationData: [xVal, yVal],
});

// 4. Predict for one new row
const result = model.predict(tf.tensor2d([[85, 3, 10]]));
result.print();`;

export const ACTIVATION_NOTES = [
    ["ReLU", "max(0, z). Fast to compute and the first choice for hidden layers. The downside is that a neuron that always receives a negative z never activates again."],
    ["Tanh", "Range -1 to 1, centered on zero. Smoother than ReLU, but its gradient shrinks at the ends of the curve so deep layers learn slowly."],
    ["Sigmoid", "Range 0 to 1. Suited to the output of two-class classification. It is rarely chosen for hidden layers because its gradient shrinks quickly."],
    ["Linear", "No change. Used in regression outputs, and also by hinge loss, which needs raw scores."],
    ["Softplus", "A smooth version of ReLU that is always positive. The playground uses it in the output for Poisson loss."],
    ["Softmax", "Turns a set of scores into probabilities that sum to 1. Used in the output of classification with more than two classes."],
];

export const HYPERPARAMETERS = [
    ["Learning rate", "The size of each weight correction step. Too small: learning is very slow. Too large: the loss jumps around or becomes NaN. Start at 0.001 for Adam or 0.01 for SGD, then change it by a factor of 3 to 10."],
    ["Epochs", "How many times the whole training set is seen. Too few leaves the model underfitting, too many makes it memorize. Watch the validation loss curve or turn on early stopping."],
    ["Batch size", "The number of samples before the weights are updated. Small batch: frequent but noisy updates, often helps generalization, slower per epoch. Large batch: smooth and fast per epoch, but uses more memory."],
    ["Seed", "A number that fixes the randomness: the data split and the initial weights. With the same seed, two runs can be compared fairly. Leave it empty for different results each run."],
    ["Data split", "Data is shuffled then split into training, validation, and test sets (70/15/15 if there are at least 30 rows). Validation is used to monitor training. Test data is used only at the end as an estimate of performance on new data."],
    ["Early stopping", "Stops when the validation loss has not improved for 10 epochs in a row. Saves time and reduces overfitting, but needs validation data."],
    ["Layers and neurons", "More layers and neurons mean more capacity, but also more parameters, more data needed, and easier overfitting. Start small, add more if underfitting."],
    ["Activation function", "ReLU to start. Tanh and Sigmoid are smoother but their gradients shrink at the ends of the curve (vanishing gradient)."],
    ["Column handling", "Numeric columns are standardized (mean 0, standard deviation 1). Text columns are converted with One-hot (one 0/1 column per value) or Label (0, 1, 2…). One-hot suits unordered categories, but increases the number of inputs."],
];

export const METRICS = [
    ["Accuracy", "The percentage of correct guesses. It can be misleading when one class dominates the data."],
    ["Precision", "Of everything predicted as class X, how much is truly X."],
    ["Recall", "Of everything that is truly class X, how much was found."],
    ["F1-score", "Precision and recall combined into one number (harmonic mean)."],
    ["MAE and RMSE", "Average error in the units of the target. RMSE punishes large errors more heavily."],
    ["R²", "How much of the target's variation the model explains. 1 is perfect, 0 equals guessing the mean, negative is worse than that."],
];

export const CNN_ROWS = [
    ["Conv 3×3, 16 filters, ReLU", "64×64×3 → 64×64×16", "448"],
    ["Max pooling 2×2", "→ 32×32×16", "0"],
    ["Conv 3×3, 32 filters, ReLU", "→ 32×32×32", "4,640"],
    ["Max pooling 2×2", "→ 16×16×32", "0"],
    ["Conv 3×3, 64 filters, ReLU", "→ 16×16×64", "18,496"],
    ["Max pooling 2×2", "→ 8×8×64", "0"],
    ["Flatten", "→ 4,096", "0"],
    ["Dropout 0.3", "→ 4,096", "0"],
    ["Dense 64, ReLU", "→ 64", "262,208"],
    ["Dense k, Softmax", "→ k classes", "65 × k"],
];

export const TROUBLE = [
    ["Loss becomes NaN or infinity", "The learning rate is too large or there are extreme values in the data. Divide the learning rate by 10, and check numeric columns for extreme values."],
    ["Loss barely goes down", "The learning rate is too small, there are too few epochs, or the model is too small. Raise the learning rate gradually, add epochs, or add neurons."],
    ["Training loss falls, validation loss rises", "Overfitting. Turn on early stopping, shrink the network, reduce epochs, or add data."],
    ["Both losses stay high", "Underfitting. Add network capacity, train longer, or check whether the features are really related to the target."],
    ["High accuracy but the model is useless", "The classes are probably imbalanced. Look at recall and the per-class confusion matrix, not just accuracy."],
    ["Results differ every time you train", "The data split and initial weights are random. Set a seed so comparisons between settings are fair."],
    ["Training fails with a loss message", "The loss does not match the target. Use the loss the playground suggests: MSE for numbers, binary crossentropy for 2 classes, categorical crossentropy for more than 2 classes."],
];

export const TOC = [
    ["introduction", "Introduction to machine learning"],
    ["neuron", "Neurons and neural networks"],
    ["learning", "How a model learns"],
    ["tensorflow", "TensorFlow"],
    ["images", "Image classification"],
    ["configuration", "Training configuration"],
    ["optimizer", "Optimizers"],
    ["loss", "Loss functions"],
    ["tips", "Troubleshooting"],
];
