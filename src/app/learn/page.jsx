"use client";

import React from "react";
import Link from "next/link";

import { focusClass, textLink } from "@/app/learn/component/utils";

import { DefList, Note, P, Section, Sub } from "@/app/learn/component/Layout";
import { CodeBlock, DataTable, InfoCard } from "@/app/learn/component/Data";
import {
    Analogy,
    ChapterNav,
    DeepDive,
    HeroNetwork,
    ReadingProgress,
    Takeaway,
    TryThis,
} from "@/app/learn/component/Engage";

import RegressionLab from "@/app/learn/component/RegressionLab";
import NeuronLab from "@/app/learn/component/NeuronLab";
import GradientLab from "@/app/learn/component/GradientLab";
import TensorLab from "@/app/learn/component/TensorLab";
import ConvLab from "@/app/learn/component/ConvLab";
import SoftmaxLab from "@/app/learn/component/SoftmaxLab";
import ArchitectureLab from "@/app/learn/component/ArchitectureLab";
import CurvesLab from "@/app/learn/component/CurvesLab";
import OptimizerRace from "@/app/learn/component/OptimizerRace";
import LossExplorer from "@/app/learn/component/LossExplorer";
import LossGuide from "@/app/learn/component/LossGuide";

import { OPTIMIZERS, OPT_STYLES } from "@/app/learn/component/optimizers";
import { OUTPUT_MAP } from "@/app/learn/component/losses";
import {
    ACTIVATION_NOTES,
    CNN_ROWS,
    HYPERPARAMETERS,
    METRICS,
    TF_CODE,
    TOC,
    TROUBLE,
} from "@/app/learn/component/content";

export default function MateriPage() {
    return (
        <main className="min-h-screen bg-stone-50 text-stone-900 antialiased">
            <ReadingProgress />

            <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
                <header className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
                    <div>
                        <nav aria-label="Breadcrumb" className="text-xs text-stone-500">
                            <Link href="/" className={"rounded-sm underline-offset-4 hover:text-stone-900 hover:underline " + focusClass}>
                                Neural Network Playground
                            </Link>
                            <span aria-hidden="true"> / </span>
                            <span aria-current="page">Learn</span>
                        </nav>
                        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                            How does AI actually learn? Poke it and find out.
                        </h1>
                        <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-700">
                            Nine short chapters, each with something to drag, click, or break. No theory dump: you see
                            the idea move first, then read the name for it. Use what you learn when you set up the
                            configuration on the training page.
                        </p>
                    </div>
                    <HeroNetwork />
                </header>

                <div className="mt-10 grid gap-x-12 gap-y-6 lg:grid-cols-[13rem_minmax(0,1fr)]">
                    <ChapterNav items={TOC} />

                    <div className="min-w-0">
                        {/* 1 ------------------------------------------------------------ */}
                        <Section
                            id="introduction"
                            chapter={1}
                            minutes={6}
                            title="Introduction to machine learning"
                            intro="Machine learning lets computers find rules from examples, instead of having humans write the rules one by one."
                        >
                            <Analogy>
                                Teaching a child to spot dogs: you show many photos and say &quot;dog&quot; or &quot;not
                                dog&quot;. You never list the rules of a dog. The child works them out from the examples.
                            </Analogy>

                            <Sub title="AI, machine learning, and deep learning">
                                <P>
                                    The three are nested inside each other. Artificial intelligence (AI) is the broad field
                                    of making machines behave intelligently. Machine learning (ML) is its branch that learns
                                    from data. Deep learning is ML that uses neural networks with many layers, and that is
                                    what you train in this playground.
                                </P>
                                <div
                                    role="img"
                                    aria-label="Nested diagram: AI contains machine learning, which contains deep learning"
                                    className="max-w-lg rounded-md border border-stone-400 bg-white p-3"
                                >
                                    <p className="text-sm font-semibold text-stone-900">Artificial intelligence (AI)</p>
                                    <div className="mt-2 rounded-md border border-stone-400 bg-stone-100 p-3">
                                        <p className="text-sm font-semibold text-stone-900">Machine learning</p>
                                        <div className="mt-2 rounded-md border border-orange-700 bg-orange-50 p-3">
                                            <p className="text-sm font-semibold text-stone-900">
                                                Deep learning (neural network)
                                            </p>
                                            <p className="text-xs text-stone-600">What you train in this playground</p>
                                        </div>
                                    </div>
                                </div>
                            </Sub>

                            <Sub title="Traditional programming and machine learning">
                                <div className="grid max-w-3xl gap-4 md:grid-cols-2">
                                    <div className="rounded-md border border-stone-200 bg-white p-4">
                                        <h4 className="text-sm font-semibold text-stone-900">Traditional programming</h4>
                                        <p className="mt-1 text-sm leading-relaxed text-stone-700">
                                            Humans write the <strong>rules</strong>. Rules + input data produce answers.
                                            Works well when the rules are clear, such as calculating tax.
                                        </p>
                                    </div>
                                    <div className="rounded-md border border-orange-700 bg-white p-4">
                                        <h4 className="text-sm font-semibold text-stone-900">Machine learning</h4>
                                        <p className="mt-1 text-sm leading-relaxed text-stone-700">
                                            Humans provide the <strong>data and the answers</strong>. The computer finds
                                            the rules itself, which is called a model. Works well when the rules are hard
                                            to write down, such as telling cats from dogs.
                                        </p>
                                    </div>
                                </div>
                            </Sub>

                            <Sub title="Two kinds of tasks">
                                <DefList
                                    items={[
                                        ["Regression", "Predicting a number, such as a house price or a temperature. Sample dataset: House Prices."],
                                        ["Classification", "Predicting a category, such as pass or fail (2 classes) and cat, dog, bird (many classes). Sample datasets: Student Graduation, Three Groups, and image classification."],
                                    ]}
                                />
                                <P>
                                    Both are supervised learning: the model learns from data that already has answers
                                    (targets). The playground checks the last column of the CSV to decide the task, then
                                    suggests a suitable loss.
                                </P>
                            </Sub>

                            <RegressionLab />
                            <TryThis>
                                Get the error below the &quot;Best MSE&quot; number using only the chart, without pressing
                                &quot;Show best line&quot;. How many drags did it take?
                            </TryThis>
                            <P>
                                What you just did is the core of all machine learning: finding the parameters (here w and
                                b) that make the error as small as possible. A neural network does the same thing, just
                                with thousands of parameters and shapes that do not have to be straight lines.
                            </P>

                            <Takeaway>
                                Machine learning finds the rules from examples, by searching for the numbers that make the
                                error smallest.
                            </Takeaway>
                        </Section>

                        {/* 2 ------------------------------------------------------------ */}
                        <Section
                            id="neuron"
                            chapter={2}
                            minutes={5}
                            title="Neurons and neural networks"
                            intro="A neural network is built from small units called neurons. A single neuron does only a simple calculation; their power comes from their number."
                        >
                            <Analogy>
                                A neuron is a judge with a scorecard: each input gets a weight, the judge adds up the
                                scores, then decides how loudly to react.
                            </Analogy>

                            <Sub title="What does one neuron compute?">
                                <P>
                                    A neuron multiplies each input by its weight, adds everything up along with the bias,
                                    then passes the result (z) through an activation function. These weights and the bias
                                    are what change during training.
                                </P>
                            </Sub>
                            <NeuronLab />
                            <TryThis>
                                Find weights and a bias that make the ReLU output exactly 0 even though both inputs are
                                positive. Then switch to Sigmoid and see what the same numbers give.
                            </TryThis>

                            <Sub title="Why do we need activation functions?">
                                <P>
                                    Without activation, no matter how many layers you stack, the result is still a straight
                                    line. A nonlinear activation lets the network capture curved and complex patterns.
                                </P>
                                <DeepDive title="All six activation functions">
                                    <DefList items={ACTIVATION_NOTES} />
                                </DeepDive>
                            </Sub>

                            <Sub title="The layers of a network">
                                <P>
                                    A network consists of an input layer (one neuron per feature), one or more hidden
                                    layers, and an output layer that gives the answer. The output of one layer becomes the
                                    input of the next. You can try designing one in the{" "}
                                    <a href="#configuration" className={textLink}>
                                        configuration
                                    </a>{" "}
                                    section.
                                </P>
                            </Sub>

                            <Takeaway>
                                One neuron is simple. The power comes from thousands of them, with weights that training
                                adjusts.
                            </Takeaway>
                        </Section>

                        {/* 3 ------------------------------------------------------------ */}
                        <Section
                            id="learning"
                            chapter={3}
                            minutes={4}
                            title="How a model learns"
                            intro="Training is the repetition of a small cycle: guess, measure how wrong it was, then fix it a little."
                        >
                            <Analogy>
                                Walking down a foggy mountain: you cannot see the valley, you only feel the slope under
                                your feet, so you take a small step downhill and repeat.
                            </Analogy>

                            <Sub title="One training cycle">
                                <ol className="max-w-2xl list-decimal space-y-2 pl-5 text-base leading-relaxed text-stone-700">
                                    <li>
                                        <strong className="text-stone-900">Forward pass.</strong> Data flows from the input
                                        to the output and produces a prediction.
                                    </li>
                                    <li>
                                        <strong className="text-stone-900">Compute the loss.</strong> The loss function
                                        measures how far the prediction is from the target.
                                    </li>
                                    <li>
                                        <strong className="text-stone-900">Backpropagation.</strong> The gradient is
                                        computed: the direction and strength of the change to each weight that will lower
                                        the loss.
                                    </li>
                                    <li>
                                        <strong className="text-stone-900">Update the weights.</strong> The optimizer moves
                                        the weights along the gradient, by the learning rate.
                                    </li>
                                </ol>
                                <P>
                                    This cycle repeats batch after batch. One <em>epoch</em> is finished when the whole
                                    training set has been used once. With 800 rows of training data and a batch size of
                                    32, one epoch contains 25 weight updates.
                                </P>
                            </Sub>

                            <GradientLab />
                            <TryThis>
                                Set the learning rate to 1.05 and press Play, then bring it back to 0.1. What changed
                                about how the point moves?
                            </TryThis>
                            <P>
                                A real network has thousands of weights, so its loss valley has thousands of dimensions.
                                The principle is still the same as the single weight above: go down along the slope, with
                                a step size set by the learning rate.
                            </P>

                            <Takeaway>Training is guess, measure the error, nudge the weights, repeat.</Takeaway>
                        </Section>

                        {/* 4 ------------------------------------------------------------ */}
                        <Section
                            id="tensorflow"
                            chapter={4}
                            minutes={4}
                            title="TensorFlow"
                            intro="TensorFlow is a machine learning library from Google that handles matrix and gradient calculations, so you only need to assemble the model."
                        >
                            <Analogy>
                                A calculator that also knows how to work out its own corrections. You only describe the
                                shape of the model, and it does the heavy arithmetic.
                            </Analogy>

                            <Sub title="TensorFlow.js in the browser">
                                <P>
                                    This playground uses TensorFlow.js, the JavaScript version of TensorFlow. Training
                                    runs directly in the browser (using the GPU through WebGL when available), so your CSV
                                    and image data are not sent to a server. The Python version uses Keras with nearly the
                                    same concepts, which is why the playground can generate equivalent Python and Node.js
                                    code.
                                </P>
                                <DefList
                                    items={[
                                        ["Tensor", "A container of multi-dimensional numbers. A scalar is rank 0, a vector rank 1, a matrix rank 2, and a batch of color images rank 4."],
                                        ["Layer", "One stage of computation, such as dense (ordinary neurons), conv2d, or dropout."],
                                        ["Sequential", "A model whose layers are stacked in order from input to output."],
                                        ["compile and fit", "compile chooses the optimizer and loss. fit runs training with the epochs and batch size."],
                                    ]}
                                />
                            </Sub>

                            <TensorLab />
                            <TryThis>
                                Switch to Image and raise the image side from 64 to 128. How much does the memory per batch
                                grow? Is it double?
                            </TryThis>

                            <Sub title="What does the code look like?">
                                <P>
                                    This is roughly what the playground does for the House Prices dataset (3 features, 1 target):
                                </P>
                                <CodeBlock code={TF_CODE} label="Example TensorFlow.js code for a regression model" />
                            </Sub>

                            <Takeaway>
                                A tensor is just a box of numbers, and a model is a stack of layers that transform it.
                            </Takeaway>
                        </Section>

                        {/* 5 ------------------------------------------------------------ */}
                        <Section
                            id="images"
                            chapter={5}
                            minutes={8}
                            title="Image classification"
                            intro="To a computer, an image is just a table of numbers. The model's job is to find patterns in those numbers that separate one class from another."
                        >
                            <Analogy>
                                Reading a picture through a small magnifying glass that you slide over every part, looking
                                for the same edge or corner everywhere.
                            </Analogy>

                            <Sub title="Why not use plain dense layers?">
                                <P>
                                    A 64 × 64 color image contains 12,288 numbers. If every neuron in the first layer is
                                    connected to all of them, a single layer of just 64 neurons already has more than
                                    786,000 weights, and an object that shifts slightly is treated as a completely
                                    different pattern. A Convolutional Neural Network (CNN) solves this with small filters
                                    that are reused across the whole image.
                                </P>
                            </Sub>

                            <Sub title="The flow in this playground">
                                <ol className="max-w-2xl list-decimal space-y-2 pl-5 text-base leading-relaxed text-stone-700">
                                    <li>
                                        You choose a folder with one subfolder per class, for example pets/cats and
                                        pets/dogs. The subfolder names become the class names.
                                    </li>
                                    <li>
                                        Each image is converted to 64 × 64 RGB pixels, and the values 0 to 255 are divided
                                        by 255 to give 0 to 1. Transparent areas become white.
                                    </li>
                                    <li>
                                        Images are shuffled and split 70/15/15 into training, validation, and test sets (if
                                        there are at least 30 images).
                                    </li>
                                    <li>Three convolution and pooling blocks extract features, from simple edges up to shapes.</li>
                                    <li>
                                        Flatten, dropout, and one dense layer combine the features, then softmax outputs the
                                        probability of each class.
                                    </li>
                                    <li>The model is trained with categorical crossentropy and evaluated on the test data.</li>
                                </ol>
                            </Sub>

                            <ConvLab />
                            <TryThis>
                                Draw a diagonal line, then switch between the vertical and horizontal edge filters. Which
                                one lights up more, and why?
                            </TryThis>

                            <Sub title="What each part of a CNN does">
                                <DefList
                                    items={[
                                        ["Convolution", "A set of small (3 × 3) filters slid across the whole image. The filter values are learned through training, not set by hand like the examples above."],
                                        ["Pooling", "Summarizes each 2 × 2 block into its largest value. The image size is halved, computation is lighter, and the model becomes more tolerant of small shifts."],
                                        ["Flatten", "Flattens the feature maps into one long vector so they can enter a dense layer."],
                                        ["Dropout", "During training, some neurons (30%) are switched off at random. This forces the model not to rely on a single path and reduces overfitting."],
                                        ["Dense and softmax", "Dense combines the features. Softmax at the output turns scores into probabilities, one neuron per class."],
                                    ]}
                                />
                            </Sub>

                            <Sub title="Parameter count of the image model">
                                <DeepDive title="See every layer and its parameter count">
                                    <DataTable
                                        caption="CNN layers in the playground and their parameter counts"
                                        head={["Layer", "Output shape", "Parameters"]}
                                        rows={CNN_ROWS}
                                    />
                                </DeepDive>
                                <P>
                                    The total is 285,792 + 65 × k parameters, or 285,922 for two classes. Almost all of them
                                    are in the dense layer, while the three convolution layers have only about 23,000. That
                                    is the efficiency of reusing filters.
                                </P>
                            </Sub>

                            <SoftmaxLab />
                            <TryThis>
                                Make the model 99% sure of the wrong class, then read the loss. Now make it unsure between
                                all three. Which one hurts more?
                            </TryThis>

                            <Sub title="Tips for image data">
                                <DefList
                                    items={[
                                        ["Balance the classes", "If one class has far more images, the model can 'cheat' by always guessing that class. The playground shows a warning in the Data check section."],
                                        ["Variety matters", "Photos with varied backgrounds, angles, and lighting make the model more robust than uniform photos."],
                                        ["Number of images", "The playground needs at least 2 classes and accepts up to 2,000 images. More images per class almost always helps."],
                                        ["Read the validation curve", "Image models overfit very easily. If the validation loss rises, stop training or turn on early stopping."],
                                    ]}
                                />
                            </Sub>

                            <Takeaway>
                                A CNN reuses small filters across the whole image, which is why it needs far fewer weights
                                than dense layers.
                            </Takeaway>
                        </Section>

                        {/* 6 ------------------------------------------------------------ */}
                        <Section
                            id="configuration"
                            chapter={6}
                            minutes={7}
                            title="Training configuration"
                            intro="The settings you choose before training are called hyperparameters. The model does not learn them itself, you choose them."
                        >
                            <Analogy>
                                The dials on an oven: temperature (learning rate), time (epochs), tray size (batch size).
                                The oven does not pick them for you, and the wrong dial ruins the cake.
                            </Analogy>

                            <DeepDive title="Every hyperparameter explained" defaultOpen>
                                <DefList items={HYPERPARAMETERS} />
                            </DeepDive>

                            <Sub title="Designing the architecture">
                                <P>
                                    The architecture determines the model's capacity. Notice how the parameter count jumps
                                    as neurons are added, and compare it with the amount of data you have.
                                </P>
                            </Sub>
                            <ArchitectureLab />
                            <TryThis>
                                Build a network with three hidden layers that still has fewer parameters than rows of
                                data, so the warning turns green.
                            </TryThis>

                            <Sub title="Underfitting, overfitting, and early stopping">
                                <P>
                                    The goal of training is a model that does well on <em>new</em> data, not just on the
                                    training data. That is why the validation loss matters more than the training loss.
                                </P>
                            </Sub>
                            <CurvesLab />
                            <TryThis>
                                Turn on early stopping and find the smallest patience that still stops at a sensible
                                epoch, not too early and not too late.
                            </TryThis>

                            <Sub title="Evaluation metrics">
                                <P>
                                    After training, the model is tested on test data it has never seen. The playground
                                    shows these metrics:
                                </P>
                                <DeepDive title="Accuracy, precision, recall, F1, MAE, RMSE, R²">
                                    <DefList items={METRICS} />
                                </DeepDive>
                            </Sub>

                            <Takeaway>
                                You choose the hyperparameters, and the validation curve tells you whether you chose well.
                            </Takeaway>
                        </Section>

                        {/* 7 ------------------------------------------------------------ */}
                        <Section
                            id="optimizer"
                            chapter={7}
                            minutes={5}
                            title="Optimizers"
                            intro="The gradient only tells you which way is down. The optimizer decides how that gradient is used to move the weights, and this is what makes training differ in speed and stability."
                        >
                            <Analogy>
                                Different hikers going down the same valley: one steps carefully, one carries momentum like
                                a rolling ball, and one adapts the stride to the terrain.
                            </Analogy>

                            <OptimizerRace />
                            <TryThis>
                                Find a learning rate where SGD starts to blow up but Adam still reaches the cross. Then
                                move the starting point and check whether the winner changes.
                            </TryThis>

                            <Sub title="The six optimizers in the playground">
                                <div className="grid gap-4 md:grid-cols-2">
                                    {OPTIMIZERS.map((o, i) => (
                                        <InfoCard key={o.id} item={o} swatch={OPT_STYLES[i]} />
                                    ))}
                                </div>
                                <Note>
                                    Rule of thumb: start with Adam and a learning rate of 0.001. If the results are
                                    unstable or you want to try for better generalization, try SGD with Momentum and a
                                    learning rate of 0.01.
                                </Note>
                            </Sub>

                            <Takeaway>Start with Adam at 0.001, and switch only when the curves tell you to.</Takeaway>
                        </Section>

                        {/* 8 ------------------------------------------------------------ */}
                        <Section
                            id="loss"
                            chapter={8}
                            minutes={6}
                            title="Loss functions"
                            intro="A loss function is a single number that says how wrong the model is. Your choice determines what the model treats as important."
                        >
                            <Analogy>
                                A teacher's grading rubric: it decides which mistakes cost the most points, so it shapes
                                what the student works hardest on.
                            </Analogy>

                            <LossExplorer />
                            <TryThis>
                                Pick MSE, then MAE, and drag the prediction far from the target. Compare how hard each one
                                pushes back.
                            </TryThis>

                            <Sub title="Twelve loss functions">
                                <P>
                                    Choose a loss based on the type of target. The playground detects the type of the
                                    target column and suggests a suitable loss, and warns you if your choice does not match
                                    the data.
                                </P>
                                <LossGuide />
                            </Sub>

                            <Sub title="The loss determines the output layer">
                                <P>
                                    The output layer must match the loss. The playground sets this automatically:
                                </P>
                                <DeepDive title="Output activation and neurons for each loss">
                                    <DataTable
                                        caption="Activation and number of output neurons for each loss"
                                        head={["Loss", "Output activation", "Output neurons"]}
                                        rows={OUTPUT_MAP}
                                    />
                                </DeepDive>
                            </Sub>

                            <Takeaway>The loss defines what &quot;wrong&quot; means, so pick the one that matches your target.</Takeaway>
                        </Section>

                        {/* 9 ------------------------------------------------------------ */}
                        <Section
                            id="tips"
                            chapter={9}
                            minutes={3}
                            title="Troubleshooting"
                            intro="The symptoms that appear most often during training, and the first step to fix each one."
                        >
                            <Analogy>
                                A doctor's checklist: symptom first, then the most likely cause, then the first thing to
                                try.
                            </Analogy>

                            <DeepDive title="Troubleshooting checklist" defaultOpen>
                                <DefList items={TROUBLE} />
                            </DeepDive>

                            <Takeaway>Read the two loss curves first. Most training problems show up there.</Takeaway>

                            <div>
                                <p className="max-w-2xl text-base leading-relaxed text-stone-700">
                                    Now it is time to try it with real data.
                                </p>
                                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                    <Link
                                        href="/training"
                                        className={
                                            "inline-flex h-11 items-center justify-center rounded-md bg-orange-700 px-6 " +
                                            "text-sm font-medium text-white transition-colors hover:bg-orange-800 " +
                                            "active:bg-orange-900 motion-reduce:transition-none " +
                                            focusClass
                                        }
                                    >
                                        Train a CSV model
                                    </Link>
                                    <Link
                                        href="/training/image"
                                        className={
                                            "inline-flex h-11 items-center justify-center rounded-md bg-stone-900 px-6 " +
                                            "text-sm font-medium text-white transition-colors hover:bg-stone-800 " +
                                            "active:bg-stone-950 motion-reduce:transition-none " +
                                            focusClass
                                        }
                                    >
                                        Train an image model
                                    </Link>
                                    <Link
                                        href="/test"
                                        className={
                                            "inline-flex h-11 items-center justify-center rounded-md border border-stone-500 " +
                                            "bg-white px-6 text-sm font-medium text-stone-900 transition-colors " +
                                            "hover:bg-stone-100 motion-reduce:transition-none " +
                                            focusClass
                                        }
                                    >
                                        Test a model
                                    </Link>
                                </div>
                            </div>
                        </Section>
                    </div>
                </div>
            </div>
        </main>
    );
}