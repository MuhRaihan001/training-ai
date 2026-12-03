export const EXACT = {
    // ===================== Navigasi & umum =====================
    "About Us": "Tentang Kami",
    "Training": "Pelatihan",
    "Learn how Ai works": "Pelajari cara kerja AI",
    "Run Model": "Jalankan Model",
    "Main navigation": "Navigasi utama",
    "Learn": "Belajar",
    "Neural Network": "Neural Network",
    "(opens in a new tab)": "(terbuka di tab baru)",
    "Reset": "Atur ulang",
    "Remove": "Hapus",
    "Delete": "Hapus",
    "Open": "Buka",
    "Use": "Pakai",
    "Back to Configuration": "Kembali ke Konfigurasi",
    "Back to training": "Kembali ke pelatihan",
    "Back to image training": "Kembali ke pelatihan gambar",
    "Play": "Putar",
    "Pause": "Jeda",
    "Step": "Langkah",
    "Replay": "Putar ulang",
    "Skip": "Lewati",
    "Slow": "Lambat",
    "Normal": "Normal",
    "Fast": "Cepat",
    "One step": "Satu langkah",
    "Random": "Acak",
    "Text": "Teks",
    "Numeric": "Numerik",
    "Settings": "Pengaturan",
    "Configuration": "Konfigurasi",
    "Results": "Hasil",
    "Experiments": "Eksperimen",
    "Images": "Gambar",
    "Image": "Gambar",
    "Folder": "Folder",
    "Network": "Jaringan",
    "Columns": "Kolom",
    "Column": "Kolom",
    "Evaluate": "Evaluasi",
    "Compare": "Bandingkan",
    "Export": "Ekspor",
    "Test": "Uji",
    "Validation": "Validasi",
    "Accuracy": "Akurasi",
    "Breadcrumb": "Remah roti navigasi",
    "Stages": "Tahapan",
    "Needs fixing:": "Perlu diperbaiki:",
    "Dataset error:": "Kesalahan dataset:",
    "Export failed:": "Ekspor gagal:",
    "Good:": "Bagus:",
    "Check:": "Periksa:",
    "Warning:": "Peringatan:",
    "Shape": "Bentuk",
    "Parameters": "Parameter",
    "Layer": "Lapisan",
    "Total": "Total",
    "Output": "Output",
    "Input": "Input",

    // ===================== Beranda =====================
    "Configure models, train models, and test prediction results interactively without any coding.":
        "Atur model, latih model, dan uji hasil prediksi secara interaktif tanpa coding.",
    "Train on your own CSV data for regression and classification, or train an image classifier from a folder of pictures, where each subfolder is one class. Everything runs in your browser.":
        "Latih dengan data CSV milikmu sendiri untuk regresi dan klasifikasi, atau latih pengklasifikasi gambar dari folder berisi gambar, di mana setiap subfolder adalah satu kelas. Semuanya berjalan di browser kamu.",
    "Train on CSV": "Latih dengan CSV",
    "Train on Images": "Latih dengan Gambar",
    "What you can train": "Yang bisa dilatih",
    "Two kinds of data, one workflow. Choose the one that matches what you want the model to predict.":
        "Dua jenis data, satu alur kerja. Pilih yang sesuai dengan apa yang ingin diprediksi model.",
    "Tables (CSV)": "Tabel (CSV)",
    "Upload a spreadsheet exported as CSV. The first row holds the column names and the last column is what the model learns to predict. A number gives you regression and a category gives you classification. The playground detects which one it is and suggests the matching loss function.":
        "Unggah spreadsheet yang diekspor sebagai CSV. Baris pertama berisi nama kolom dan kolom terakhir adalah yang dipelajari model untuk diprediksi. Angka menghasilkan regresi dan kategori menghasilkan klasifikasi. Playground mendeteksi jenisnya dan menyarankan fungsi loss yang sesuai.",
    "Text columns are converted to numbers with one-hot or label encoding. Drop IDs and any other column you do not want the model to use.":
        "Kolom teks diubah menjadi angka dengan one-hot atau label encoding. Buang ID dan kolom lain yang tidak ingin dipakai model.",
    "Up to 6 hidden layers with 1 to 64 neurons each, using ReLU, Tanh, or Sigmoid.":
        "Hingga 6 lapisan tersembunyi dengan 1 sampai 64 neuron masing-masing, memakai ReLU, Tanh, atau Sigmoid.",
    "12 loss functions, 6 optimizers, learning rate, epochs, batch size, a seed for repeatable runs, early stopping, and three presets to start from.":
        "12 fungsi loss, 6 optimizer, learning rate, epoch, ukuran batch, seed agar hasil bisa diulang, early stopping, dan tiga preset untuk memulai.",
    "Sample data": "Data contoh",
    "House prices, student graduation, and three groups, for when you have no dataset yet.":
        "Harga rumah, kelulusan siswa, dan tiga kelompok, untuk saat kamu belum punya dataset.",
    "Pick a folder with one subfolder per class, for example pets/cats and pets/dogs. Every image is resized to 64 by 64 pixels, and a small convolutional network learns to tell the classes apart.":
        "Pilih folder dengan satu subfolder per kelas, misalnya pets/cats dan pets/dogs. Setiap gambar diubah ukurannya menjadi 64 kali 64 piksel, dan jaringan konvolusi kecil belajar membedakan kelas-kelasnya.",
    "JPG, PNG, WebP, BMP, and GIF files, from at least 2 classes and up to 2,000 images in total.":
        "File JPG, PNG, WebP, BMP, dan GIF, dari minimal 2 kelas dan hingga 2.000 gambar secara total.",
    "Three convolution and pooling blocks, a dense layer of 64 neurons, and a softmax output with one neuron per class. The shape is fixed, so you only tune the training settings.":
        "Tiga blok konvolusi dan pooling, satu lapisan dense berisi 64 neuron, dan keluaran softmax dengan satu neuron per kelas. Bentuknya tetap, jadi kamu hanya mengatur pengaturan pelatihan.",
    "Optimizer, learning rate, epochs, batch size, and early stopping.":
        "Optimizer, learning rate, epoch, ukuran batch, dan early stopping.",
    "Data check": "Pemeriksaan data",
    "The class balance is checked before training, so a lopsided folder is flagged early instead of showing up later as odd accuracy.":
        "Keseimbangan kelas diperiksa sebelum pelatihan, sehingga folder yang timpang ditandai lebih awal, bukan muncul belakangan sebagai akurasi yang aneh.",
    "After training": "Setelah pelatihan",
    "Training is only the first half. The rest is understanding what the model learned.":
        "Pelatihan baru separuh perjalanan. Sisanya adalah memahami apa yang dipelajari model.",
    "Rows or images are shuffled and split into training, validation, and test sets (70/15/15 when there are at least 30). You get loss and accuracy charts for every epoch, a confusion matrix with precision, recall, and F1 per class, and written insights about overfitting. Tables also get regression plots and a ranking of which columns matter most.":
        "Baris atau gambar diacak lalu dibagi menjadi set latih, validasi, dan uji (70/15/15 bila ada minimal 30). Kamu mendapat grafik loss dan akurasi untuk setiap epoch, confusion matrix dengan precision, recall, dan F1 per kelas, serta insight tertulis tentang overfitting. Data tabel juga mendapat plot regresi dan peringkat kolom yang paling berpengaruh.",
    "Every table run is saved in your browser, up to the last 10. Change one setting at a time and plot the loss curves of up to 6 runs together.":
        "Setiap percobaan tabel disimpan di browser kamu, hingga 10 terakhir. Ubah satu pengaturan sekali waktu dan gambarkan kurva loss hingga 6 percobaan sekaligus.",
    "Download the trained model as a JSON file, and the equivalent training script in Python or Node.js. Table runs also produce a standalone HTML report you can print.":
        "Unduh model terlatih sebagai file JSON, beserta skrip pelatihan yang setara dalam Python atau Node.js. Percobaan tabel juga menghasilkan laporan HTML mandiri yang bisa dicetak.",
    "Load the model on the test page. For tables, move the sliders and watch the prediction update, or upload a CSV to predict many rows and download the results. For images, add photos and see the five most likely classes for each. In both cases a step-by-step view animates how every layer reaches the decision.":
        "Muat model di halaman uji. Untuk tabel, geser slider dan lihat prediksi berubah, atau unggah CSV untuk memprediksi banyak baris lalu unduh hasilnya. Untuk gambar, tambahkan foto dan lihat lima kelas paling mungkin untuk masing-masing. Pada keduanya, tampilan langkah demi langkah menganimasikan bagaimana setiap lapisan sampai pada keputusan.",
    "Training, evaluation, and testing all run in your browser with TensorFlow.js.":
        "Pelatihan, evaluasi, dan pengujian semuanya berjalan di browser kamu dengan TensorFlow.js.",

    // ===================== About =====================
    "About the project": "Tentang proyek",
    "Our purpose": "Tujuan kami",
    "How it works": "Cara kerja",
    "Built with": "Dibuat dengan",
    "Developer": "Pengembang",
    "An interactive learning environment for understanding neural networks through hands-on experimentation.":
        "Lingkungan belajar interaktif untuk memahami neural network lewat eksperimen langsung.",
    "Neural Network Playground is a place to build, train, and test a neural network without writing code. Upload a dataset, choose the settings, and watch the model learn. Once training is done, load the model, enter new values, and see how the network arrives at a prediction.":
        "Neural Network Playground adalah tempat untuk membangun, melatih, dan menguji neural network tanpa menulis kode. Unggah dataset, pilih pengaturannya, dan saksikan model belajar. Setelah pelatihan selesai, muat model, masukkan nilai baru, dan lihat bagaimana jaringan sampai pada sebuah prediksi.",
    "Understanding machine learning takes more than reading the theory.":
        "Memahami machine learning butuh lebih dari sekadar membaca teori.",
    "Experimenting with a dataset shows how a model is trained, how each setting changes its performance, and how a prediction is produced.":
        "Bereksperimen dengan dataset menunjukkan bagaimana model dilatih, bagaimana setiap pengaturan mengubah performanya, dan bagaimana prediksi dihasilkan.",
    "The playground removes the need to write code, so beginners can spend their time on how the model behaves. It is built for students and for anyone new to neural networks.":
        "Playground ini menghilangkan kebutuhan menulis kode, sehingga pemula bisa fokus pada perilaku model. Dibuat untuk pelajar dan siapa pun yang baru mengenal neural network.",
    "Start Training": "Mulai Pelatihan",
    "Upload a dataset": "Unggah dataset",
    "Add a CSV file as the training data.": "Tambahkan file CSV sebagai data pelatihan.",
    "Configure the model": "Atur model",
    "Set the network and training parameters.": "Atur jaringan dan parameter pelatihan.",
    "Train the model": "Latih model",
    "Run training and read the evaluation results.": "Jalankan pelatihan dan baca hasil evaluasinya.",
    "Test and explore": "Uji dan jelajahi",
    "Load the model, enter new data, and follow how the prediction is made.":
        "Muat model, masukkan data baru, dan ikuti bagaimana prediksi dibuat.",
    "Machine learning framework": "Framework machine learning",
    "Application framework": "Framework aplikasi",
    "Application styling": "Gaya tampilan aplikasi",
    "User interface library": "Library antarmuka pengguna",
    "Neural Network Playground is an independent project developed by Han, with the goal of making machine learning experimentation more accessible to students and beginners.":
        "Neural Network Playground adalah proyek independen yang dikembangkan oleh Han, dengan tujuan membuat eksperimen machine learning lebih mudah diakses oleh pelajar dan pemula.",

    // ===================== Learn: halaman =====================
    "Learn neural networks, from zero to image classification": "Belajar neural network, dari nol sampai klasifikasi gambar",
    "Every concept on this page has a chart you can drag. Change the numbers, see what changes, then use that understanding when you set up the configuration on the training page.":
        "Setiap konsep di halaman ini punya grafik yang bisa kamu geser. Ubah angkanya, lihat apa yang berubah, lalu pakai pemahaman itu saat mengatur konfigurasi di halaman pelatihan.",
    "Table of contents": "Daftar isi",
    "On this page": "Di halaman ini",
    "Introduction to machine learning": "Pengantar machine learning",
    "Neurons and neural networks": "Neuron dan neural network",
    "How a model learns": "Bagaimana model belajar",
    "TensorFlow": "TensorFlow",
    "Image classification": "Klasifikasi gambar",
    "Training configuration": "Konfigurasi pelatihan",
    "Optimizers": "Optimizer",
    "Loss functions": "Fungsi loss",
    "Troubleshooting": "Pemecahan masalah",

    "Machine learning lets computers find rules from examples, instead of having humans write the rules one by one.":
        "Machine learning memungkinkan komputer menemukan aturan dari contoh, alih-alih manusia menulis aturannya satu per satu.",
    "AI, machine learning, and deep learning": "AI, machine learning, dan deep learning",
    "The three are nested inside each other. Artificial intelligence (AI) is the broad field of making machines behave intelligently. Machine learning (ML) is its branch that learns from data. Deep learning is ML that uses neural networks with many layers, and that is what you train in this playground.":
        "Ketiganya saling bersarang. Kecerdasan buatan (AI) adalah bidang luas untuk membuat mesin berperilaku cerdas. Machine learning (ML) adalah cabangnya yang belajar dari data. Deep learning adalah ML yang memakai neural network dengan banyak lapisan, dan itulah yang kamu latih di playground ini.",
    "Nested diagram: AI contains machine learning, which contains deep learning":
        "Diagram bersarang: AI memuat machine learning, yang memuat deep learning",
    "Artificial intelligence (AI)": "Kecerdasan buatan (AI)",
    "Machine learning": "Machine learning",
    "Deep learning (neural network)": "Deep learning (neural network)",
    "What you train in this playground": "Yang kamu latih di playground ini",
    "Traditional programming and machine learning": "Pemrograman tradisional dan machine learning",
    "Traditional programming": "Pemrograman tradisional",
    "Humans write the": "Manusia menulis",
    "rules": "aturan",
    ". Rules + input data produce answers. Works well when the rules are clear, such as calculating tax.":
        ". Aturan + data masukan menghasilkan jawaban. Cocok bila aturannya jelas, seperti menghitung pajak.",
    "Humans provide the": "Manusia menyediakan",
    "data and the answers": "data dan jawabannya",
    ". The computer finds the rules itself, which is called a model. Works well when the rules are hard to write down, such as telling cats from dogs.":
        ". Komputer menemukan aturannya sendiri, yang disebut model. Cocok bila aturannya sulit dituliskan, seperti membedakan kucing dan anjing.",
    "Two kinds of tasks": "Dua jenis tugas",
    "Regression": "Regresi",
    "Predicting a number, such as a house price or a temperature. Sample dataset: House Prices.":
        "Memprediksi angka, seperti harga rumah atau suhu. Dataset contoh: House Prices.",
    "Classification": "Klasifikasi",
    "Predicting a category, such as pass or fail (2 classes) and cat, dog, bird (many classes). Sample datasets: Student Graduation, Three Groups, and image classification.":
        "Memprediksi kategori, seperti lulus atau gagal (2 kelas) dan kucing, anjing, burung (banyak kelas). Dataset contoh: Student Graduation, Three Groups, dan klasifikasi gambar.",
    "Both are supervised learning: the model learns from data that already has answers (targets). The playground checks the last column of the CSV to decide the task, then suggests a suitable loss.":
        "Keduanya adalah supervised learning: model belajar dari data yang sudah punya jawaban (target). Playground memeriksa kolom terakhir CSV untuk menentukan tugasnya, lalu menyarankan loss yang sesuai.",
    "What you just did is the core of all machine learning: finding the parameters (here w and b) that make the error as small as possible. A neural network does the same thing, just with thousands of parameters and shapes that do not have to be straight lines.":
        "Yang baru saja kamu lakukan adalah inti dari seluruh machine learning: mencari parameter (di sini w dan b) yang membuat error sekecil mungkin. Neural network melakukan hal yang sama, hanya dengan ribuan parameter dan bentuk yang tidak harus berupa garis lurus.",

    "A neural network is built from small units called neurons. A single neuron does only a simple calculation; their power comes from their number.":
        "Neural network dibangun dari unit kecil yang disebut neuron. Satu neuron hanya melakukan perhitungan sederhana; kekuatannya datang dari jumlahnya.",
    "What does one neuron compute?": "Apa yang dihitung satu neuron?",
    "A neuron multiplies each input by its weight, adds everything up along with the bias, then passes the result (z) through an activation function. These weights and the bias are what change during training.":
        "Neuron mengalikan setiap input dengan bobotnya, menjumlahkan semuanya bersama bias, lalu meneruskan hasilnya (z) melalui fungsi aktivasi. Bobot dan bias inilah yang berubah selama pelatihan.",
    "Why do we need activation functions?": "Mengapa kita butuh fungsi aktivasi?",
    "Without activation, no matter how many layers you stack, the result is still a straight line. A nonlinear activation lets the network capture curved and complex patterns.":
        "Tanpa aktivasi, sebanyak apa pun lapisan yang ditumpuk, hasilnya tetap garis lurus. Aktivasi nonlinear memungkinkan jaringan menangkap pola yang melengkung dan kompleks.",
    "The layers of a network": "Lapisan-lapisan dalam jaringan",
    "A network consists of an input layer (one neuron per feature), one or more hidden layers, and an output layer that gives the answer. The output of one layer becomes the input of the next. You can try designing one in the":
        "Jaringan terdiri dari lapisan input (satu neuron per fitur), satu atau lebih lapisan tersembunyi, dan lapisan output yang memberi jawaban. Keluaran satu lapisan menjadi masukan lapisan berikutnya. Kamu bisa mencoba merancangnya di bagian",
    "configuration": "konfigurasi",
    "section.": "ini.",

    "Training is the repetition of a small cycle: guess, measure how wrong it was, then fix it a little.":
        "Pelatihan adalah pengulangan satu siklus kecil: menebak, mengukur seberapa salah tebakannya, lalu memperbaikinya sedikit.",
    "One training cycle": "Satu siklus pelatihan",
    "Forward pass.": "Forward pass.",
    "Data flows from the input to the output and produces a prediction.":
        "Data mengalir dari input ke output dan menghasilkan prediksi.",
    "Compute the loss.": "Hitung loss.",
    "The loss function measures how far the prediction is from the target.":
        "Fungsi loss mengukur seberapa jauh prediksi dari target.",
    "Backpropagation.": "Backpropagation.",
    "The gradient is computed: the direction and strength of the change to each weight that will lower the loss.":
        "Gradien dihitung: arah dan kekuatan perubahan pada setiap bobot yang akan menurunkan loss.",
    "Update the weights.": "Perbarui bobot.",
    "The optimizer moves the weights along the gradient, by the learning rate.":
        "Optimizer menggeser bobot mengikuti gradien, sebesar learning rate.",
    "This cycle repeats batch after batch. One": "Siklus ini berulang batch demi batch. Satu",
    "epoch": "epoch",
    "is finished when the whole training set has been used once. With 800 rows of training data and a batch size of 32, one epoch contains 25 weight updates.":
        "selesai ketika seluruh set latih telah dipakai satu kali. Dengan 800 baris data latih dan ukuran batch 32, satu epoch berisi 25 pembaruan bobot.",
    "A real network has thousands of weights, so its loss valley has thousands of dimensions. The principle is still the same as the single weight above: go down along the slope, with a step size set by the learning rate.":
        "Jaringan sungguhan punya ribuan bobot, jadi lembah loss-nya punya ribuan dimensi. Prinsipnya tetap sama dengan satu bobot di atas: turun mengikuti kemiringan, dengan ukuran langkah yang ditentukan learning rate.",

    "TensorFlow is a machine learning library from Google that handles matrix and gradient calculations, so you only need to assemble the model.":
        "TensorFlow adalah library machine learning dari Google yang menangani perhitungan matriks dan gradien, sehingga kamu hanya perlu merakit modelnya.",
    "TensorFlow.js in the browser": "TensorFlow.js di browser",
    "This playground uses TensorFlow.js, the JavaScript version of TensorFlow. Training runs directly in the browser (using the GPU through WebGL when available), so your CSV and image data are not sent to a server. The Python version uses Keras with nearly the same concepts, which is why the playground can generate equivalent Python and Node.js code.":
        "Playground ini memakai TensorFlow.js, versi JavaScript dari TensorFlow. Pelatihan berjalan langsung di browser (memakai GPU lewat WebGL bila tersedia), sehingga data CSV dan gambar kamu tidak dikirim ke server. Versi Python memakai Keras dengan konsep yang hampir sama, itulah sebabnya playground bisa menghasilkan kode Python dan Node.js yang setara.",
    "Tensor": "Tensor",
    "A container of multi-dimensional numbers. A scalar is rank 0, a vector rank 1, a matrix rank 2, and a batch of color images rank 4.":
        "Wadah angka multi-dimensi. Skalar berperingkat 0, vektor 1, matriks 2, dan sekumpulan gambar berwarna berperingkat 4.",
    "One stage of computation, such as dense (ordinary neurons), conv2d, or dropout.":
        "Satu tahap komputasi, seperti dense (neuron biasa), conv2d, atau dropout.",
    "Sequential": "Sequential",
    "A model whose layers are stacked in order from input to output.":
        "Model yang lapisannya ditumpuk berurutan dari input ke output.",
    "compile and fit": "compile dan fit",
    "compile chooses the optimizer and loss. fit runs training with the epochs and batch size.":
        "compile memilih optimizer dan loss. fit menjalankan pelatihan dengan epoch dan ukuran batch.",
    "What does the code look like?": "Seperti apa kodenya?",
    "This is roughly what the playground does for the House Prices dataset (3 features, 1 target):":
        "Kurang lebih inilah yang dilakukan playground untuk dataset House Prices (3 fitur, 1 target):",
    "Example TensorFlow.js code for a regression model": "Contoh kode TensorFlow.js untuk model regresi",

    "To a computer, an image is just a table of numbers. The model's job is to find patterns in those numbers that separate one class from another.":
        "Bagi komputer, gambar hanyalah tabel angka. Tugas model adalah menemukan pola pada angka-angka itu yang memisahkan satu kelas dari kelas lain.",
    "Why not use plain dense layers?": "Mengapa tidak memakai lapisan dense biasa?",
    "A 64 × 64 color image contains 12,288 numbers. If every neuron in the first layer is connected to all of them, a single layer of just 64 neurons already has more than 786,000 weights, and an object that shifts slightly is treated as a completely different pattern. A Convolutional Neural Network (CNN) solves this with small filters that are reused across the whole image.":
        "Gambar berwarna 64 × 64 berisi 12.288 angka. Jika setiap neuron di lapisan pertama terhubung ke semuanya, satu lapisan dengan hanya 64 neuron sudah punya lebih dari 786.000 bobot, dan objek yang bergeser sedikit dianggap sebagai pola yang sama sekali berbeda. Convolutional Neural Network (CNN) mengatasinya dengan filter kecil yang dipakai ulang di seluruh gambar.",
    "The flow in this playground": "Alur di playground ini",
    "You choose a folder with one subfolder per class, for example pets/cats and pets/dogs. The subfolder names become the class names.":
        "Kamu memilih folder dengan satu subfolder per kelas, misalnya pets/cats dan pets/dogs. Nama subfolder menjadi nama kelas.",
    "Each image is converted to 64 × 64 RGB pixels, and the values 0 to 255 are divided by 255 to give 0 to 1. Transparent areas become white.":
        "Setiap gambar diubah menjadi piksel RGB 64 × 64, dan nilai 0 sampai 255 dibagi 255 sehingga menjadi 0 sampai 1. Area transparan menjadi putih.",
    "Images are shuffled and split 70/15/15 into training, validation, and test sets (if there are at least 30 images).":
        "Gambar diacak dan dibagi 70/15/15 menjadi set latih, validasi, dan uji (jika ada minimal 30 gambar).",
    "Three convolution and pooling blocks extract features, from simple edges up to shapes.":
        "Tiga blok konvolusi dan pooling mengekstrak fitur, dari tepi sederhana sampai bentuk.",
    "Flatten, dropout, and one dense layer combine the features, then softmax outputs the probability of each class.":
        "Flatten, dropout, dan satu lapisan dense menggabungkan fitur, lalu softmax menghasilkan probabilitas tiap kelas.",
    "The model is trained with categorical crossentropy and evaluated on the test data.":
        "Model dilatih dengan categorical crossentropy dan dievaluasi pada data uji.",
    "What each part of a CNN does": "Apa yang dilakukan setiap bagian CNN",
    "Convolution": "Konvolusi",
    "A set of small (3 × 3) filters slid across the whole image. The filter values are learned through training, not set by hand like the examples above.":
        "Sekumpulan filter kecil (3 × 3) yang digeser di seluruh gambar. Nilai filter dipelajari lewat pelatihan, bukan diatur manual seperti contoh di atas.",
    "Pooling": "Pooling",
    "Summarizes each 2 × 2 block into its largest value. The image size is halved, computation is lighter, and the model becomes more tolerant of small shifts.":
        "Meringkas setiap blok 2 × 2 menjadi nilai terbesarnya. Ukuran gambar menjadi separuh, komputasi lebih ringan, dan model lebih toleran terhadap pergeseran kecil.",
    "Flatten": "Flatten",
    "Flattens the feature maps into one long vector so they can enter a dense layer.":
        "Meratakan peta fitur menjadi satu vektor panjang agar bisa masuk ke lapisan dense.",
    "Dropout": "Dropout",
    "During training, some neurons (30%) are switched off at random. This forces the model not to rely on a single path and reduces overfitting.":
        "Selama pelatihan, sebagian neuron (30%) dimatikan secara acak. Ini memaksa model tidak bergantung pada satu jalur dan mengurangi overfitting.",
    "Dense and softmax": "Dense dan softmax",
    "Dense combines the features. Softmax at the output turns scores into probabilities, one neuron per class.":
        "Dense menggabungkan fitur. Softmax di output mengubah skor menjadi probabilitas, satu neuron per kelas.",
    "Parameter count of the image model": "Jumlah parameter model gambar",
    "CNN layers in the playground and their parameter counts": "Lapisan CNN di playground dan jumlah parameternya",
    "Output shape": "Bentuk keluaran",
    "Conv 3×3, 16 filters, ReLU": "Konv 3×3, 16 filter, ReLU",
    "Conv 3×3, 32 filters, ReLU": "Konv 3×3, 32 filter, ReLU",
    "Conv 3×3, 64 filters, ReLU": "Konv 3×3, 64 filter, ReLU",
    "Max pooling 2×2": "Max pooling 2×2",
    "Dense 64, ReLU": "Dense 64, ReLU",
    "Dense k, Softmax": "Dense k, Softmax",
    "→ k classes": "→ k kelas",
    "The total is 285,792 + 65 × k parameters, or 285,922 for two classes. Almost all of them are in the dense layer, while the three convolution layers have only about 23,000. That is the efficiency of reusing filters.":
        "Totalnya 285.792 + 65 × k parameter, atau 285.922 untuk dua kelas. Hampir semuanya ada di lapisan dense, sementara tiga lapisan konvolusi hanya sekitar 23.000. Itulah efisiensi dari memakai ulang filter.",
    "Tips for image data": "Tips untuk data gambar",
    "Balance the classes": "Seimbangkan kelas",
    "If one class has far more images, the model can 'cheat' by always guessing that class. The playground shows a warning in the Data check section.":
        "Jika satu kelas punya jauh lebih banyak gambar, model bisa 'curang' dengan selalu menebak kelas itu. Playground menampilkan peringatan di bagian Pemeriksaan data.",
    "Variety matters": "Variasi itu penting",
    "Photos with varied backgrounds, angles, and lighting make the model more robust than uniform photos.":
        "Foto dengan latar, sudut, dan pencahayaan yang beragam membuat model lebih tangguh daripada foto yang seragam.",
    "Number of images": "Jumlah gambar",
    "The playground needs at least 2 classes and accepts up to 2,000 images. More images per class almost always helps.":
        "Playground butuh minimal 2 kelas dan menerima hingga 2.000 gambar. Lebih banyak gambar per kelas hampir selalu membantu.",
    "Read the validation curve": "Baca kurva validasi",
    "Image models overfit very easily. If the validation loss rises, stop training or turn on early stopping.":
        "Model gambar sangat mudah overfitting. Jika loss validasi naik, hentikan pelatihan atau aktifkan early stopping.",

    "The settings you choose before training are called hyperparameters. The model does not learn them itself, you choose them.":
        "Pengaturan yang kamu pilih sebelum pelatihan disebut hyperparameter. Model tidak mempelajarinya sendiri, kamulah yang memilihnya.",
    "Designing the architecture": "Merancang arsitektur",
    "The architecture determines the model's capacity. Notice how the parameter count jumps as neurons are added, and compare it with the amount of data you have.":
        "Arsitektur menentukan kapasitas model. Perhatikan bagaimana jumlah parameter melonjak saat neuron ditambah, lalu bandingkan dengan jumlah data yang kamu punya.",
    "Underfitting, overfitting, and early stopping": "Underfitting, overfitting, dan early stopping",
    "The goal of training is a model that does well on": "Tujuan pelatihan adalah model yang bagus pada data",
    "new": "baru",
    "data, not just on the training data. That is why the validation loss matters more than the training loss.":
        ", bukan hanya pada data latih. Itulah sebabnya loss validasi lebih penting daripada loss latih.",
    "Evaluation metrics": "Metrik evaluasi",
    "After training, the model is tested on test data it has never seen. The metrics the playground displays:":
        "Setelah pelatihan, model diuji pada data uji yang belum pernah dilihatnya. Metrik yang ditampilkan playground:",

    "The gradient only tells you which way is down. The optimizer decides how that gradient is used to move the weights, and this is what makes training differ in speed and stability.":
        "Gradien hanya memberi tahu arah turun. Optimizer yang memutuskan bagaimana gradien itu dipakai untuk menggeser bobot, dan inilah yang membuat pelatihan berbeda dalam kecepatan dan kestabilan.",
    "The six optimizers in the playground": "Enam optimizer di playground",
    "Rule of thumb: start with Adam and a learning rate of 0.001. If the results are unstable or you want to try for better generalization, try SGD with Momentum and a learning rate of 0.01.":
        "Aturan praktis: mulai dengan Adam dan learning rate 0,001. Jika hasilnya tidak stabil atau kamu ingin mencoba generalisasi yang lebih baik, coba SGD dengan Momentum dan learning rate 0,01.",

    "A loss function is a single number that says how wrong the model is. Your choice determines what the model treats as important.":
        "Fungsi loss adalah satu angka yang menyatakan seberapa salah model. Pilihanmu menentukan apa yang dianggap penting oleh model.",
    "Twelve loss functions": "Dua belas fungsi loss",
    "Choose a loss based on the type of target. The playground detects the type of the target column and suggests a suitable loss, and warns you if your choice does not match the data.":
        "Pilih loss berdasarkan jenis target. Playground mendeteksi jenis kolom target dan menyarankan loss yang sesuai, serta memperingatkanmu bila pilihanmu tidak cocok dengan data.",
    "The loss determines the output layer": "Loss menentukan lapisan output",
    "The output layer must match the loss. The playground sets this automatically:":
        "Lapisan output harus sesuai dengan loss. Playground mengaturnya otomatis:",
    "Activation and number of output neurons for each loss": "Aktivasi dan jumlah neuron output untuk setiap loss",
    "Loss": "Loss",
    "Output activation": "Aktivasi output",
    "Output neurons": "Neuron output",
    "number of classes": "jumlah kelas",
    "The symptoms that appear most often during training, and the first step to fix each one.":
        "Gejala yang paling sering muncul saat pelatihan, beserta langkah pertama untuk memperbaikinya.",
    "Now it is time to try it with real data.": "Sekarang saatnya mencoba dengan data sungguhan.",
    "Train a CSV model": "Latih model CSV",
    "Train an image model": "Latih model gambar",
    "Test a model": "Uji sebuah model",

    // ===================== Learn: content.js =====================
    "max(0, z). Fast to compute and the first choice for hidden layers. The downside is that a neuron that always receives a negative z never activates again.":
        "max(0, z). Cepat dihitung dan menjadi pilihan pertama untuk lapisan tersembunyi. Kekurangannya, neuron yang selalu menerima z negatif tidak akan aktif lagi.",
    "Range -1 to 1, centered on zero. Smoother than ReLU, but its gradient shrinks at the ends of the curve so deep layers learn slowly.":
        "Rentang -1 sampai 1, berpusat di nol. Lebih mulus daripada ReLU, tetapi gradiennya mengecil di ujung kurva sehingga lapisan dalam belajar lambat.",
    "Range 0 to 1. Suited to the output of two-class classification. It is rarely chosen for hidden layers because its gradient shrinks quickly.":
        "Rentang 0 sampai 1. Cocok untuk output klasifikasi dua kelas. Jarang dipilih untuk lapisan tersembunyi karena gradiennya cepat mengecil.",
    "Linear": "Linear",
    "No change. Used in regression outputs, and also by hinge loss, which needs raw scores.":
        "Tanpa perubahan. Dipakai pada output regresi, dan juga oleh hinge loss yang membutuhkan skor mentah.",
    "Softplus": "Softplus",
    "A smooth version of ReLU that is always positive. The playground uses it in the output for Poisson loss.":
        "Versi mulus dari ReLU yang selalu positif. Playground memakainya di output untuk loss Poisson.",
    "Softmax": "Softmax",
    "Turns a set of scores into probabilities that sum to 1. Used in the output of classification with more than two classes.":
        "Mengubah sekumpulan skor menjadi probabilitas yang jumlahnya 1. Dipakai pada output klasifikasi dengan lebih dari dua kelas.",

    "Learning rate": "Learning rate",
    "The size of each weight correction step. Too small: learning is very slow. Too large: the loss jumps around or becomes NaN. Start at 0.001 for Adam or 0.01 for SGD, then change it by a factor of 3 to 10.":
        "Ukuran setiap langkah koreksi bobot. Terlalu kecil: belajar sangat lambat. Terlalu besar: loss melompat-lompat atau menjadi NaN. Mulai dari 0,001 untuk Adam atau 0,01 untuk SGD, lalu ubah dengan faktor 3 sampai 10.",
    "Epochs": "Epoch",
    "How many times the whole training set is seen. Too few leaves the model underfitting, too many makes it memorize. Watch the validation loss curve or turn on early stopping.":
        "Berapa kali seluruh set latih dilihat. Terlalu sedikit membuat model underfitting, terlalu banyak membuatnya menghafal. Pantau kurva loss validasi atau aktifkan early stopping.",
    "Batch size": "Ukuran batch",
    "The number of samples before the weights are updated. Small batch: frequent but noisy updates, often helps generalization, slower per epoch. Large batch: smooth and fast per epoch, but uses more memory.":
        "Jumlah sampel sebelum bobot diperbarui. Batch kecil: pembaruan sering tetapi berisik, sering membantu generalisasi, lebih lambat per epoch. Batch besar: mulus dan cepat per epoch, tetapi memakai lebih banyak memori.",
    "Seed": "Seed",
    "A number that fixes the randomness: the data split and the initial weights. With the same seed, two runs can be compared fairly. Leave it empty for different results each run.":
        "Angka yang mengunci keacakan: pembagian data dan bobot awal. Dengan seed yang sama, dua percobaan bisa dibandingkan secara adil. Kosongkan agar hasilnya berbeda setiap percobaan.",
    "Data split": "Pembagian data",
    "Data is shuffled then split into training, validation, and test sets (70/15/15 if there are at least 30 rows). Validation is used to monitor training. Test data is used only at the end as an estimate of performance on new data.":
        "Data diacak lalu dibagi menjadi set latih, validasi, dan uji (70/15/15 bila ada minimal 30 baris). Validasi dipakai untuk memantau pelatihan. Data uji hanya dipakai di akhir sebagai perkiraan performa pada data baru.",
    "Early stopping": "Early stopping",
    "Stops when the validation loss has not improved for 10 epochs in a row. Saves time and reduces overfitting, but needs validation data.":
        "Berhenti saat loss validasi tidak membaik selama 10 epoch berturut-turut. Menghemat waktu dan mengurangi overfitting, tetapi butuh data validasi.",
    "Layers and neurons": "Lapisan dan neuron",
    "More layers and neurons mean more capacity, but also more parameters, more data needed, and easier overfitting. Start small, add more if underfitting.":
        "Lebih banyak lapisan dan neuron berarti kapasitas lebih besar, tetapi juga lebih banyak parameter, butuh lebih banyak data, dan lebih mudah overfitting. Mulai kecil, tambah bila underfitting.",
    "Activation function": "Fungsi aktivasi",
    "ReLU to start. Tanh and Sigmoid are smoother but their gradients shrink at the ends of the curve (vanishing gradient).":
        "Mulai dengan ReLU. Tanh dan Sigmoid lebih mulus tetapi gradiennya mengecil di ujung kurva (vanishing gradient).",
    "Column handling": "Penanganan kolom",
    "Numeric columns are standardized (mean 0, standard deviation 1). Text columns are converted with One-hot (one 0/1 column per value) or Label (0, 1, 2…). One-hot suits unordered categories, but increases the number of inputs.":
        "Kolom numerik distandarisasi (rata-rata 0, simpangan baku 1). Kolom teks diubah dengan One-hot (satu kolom 0/1 per nilai) atau Label (0, 1, 2…). One-hot cocok untuk kategori tanpa urutan, tetapi menambah jumlah input.",

    "The percentage of correct guesses. It can be misleading when one class dominates the data.":
        "Persentase tebakan yang benar. Bisa menyesatkan bila satu kelas mendominasi data.",
    "Precision": "Precision",
    "Of everything predicted as class X, how much is truly X.":
        "Dari semua yang diprediksi sebagai kelas X, berapa yang benar-benar X.",
    "Recall": "Recall",
    "Of everything that is truly class X, how much was found.":
        "Dari semua yang benar-benar kelas X, berapa yang berhasil ditemukan.",
    "F1-score": "F1-score",
    "Precision and recall combined into one number (harmonic mean).":
        "Precision dan recall digabung menjadi satu angka (rata-rata harmonik).",
    "MAE and RMSE": "MAE dan RMSE",
    "Average error in the units of the target. RMSE punishes large errors more heavily.":
        "Rata-rata error dalam satuan target. RMSE menghukum error besar lebih berat.",
    "How much of the target's variation the model explains. 1 is perfect, 0 equals guessing the mean, negative is worse than that.":
        "Seberapa besar variasi target yang dijelaskan model. 1 sempurna, 0 sama dengan menebak rata-rata, negatif lebih buruk dari itu.",

    "Loss becomes NaN or infinity": "Loss menjadi NaN atau tak hingga",
    "The learning rate is too large or there are extreme values in the data. Divide the learning rate by 10, and check numeric columns for extreme values.":
        "Learning rate terlalu besar atau ada nilai ekstrem di data. Bagi learning rate dengan 10, dan periksa kolom numerik dari nilai ekstrem.",
    "Loss barely goes down": "Loss hampir tidak turun",
    "The learning rate is too small, there are too few epochs, or the model is too small. Raise the learning rate gradually, add epochs, or add neurons.":
        "Learning rate terlalu kecil, epoch terlalu sedikit, atau modelnya terlalu kecil. Naikkan learning rate bertahap, tambah epoch, atau tambah neuron.",
    "Training loss falls, validation loss rises": "Loss latih turun, loss validasi naik",
    "Overfitting. Turn on early stopping, shrink the network, reduce epochs, or add data.":
        "Overfitting. Aktifkan early stopping, perkecil jaringan, kurangi epoch, atau tambah data.",
    "Both losses stay high": "Kedua loss tetap tinggi",
    "Underfitting. Add network capacity, train longer, or check whether the features are really related to the target.":
        "Underfitting. Tambah kapasitas jaringan, latih lebih lama, atau periksa apakah fitur benar-benar berhubungan dengan target.",
    "High accuracy but the model is useless": "Akurasi tinggi tetapi model tidak berguna",
    "The classes are probably imbalanced. Look at recall and the per-class confusion matrix, not just accuracy.":
        "Kemungkinan kelasnya tidak seimbang. Lihat recall dan confusion matrix per kelas, bukan hanya akurasi.",
    "Results differ every time you train": "Hasil berbeda setiap kali melatih",
    "The data split and initial weights are random. Set a seed so comparisons between settings are fair.":
        "Pembagian data dan bobot awal bersifat acak. Atur seed agar perbandingan antar pengaturan adil.",
    "Training fails with a loss message": "Pelatihan gagal dengan pesan loss",
    "The loss does not match the target. Use the loss the playground suggests: MSE for numbers, binary crossentropy for 2 classes, categorical crossentropy for more than 2 classes.":
        "Loss tidak cocok dengan target. Pakai loss yang disarankan playground: MSE untuk angka, binary crossentropy untuk 2 kelas, categorical crossentropy untuk lebih dari 2 kelas.",

    // ===================== Learn: lab =====================
    "Find the best line": "Temukan garis terbaik",
    "Click or drag anywhere on the chart and the line will rotate to pass through that point. The sliders do the same thing from the keyboard. The dashed orange lines are each point's error.":
        "Klik atau geser di mana saja pada grafik dan garis akan berputar melewati titik itu. Slider melakukan hal yang sama lewat keyboard. Garis putus-putus oranye adalah error tiap titik.",
    "House size": "Ukuran rumah",
    "Price": "Harga",
    "Slope (w)": "Kemiringan (w)",
    "Intercept (b)": "Intersep (b)",
    "Error (MSE)": "Error (MSE)",
    "Best MSE": "MSE terbaik",
    "Show best line": "Tampilkan garis terbaik",
    "The line is almost as good as it can get. This is what it means for a model to have learned.":
        "Garisnya hampir sebaik yang bisa dicapai. Inilah arti sebuah model telah belajar.",
    "The error is still large. Rotate or move the line until the MSE number drops.":
        "Error masih besar. Putar atau geser garis sampai angka MSE turun.",

    "Compute a single neuron": "Hitung satu neuron",
    "Change the inputs, weights, and bias. You can also drag on the chart: the point moves and the bias adjusts to match.":
        "Ubah input, bobot, dan bias. Kamu juga bisa menggeser pada grafik: titik bergerak dan bias menyesuaikan.",
    "Negative values are clipped to 0. When z is negative, this neuron contributes nothing for that input.":
        "Nilai negatif dipotong menjadi 0. Saat z negatif, neuron ini tidak berkontribusi apa pun untuk input itu.",
    "The output is squeezed into the range 0 to 1. At the ends the curve is nearly flat, so changing z barely changes the output.":
        "Output dipadatkan ke rentang 0 sampai 1. Di ujung-ujungnya kurva hampir datar, jadi mengubah z hampir tidak mengubah output.",
    "Similar to sigmoid, but the range is -1 to 1 and it is centered on zero. Its ends are also flat.":
        "Mirip sigmoid, tetapi rentangnya -1 sampai 1 dan berpusat di nol. Ujung-ujungnya juga datar.",
    "The output equals z. Used in the output layer for regression so predictions can take any value.":
        "Output sama dengan z. Dipakai di lapisan output untuk regresi agar prediksi bisa bernilai apa saja.",
    "Activation function ": "Fungsi aktivasi",
    "z (weighted sum + bias)": "z (jumlah terbobot + bias)",
    "Input x₁": "Input x₁",
    "Input x₂": "Input x₂",
    "Weight w₁": "Bobot w₁",
    "Weight w₂": "Bobot w₂",
    "Bias b": "Bias b",

    "Descending the loss valley": "Menuruni lembah loss",
    "Drag the starting point on the chart, set the learning rate, then press Play. The orange line is the slope (gradient) at the current point.":
        "Geser titik awal pada grafik, atur learning rate, lalu tekan Putar. Garis oranye adalah kemiringan (gradien) di titik saat ini.",
    "Weight value w": "Nilai bobot w",
    "Learning rate (η)": "Learning rate (η)",
    "Starting w": "w awal",
    "Gradient": "Gradien",
    "Factor per step": "Faktor per langkah",
    "exploded": "meledak",
    "Learning rate too large: each step jumps farther from the bottom, so the loss grows and explodes instead.":
        "Learning rate terlalu besar: setiap langkah melompat makin jauh dari dasar, sehingga loss malah membesar dan meledak.",
    "Right at the limit: the point bounces back and forth across the bottom and never goes down.":
        "Tepat di batas: titik memantul bolak-balik melewati dasar dan tidak pernah turun.",
    "Fairly large: the point jumps over the bottom and comes back from the other side. It gets there eventually, but it oscillates.":
        "Cukup besar: titik melompati dasar dan kembali dari sisi lain. Akhirnya sampai, tetapi berosilasi.",
    "A healthy step size: the loss goes down smoothly to the bottom.":
        "Ukuran langkah yang sehat: loss turun mulus sampai dasar.",
    "Too small: the direction is right but it is very slow. It would take many more epochs.":
        "Terlalu kecil: arahnya benar tetapi sangat lambat. Butuh jauh lebih banyak epoch.",
    "Formula for each step: new w = w − η × gradient. Here loss = (w − 2)², so the gradient is 2(w − 2) and each step multiplies the distance to the bottom by (1 − 2η).":
        "Rumus tiap langkah: w baru = w − η × gradien. Di sini loss = (w − 2)², jadi gradiennya 2(w − 2) dan setiap langkah mengalikan jarak ke dasar dengan (1 − 2η).",

    "How big is one batch of data?": "Seberapa besar satu batch data?",
    "Data enters the model as a tensor. Change the sizes and see the shape and memory required.":
        "Data masuk ke model sebagai tensor. Ubah ukurannya dan lihat bentuk serta memori yang dibutuhkan.",
    "Data type": "Jenis data",
    "CSV table": "Tabel CSV",
    "Number of features": "Jumlah fitur",
    "Image side (pixels)": "Sisi gambar (piksel)",
    "Color (3 RGB channels). Turn off for grayscale (1 channel).":
        "Berwarna (3 kanal RGB). Matikan untuk grayscale (1 kanal).",
    "Rank (dimensions)": "Peringkat (dimensi)",
    "Total numbers": "Total angka",
    "float32 memory": "Memori float32",
    "Per sample": "Per sampel",
    "2 (matrix)": "2 (matriks)",
    "4 (4D tensor)": "4 (tensor 4D)",
    "The order is [batch, height, width, channels]. This playground uses 64 × 64 × 3, which is 12,288 numbers per image.":
        "Urutannya adalah [batch, tinggi, lebar, kanal]. Playground ini memakai 64 × 64 × 3, yaitu 12.288 angka per gambar.",
    "The order is [batch, features]. Each CSV row becomes one feature vector after text is converted into numbers.":
        "Urutannya adalah [batch, fitur]. Setiap baris CSV menjadi satu vektor fitur setelah teks diubah menjadi angka.",

    "Pixel images and convolution filters": "Gambar piksel dan filter konvolusi",
    "Draw in the left box by clicking or dragging (click a black pixel to erase it). Then hover over the result boxes to see which part of the image the filter reads.":
        "Gambar di kotak kiri dengan klik atau geser (klik piksel hitam untuk menghapusnya). Lalu arahkan kursor ke kotak hasil untuk melihat bagian gambar yang dibaca filter.",
    "Example images": "Gambar contoh",
    "Filter": "Filter",
    "Square": "Persegi",
    "Vertical line": "Garis vertikal",
    "Horizontal line": "Garis horizontal",
    "Diagonal": "Diagonal",
    "Empty": "Kosong",
    "Vertical edge detection": "Deteksi tepi vertikal",
    "Horizontal edge detection": "Deteksi tepi horizontal",
    "Smooth (blur)": "Haluskan (blur)",
    "Gives a large value where the color changes from left to right, which is a vertical edge.":
        "Memberi nilai besar di tempat warna berubah dari kiri ke kanan, yaitu tepi vertikal.",
    "Gives a large value where the color changes from top to bottom, which is a horizontal edge.":
        "Memberi nilai besar di tempat warna berubah dari atas ke bawah, yaitu tepi horizontal.",
    "Each result is the average of the 9 surrounding pixels, so the image becomes softer.":
        "Setiap hasil adalah rata-rata dari 9 piksel di sekitarnya, sehingga gambar menjadi lebih lembut.",
    "8 by 8 pixel input image that can be drawn on": "Gambar input 8 kali 8 piksel yang bisa digambar",
    "3 by 3 max pooling result": "Hasil max pooling 3 kali 3",
    "Input image (8 × 8)": "Gambar input (8 × 8)",
    "Feature map (6 × 6)": "Peta fitur (6 × 6)",
    "After max pooling (3 × 3)": "Setelah max pooling (3 × 3)",
    "3 × 3 filter values": "Nilai filter 3 × 3",
    "The filter slides across the whole image. At each position, 9 pixels are multiplied by the 9 filter numbers and summed. Orange means the pattern was found, dark gray means the value is negative. ReLU discards negative values, and max pooling takes the largest value in each 2 × 2 block so the size shrinks.":
        "Filter bergeser di seluruh gambar. Di setiap posisi, 9 piksel dikalikan dengan 9 angka filter lalu dijumlahkan. Oranye berarti pola ditemukan, abu-abu gelap berarti nilainya negatif. ReLU membuang nilai negatif, dan max pooling mengambil nilai terbesar di tiap blok 2 × 2 sehingga ukurannya menyusut.",

    "From raw scores to probabilities": "Dari skor mentah ke probabilitas",
    "The last layer outputs one raw score (logit) per class. Softmax turns them into probabilities that add up to 100%.":
        "Lapisan terakhir mengeluarkan satu skor mentah (logit) per kelas. Softmax mengubahnya menjadi probabilitas yang jumlahnya 100%.",
    "This image is actually a:": "Gambar ini sebenarnya adalah:",
    "True class": "Kelas sebenarnya",
    "(true class)": "(kelas sebenarnya)",
    "Cat": "Kucing",
    "Dog": "Anjing",
    "Bird": "Burung",
    "Cat score": "Skor Kucing",
    "Dog score": "Skor Anjing",
    "Bird score": "Skor Burung",
    "Model prediction": "Prediksi model",
    "Loss = −ln(correct p)": "Loss = −ln(p benar)",
    "Correct and confident: the loss is close to 0.": "Benar dan yakin: loss mendekati 0.",
    "The guess is correct, but the probability is not high yet, so the loss is still noticeable.":
        "Tebakannya benar, tetapi probabilitasnya belum tinggi, jadi loss masih terasa.",
    "Wrong guess. The more confident the model is in the wrong answer, the larger the loss and the stronger the correction.":
        "Tebakan salah. Semakin yakin model pada jawaban yang salah, semakin besar loss dan semakin kuat koreksinya.",

    "Design a network and count its parameters": "Rancang jaringan dan hitung parameternya",
    "Set the number of inputs, hidden layers, and neurons. Parameters are all the weights and biases that must be learned.":
        "Atur jumlah input, lapisan tersembunyi, dan neuron. Parameter adalah semua bobot dan bias yang harus dipelajari.",
    "Number of inputs (features)": "Jumlah input (fitur)",
    "Add layer": "Tambah lapisan",
    "Output neurons (number of classes)": "Neuron output (jumlah kelas)",
    "Number of training rows": "Jumlah baris latih",
    "Number of parameters in each layer": "Jumlah parameter di setiap lapisan",
    "Parameters in one layer = (number of inputs to that layer + 1 bias) × its number of neurons.":
        "Parameter dalam satu lapisan = (jumlah input ke lapisan itu + 1 bias) × jumlah neuronnya.",

    "When should training stop?": "Kapan pelatihan harus berhenti?",
    "Drag the epoch line on the chart. Turn on early stopping to see training stop automatically. These curves are an illustration for learning, not the result of real training.":
        "Geser garis epoch pada grafik. Aktifkan early stopping untuk melihat pelatihan berhenti otomatis. Kurva ini hanya ilustrasi untuk belajar, bukan hasil pelatihan sungguhan.",
    "Epoch": "Epoch",
    "Training loss": "Loss latih",
    "Validation loss": "Loss validasi",
    "Early stopping ": "Early stopping",
    "Patience": "Patience",
    "Epochs run": "Epoch dijalankan",
    "Gap": "Selisih",
    "Underfitting: both losses are still high, the model has not captured the pattern yet. Keep training.":
        "Underfitting: kedua loss masih tinggi, model belum menangkap polanya. Lanjutkan pelatihan.",
    "A good point: the validation loss is near its lowest and the gap to the training loss is still small.":
        "Titik yang bagus: loss validasi mendekati yang terendah dan selisihnya dengan loss latih masih kecil.",
    "Overfitting: the training loss keeps falling, but the validation loss rises. The model is starting to memorize the training data.":
        "Overfitting: loss latih terus turun, tetapi loss validasi naik. Model mulai menghafal data latih.",

    "Optimizer race": "Balapan optimizer",
    "All optimizers start from the same point and head toward the bottom of the valley (the cross mark). The valley is deliberately long and narrow. Click or drag on the chart to move the starting point, then press Play.":
        "Semua optimizer mulai dari titik yang sama dan menuju dasar lembah (tanda silang). Lembahnya sengaja dibuat panjang dan sempit. Klik atau geser pada grafik untuk memindahkan titik awal, lalu tekan Putar.",
    "Weight 1": "Bobot 1",
    "Weight 2": "Bobot 2",
    "Contour map of an elliptical loss valley with the paths of six optimizers from the same starting point.":
        "Peta kontur lembah loss berbentuk elips dengan lintasan enam optimizer dari titik awal yang sama.",
    "Starting point, weight 1": "Titik awal, bobot 1",
    "Starting point, weight 2": "Titik awal, bobot 2",
    "The number on the right is the loss at the current step. The loss function is 0.1·x² + 2·y², so the y axis is much steeper than x. Adadelta uses ε = 0.001 in this simulation so its motion is visible. Try raising the learning rate to 0.5 or more to see SGD start to become unstable.":
        "Angka di kanan adalah loss pada langkah saat ini. Fungsi loss-nya 0,1·x² + 2·y², jadi sumbu y jauh lebih curam daripada x. Adadelta memakai ε = 0,001 pada simulasi ini agar geraknya terlihat. Coba naikkan learning rate ke 0,5 atau lebih untuk melihat SGD mulai tidak stabil.",

    "Compare the shapes of loss functions": "Bandingkan bentuk fungsi loss",
    "Choose a loss, then drag the point on the chart or use the slider. The height of the curve is the loss, and the orange arrow shows the direction of the optimizer's push.":
        "Pilih loss, lalu geser titik pada grafik atau pakai slider. Tinggi kurva adalah loss, dan panah oranye menunjukkan arah dorongan optimizer.",
    "Loss function": "Fungsi loss",
    "Prediction": "Prediksi",
    "Prediction (must be positive)": "Prediksi (harus positif)",
    "Model's probability of class 1": "Probabilitas model untuk kelas 1",
    "Model score (s)": "Skor model (s)",
    "True target value": "Nilai target sebenarnya",
    "Model prediction ": "Prediksi model",
    "Probability p": "Probabilitas p",
    "Score s": "Skor s",
    "Negative gradient: increasing this value lowers the loss, so the optimizer will push it to the right.":
        "Gradien negatif: menaikkan nilai ini menurunkan loss, jadi optimizer akan mendorongnya ke kanan.",
    "Positive gradient: decreasing this value lowers the loss, so the optimizer will push it to the left.":
        "Gradien positif: menurunkan nilai ini menurunkan loss, jadi optimizer akan mendorongnya ke kiri.",
    "The gradient is almost zero: there is no push. This is the bottom of the curve, or a flat section such as hinge once the margin is satisfied.":
        "Gradien hampir nol: tidak ada dorongan. Ini adalah dasar kurva, atau bagian datar seperti pada hinge setelah margin terpenuhi.",
    "The difference is squared: being twice as far off means a loss 4 times larger. A single outlier can dominate.":
        "Selisihnya dikuadratkan: dua kali lebih meleset berarti loss 4 kali lebih besar. Satu outlier saja bisa mendominasi.",
    "The gradient is always ±1, so outliers do not dominate. But the push does not shrink as you get close to the bottom.":
        "Gradiennya selalu ±1, jadi outlier tidak mendominasi. Namun dorongannya tidak mengecil saat mendekati dasar.",
    "Error as a percentage of the true value. It is asymmetric: predicting too low caps out at 100%, while predicting too high is unbounded.":
        "Error sebagai persentase dari nilai sebenarnya. Sifatnya asimetris: prediksi terlalu rendah maksimal 100%, sedangkan terlalu tinggi tak terbatas.",
    "Uses ln(1 + value), so what is measured is the relative difference. Missing by 2 on a target of 3 feels bigger than missing by 2 on a target of 300.":
        "Memakai ln(1 + nilai), jadi yang diukur adalah selisih relatif. Meleset 2 pada target 3 terasa lebih besar daripada meleset 2 pada target 300.",
    "For count data. The bottom of the curve stays at prediction equals target, but predicting too low is punished more sharply than predicting too high.":
        "Untuk data cacah. Dasar kurva tetap di prediksi sama dengan target, tetapi prediksi terlalu rendah dihukum lebih tajam daripada terlalu tinggi.",
    "The loss shoots up when the model is confident but wrong. That is why crossentropy gives a strong correction to confident mistakes.":
        "Loss melonjak saat model yakin tetapi salah. Itulah sebabnya crossentropy memberi koreksi kuat pada kesalahan yang diyakini.",
    "The loss is zero as soon as y·s ≥ 1. Samples that are already correct and confident no longer draw the model's attention.":
        "Loss menjadi nol begitu y·s ≥ 1. Sampel yang sudah benar dan yakin tidak lagi menarik perhatian model.",
    "Like hinge but squared: the curve is smooth and large violations are punished harder.":
        "Seperti hinge tetapi dikuadratkan: kurvanya mulus dan pelanggaran besar dihukum lebih keras.",
    "Loss group": "Kelompok loss",
    "Regression (5)": "Regresi (5)",
    "Classification (6)": "Klasifikasi (6)",
    "Other (1)": "Lainnya (1)",

    // Kartu optimizer & loss
    "Pros": "Kelebihan",
    "Cons": "Kekurangan",
    "Best for": "Terbaik untuk",
    "The most basic step: move against the gradient by the learning rate times the gradient.":
        "Langkah paling dasar: bergerak berlawanan dengan gradien sebesar learning rate dikali gradien.",
    "Simple, memory-efficient, and when well tuned it often produces models that generalize well.":
        "Sederhana, hemat memori, dan bila disetel dengan baik sering menghasilkan model yang generalisasinya bagus.",
    "Slow in narrow, elongated valleys, zig-zags, and is very sensitive to the learning rate.":
        "Lambat di lembah sempit memanjang, bergerak zig-zag, dan sangat sensitif terhadap learning rate.",
    "A baseline, and large datasets where you want to tune the learning rate carefully.":
        "Sebagai pembanding dasar, dan dataset besar di mana kamu ingin menyetel learning rate dengan hati-hati.",
    "SGD with Momentum": "SGD dengan Momentum",
    "Keeps a velocity from previous steps, like a rolling ball that carries momentum.":
        "Menyimpan kecepatan dari langkah-langkah sebelumnya, seperti bola menggelinding yang membawa momentum.",
    "Faster in elongated valleys and dampens zig-zagging because consistent directions reinforce each other.":
        "Lebih cepat di lembah memanjang dan meredam zig-zag karena arah yang konsisten saling menguatkan.",
    "Can overshoot the bottom and swing back. In this playground the momentum factor is fixed at 0.9.":
        "Bisa melewati dasar lalu berayun kembali. Di playground ini faktor momentum dikunci pada 0,9.",
    "When SGD feels slow or oscillates, and you want to stay with a simple optimizer.":
        "Saat SGD terasa lambat atau berosilasi, dan kamu ingin tetap memakai optimizer sederhana.",
    "Divides the gradient by a moving average of recent gradient magnitudes, so each parameter gets its own step size.":
        "Membagi gradien dengan rata-rata bergerak dari besaran gradien terbaru, sehingga setiap parameter punya ukuran langkah sendiri.",
    "Adaptive per-parameter steps, good when gradient scales differ widely between parameters or are unstable.":
        "Langkah adaptif per parameter, bagus bila skala gradien sangat berbeda antar parameter atau tidak stabil.",
    "No bias correction at the start and the learning rate still needs tuning. Sometimes jitters near the bottom.":
        "Tanpa koreksi bias di awal dan learning rate tetap perlu disetel. Kadang bergetar di dekat dasar.",
    "Data with noisy gradients or features on varied scales.":
        "Data dengan gradien berisik atau fitur dengan skala beragam.",
    "m ← momentum of g; s ← average of g²; w ← w − η·m̂ / (√ŝ + ε)":
        "m ← momentum dari g; s ← rata-rata g²; w ← w − η·m̂ / (√ŝ + ε)",
    "Combines momentum (direction) with RMSprop (step scale) plus bias correction early in training.":
        "Menggabungkan momentum (arah) dengan RMSprop (skala langkah) ditambah koreksi bias di awal pelatihan.",
    "A safe first choice: converges quickly and is relatively forgiving about the learning rate.":
        "Pilihan pertama yang aman: cepat konvergen dan relatif toleran terhadap nilai learning rate.",
    "Twice the memory. In some cases it generalizes slightly worse than well-tuned SGD with momentum.":
        "Memakai memori dua kali lipat. Pada beberapa kasus generalisasinya sedikit lebih buruk daripada SGD dengan momentum yang disetel baik.",
    "The default for almost every case, including the convolutional networks in this playground.":
        "Default untuk hampir semua kasus, termasuk jaringan konvolusi di playground ini.",
    "Accumulates the squares of all gradients since the start, so parameters that change often get smaller and smaller steps.":
        "Mengakumulasi kuadrat semua gradien sejak awal, sehingga parameter yang sering berubah mendapat langkah yang makin kecil.",
    "Very well suited to sparse features, because rarely active parameters still get large steps.":
        "Sangat cocok untuk fitur jarang (sparse), karena parameter yang jarang aktif tetap mendapat langkah besar.",
    "The accumulator only grows, so the effective learning rate keeps shrinking and training can stall too early.":
        "Akumulatornya hanya bertambah, jadi learning rate efektif terus mengecil dan pelatihan bisa macet terlalu dini.",
    "Sparse data such as text. For long training runs, choose another optimizer.":
        "Data sparse seperti teks. Untuk pelatihan yang panjang, pilih optimizer lain.",
    "step ← g·√(avg Δw² + ε) / √(avg g² + ε)": "langkah ← g·√(rata² Δw² + ε) / √(rata² g² + ε)",
    "An improvement on Adagrad: uses a moving-average window and matches the step units to previous steps.":
        "Perbaikan dari Adagrad: memakai jendela rata-rata bergerak dan menyamakan satuan langkah dengan langkah sebelumnya.",
    "Does not make the learning rate shrink forever, and at first it depends less on the learning rate value.":
        "Tidak membuat learning rate mengecil selamanya, dan pada awalnya kurang bergantung pada nilai learning rate.",
    "Often feels slow, especially with a small learning rate. Rarely used compared to Adam.":
        "Sering terasa lambat, terutama dengan learning rate kecil. Jarang dipakai dibanding Adam.",
    "If you want to depend less on the learning rate, with an initial value around 1.":
        "Bila ingin lebih sedikit bergantung pada learning rate, dengan nilai awal sekitar 1.",

    "mean of (y − ŷ)²": "rata-rata dari (y − ŷ)²",
    "mean of |y − ŷ|": "rata-rata dari |y − ŷ|",
    "mean of |y − ŷ| / |y| × 100": "rata-rata dari |y − ŷ| / |y| × 100",
    "mean of (ln(1+y) − ln(1+ŷ))²": "rata-rata dari (ln(1+y) − ln(1+ŷ))²",
    "mean of (ŷ − y·ln ŷ)": "rata-rata dari (ŷ − y·ln ŷ)",
    "The average of the squared differences between target and prediction.":
        "Rata-rata dari kuadrat selisih antara target dan prediksi.",
    "Smooth and easy to optimize. The gradient shrinks near the bottom so steps are gentle.":
        "Mulus dan mudah dioptimalkan. Gradien mengecil di dekat dasar sehingga langkahnya halus.",
    "Very sensitive to outliers, and its units are squared too, which makes it hard to read directly.":
        "Sangat sensitif terhadap outlier, dan satuannya ikut dikuadratkan sehingga sulit dibaca langsung.",
    "The default choice for regression.": "Pilihan default untuk regresi.",
    "The average of the absolute differences.": "Rata-rata dari selisih mutlak.",
    "More robust to outliers, and its units match the target so it is easy to read.":
        "Lebih tahan terhadap outlier, dan satuannya sama dengan target sehingga mudah dibaca.",
    "Constant gradient, so it is less smooth near the bottom and needs a smaller learning rate at the end.":
        "Gradien konstan, jadi kurang mulus di dekat dasar dan butuh learning rate lebih kecil di akhir.",
    "Data with outliers where you do not want the outliers to dominate.":
        "Data dengan outlier yang tidak ingin kamu biarkan mendominasi.",
    "Error expressed as a percentage of the true value.": "Error yang dinyatakan sebagai persentase dari nilai sebenarnya.",
    "Easy to understand and to compare across scales, for example being off by 8%.":
        "Mudah dipahami dan dibandingkan antar skala, misalnya meleset 8%.",
    "Blows up when the target is near 0 and punishes predictions that are too high more than too low.":
        "Meledak saat target mendekati 0 dan menghukum prediksi yang terlalu tinggi lebih berat daripada yang terlalu rendah.",
    "Targets that are always far from zero and where you care about relative differences.":
        "Target yang selalu jauh dari nol dan di mana selisih relatif yang kamu pedulikan.",
    "MSE on values that have been log-transformed.": "MSE pada nilai yang telah ditransformasi log.",
    "Focuses on relative differences, suited to targets with a very wide range such as prices or populations.":
        "Berfokus pada selisih relatif, cocok untuk target dengan rentang sangat lebar seperti harga atau populasi.",
    "Targets and predictions cannot be negative, and predictions that are too low are punished more heavily.":
        "Target dan prediksi tidak boleh negatif, dan prediksi yang terlalu rendah dihukum lebih berat.",
    "Positive targets whose values can differ by orders of magnitude.":
        "Target positif yang nilainya bisa berbeda berorde-orde besarnya.",
    "Derived from the Poisson distribution for count data.": "Diturunkan dari distribusi Poisson untuk data cacah.",
    "Appropriate for event counts such as visits per day or number of claims.":
        "Tepat untuk hitungan kejadian seperti kunjungan per hari atau jumlah klaim.",
    "The target must be ≥ 0 and predictions must be positive (the playground uses a softplus output). Less suitable for ordinary continuous data.":
        "Target harus ≥ 0 dan prediksi harus positif (playground memakai output softplus). Kurang cocok untuk data kontinu biasa.",
    "Targets that are whole numbers from counting.": "Target berupa bilangan bulat hasil menghitung.",
    "−[y·ln p + (1−y)·ln(1−p)]": "−[y·ln p + (1−y)·ln(1−p)]",
    "Measures how far the probability of class 1 is from the true label (0 or 1). The output uses sigmoid.":
        "Mengukur seberapa jauh probabilitas kelas 1 dari label sebenarnya (0 atau 1). Outputnya memakai sigmoid.",
    "The standard for two classes. Produces a strong gradient when the model is confidently wrong.":
        "Standar untuk dua kelas. Menghasilkan gradien kuat saat model yakin tetapi salah.",
    "Sensitive to wrong labels, because the penalty rises sharply for confident misses.":
        "Sensitif terhadap label yang salah, karena hukumannya naik tajam untuk kesalahan yang diyakini.",
    "Two-class classification.": "Klasifikasi dua kelas.",
    "The multiclass version: labels are one-hot, the output is softmax, and only the probability of the correct class counts.":
        "Versi multikelas: label berupa one-hot, outputnya softmax, dan hanya probabilitas kelas yang benar yang dihitung.",
    "The standard for multiclass, including image classification in this playground.":
        "Standar untuk multikelas, termasuk klasifikasi gambar di playground ini.",
    "One-hot labels take up memory when there are very many classes, and it only supports one correct label per sample.":
        "Label one-hot memakan memori bila kelasnya sangat banyak, dan hanya mendukung satu label benar per sampel.",
    "Three or more classes.": "Tiga kelas atau lebih.",
    "The same calculation as categorical, but labels are class index numbers (0, 1, 2…) with no one-hot encoding.":
        "Perhitungan yang sama dengan categorical, tetapi label berupa nomor indeks kelas (0, 1, 2…) tanpa one-hot encoding.",
    "Memory-efficient for many classes.": "Hemat memori untuk banyak kelas.",
    "Learning results are the same as categorical. The only difference is how labels are stored.":
        "Hasil belajarnya sama dengan categorical. Satu-satunya beda adalah cara label disimpan.",
    "Many classes and labels that are already indices.": "Banyak kelas dan label yang sudah berupa indeks.",
    "Measures the difference between two probability distributions: the target and the prediction.":
        "Mengukur perbedaan antara dua distribusi probabilitas: target dan prediksi.",
    "Useful when the target is a distribution (soft labels) rather than one definite class.":
        "Berguna bila targetnya berupa distribusi (soft label), bukan satu kelas pasti.",
    "With one-hot labels the result is equivalent to crossentropy, so it gives no extra benefit. It is asymmetric.":
        "Dengan label one-hot hasilnya setara crossentropy, jadi tidak memberi manfaat tambahan. Sifatnya asimetris.",
    "Targets that are probability distributions.": "Target berupa distribusi probabilitas.",
    "Like an SVM: only samples that are still near or past the decision boundary are penalized.":
        "Seperti SVM: hanya sampel yang masih dekat atau melewati batas keputusan yang dihukum.",
    "Focuses on hard samples around the boundary. Samples that are already correct and confident are ignored.":
        "Berfokus pada sampel sulit di sekitar batas. Sampel yang sudah benar dan yakin diabaikan.",
    "Does not produce probabilities and is not smooth right at the margin point.":
        "Tidak menghasilkan probabilitas dan tidak mulus tepat di titik margin.",
    "Two classes when a firm separating boundary matters more than probabilities.":
        "Dua kelas ketika batas pemisah yang tegas lebih penting daripada probabilitas.",
    "Hinge, squared.": "Hinge, dikuadratkan.",
    "The curve is smooth, and large violations are punished harder.":
        "Kurvanya mulus, dan pelanggaran besar dihukum lebih keras.",
    "More sensitive to outliers than hinge, and also has no probabilities.":
        "Lebih sensitif terhadap outlier daripada hinge, dan juga tanpa probabilitas.",
    "A replacement for hinge when you want a smoother gradient.":
        "Pengganti hinge bila kamu menginginkan gradien yang lebih mulus.",
    "Compares the direction of two vectors and ignores their length.":
        "Membandingkan arah dua vektor dan mengabaikan panjangnya.",
    "Suited to embeddings and similarity, where direction matters more than magnitude.":
        "Cocok untuk embedding dan kemiripan, di mana arah lebih penting daripada besarnya.",
    "Needs a target with more than one dimension. With the single target column in this playground, training will fail.":
        "Butuh target dengan lebih dari satu dimensi. Dengan satu kolom target di playground ini, pelatihan akan gagal.",
    "Vector comparison, not ordinary classification or regression.":
        "Perbandingan vektor, bukan klasifikasi atau regresi biasa.",

    // ===================== Halaman uji (CSV) =====================
    "Test Model": "Uji Model",
    "Load a trained model, then move the sliders to see how the prediction changes.":
        "Muat model terlatih, lalu geser slider untuk melihat bagaimana prediksi berubah.",
    "Test an image model": "Uji model gambar",
    "Load model": "Muat model",
    "Use the model from the last training": "Pakai model dari pelatihan terakhir",
    "Or load a saved model file below.": "Atau muat file model tersimpan di bawah.",
    "Model file (.json)": "File model (.json)",
    "Use the file downloaded with the Download Model button.":
        "Pakai file yang diunduh lewat tombol Download Model.",
    "Loading model...": "Memuat model...",
    "Model info": "Info model",
    "Target": "Target",
    "Optimizer": "Optimizer",
    "Training data": "Data latih",
    "Model inputs:": "Input model:",
    ". Columns dropped during training:": ". Kolom yang dibuang saat pelatihan:",
    "Classes:": "Kelas:",
    "Feature inputs": "Input fitur",
    "Text, converted to one-hot": "Teks, diubah menjadi one-hot",
    "Text, converted to numbers (label)": "Teks, diubah menjadi angka (label)",
    "Calculating…": "Menghitung…",
    "Updates automatically when you change an input.": "Diperbarui otomatis saat kamu mengubah input.",
    "Show step-by-step": "Tampilkan langkah demi langkah",
    "Batch prediction": "Prediksi batch",
    "CSV file with new rows": "File CSV dengan baris baru",
    "The file needs a header row with these columns:": "File harus punya baris header dengan kolom berikut:",
    ". Class values are not needed. Extra columns are kept in the download.":
        ". Nilai kelas tidak diperlukan. Kolom tambahan tetap disertakan pada unduhan.",
    ". Target values are not needed. Extra columns are kept in the download.":
        ". Nilai target tidak diperlukan. Kolom tambahan tetap disertakan pada unduhan.",
    "Predicting…": "Memprediksi…",
    "Batch prediction failed:": "Prediksi batch gagal:",
    "Preview of batch predictions": "Pratinjau prediksi batch",
    "Download predictions (CSV)": "Unduh prediksi (CSV)",
    "Decision-making process": "Proses pengambilan keputusan",
    "Positive push": "Dorongan positif",
    "Negative push": "Dorongan negatif",
    "Darker means stronger": "Lebih gelap berarti lebih kuat",
    "Scrollable neural network diagram": "Diagram neural network yang bisa digulir",
    "Input layer": "Lapisan input",
    "Output layer": "Lapisan output",
    "Convolution features": "Fitur konvolusi",
    "Activation": "Aktivasi",
    "Original value": "Nilai asli",
    "After standardization": "Setelah standarisasi",
    "Status": "Status",
    "Not yet calculated": "Belum dihitung",
    "Bias": "Bias",
    "Weighted sum + bias": "Jumlah terbobot + bias",
    "Strongest inputs": "Input terkuat",
    "Animation speed": "Kecepatan animasi",
    "The image was resized and passed through the convolution layers, which turned it into feature values. The diagram shows the strongest ones. Press Play or Step to follow how the final decision is made.":
        "Gambar diubah ukurannya dan dilewatkan ke lapisan konvolusi, yang mengubahnya menjadi nilai fitur. Diagram menampilkan yang terkuat. Tekan Putar atau Langkah untuk mengikuti bagaimana keputusan akhir dibuat.",
    "The feature values have been standardized and fed into the input layer. Press Play or Step to start the calculation.":
        "Nilai fitur telah distandarisasi dan dimasukkan ke lapisan input. Tekan Putar atau Langkah untuk memulai perhitungan.",

    // ===================== Halaman uji (gambar) =====================
    "Test Image Model": "Uji Model Gambar",
    "Load a trained image classifier, then give it photos to see which class it picks.":
        "Muat pengklasifikasi gambar terlatih, lalu beri foto untuk melihat kelas yang dipilihnya.",
    "Model files (.json and .weights.bin)": "File model (.json dan .weights.bin)",
    "Select both files downloaded with the Download model button. A model sent from the training page is already loaded.":
        "Pilih kedua file yang diunduh lewat tombol Download model. Model yang dikirim dari halaman pelatihan sudah dimuat.",
    "Classes": "Kelas",
    "Class names:": "Nama kelas:",
    "Predict": "Prediksi",
    "Every image inside the folder and its subfolders.": "Semua gambar di dalam folder dan subfoldernya.",
    "Predicting...": "Memprediksi...",
    "Step-by-step for": "Langkah demi langkah untuk",
    "Select the model .json file.": "Pilih file model .json.",
    "No image files were selected.": "Tidak ada file gambar yang dipilih.",
    "The model is not loaded. Load a model first.": "Model belum dimuat. Muat model terlebih dahulu.",
    "This is not a model produced by the image training page.":
        "Ini bukan model yang dihasilkan oleh halaman pelatihan gambar.",

    // ===================== Pelatihan: umum =====================
    "Train a model": "Latih model",
    "Configure, train, and evaluate a neural network on your own CSV data without writing code.":
        "Atur, latih, dan evaluasi neural network pada data CSV milikmu tanpa menulis kode.",
    "Train on images instead": "Latih dengan gambar saja",
    "Previous session": "Sesi sebelumnya",
    "Continue your last session with": "Lanjutkan sesi terakhirmu dengan",
    "Resume": "Lanjutkan",
    "Discard": "Buang",
    "Dataset": "Dataset",
    "Upload a CSV file. Feature columns come first and the last column is the target.":
        "Unggah file CSV. Kolom fitur ada di depan dan kolom terakhir adalah target.",
    "Convert text to numbers and drop columns you do not need.":
        "Ubah teks menjadi angka dan buang kolom yang tidak kamu perlukan.",
    "Quick checks that can explain odd results later.": "Pemeriksaan cepat yang bisa menjelaskan hasil aneh nanti.",
    "Model configuration": "Konfigurasi model",
    "Training parameters and network shape.": "Parameter pelatihan dan bentuk jaringan.",
    "Training parameters.": "Parameter pelatihan.",
    "Load a dataset to preview the training code.": "Muat dataset untuk melihat pratinjau kode pelatihan.",
    "Select an image folder to preview the training code.": "Pilih folder gambar untuk melihat pratinjau kode pelatihan.",
    "Training failed.": "Pelatihan gagal.",
    "Training failed": "Pelatihan gagal",

    // Pesan validasi & error
    "Reading the dataset file…": "Membaca file dataset…",
    "The dataset file has a problem. Choose another CSV file or remove it.":
        "File dataset bermasalah. Pilih file CSV lain atau hapus.",
    "Select a CSV file or a sample dataset to continue.": "Pilih file CSV atau dataset contoh untuk melanjutkan.",
    "The dataset needs at least two columns: one feature and one target.":
        "Dataset butuh minimal dua kolom: satu fitur dan satu target.",
    "Keep at least one feature column. All columns are currently dropped.":
        "Pertahankan minimal satu kolom fitur. Saat ini semua kolom dibuang.",
    "Input shape must be an integer of at least 1.": "Input shape harus berupa bilangan bulat minimal 1.",
    "Seed must be a whole number of 0 or more, or empty.": "Seed harus bilangan bulat 0 atau lebih, atau dikosongkan.",
    "Epochs must be an integer of at least 1.": "Epoch harus berupa bilangan bulat minimal 1.",
    "Batch size must be an integer of at least 1.": "Ukuran batch harus berupa bilangan bulat minimal 1.",
    "Learning rate must be greater than 0.": "Learning rate harus lebih besar dari 0.",
    "Unsupported format. Choose a file with the .csv extension.":
        "Format tidak didukung. Pilih file berekstensi .csv.",
    "The file could not be read.": "File tidak dapat dibaca.",
    "A quotation mark in the file is never closed.": "Ada tanda kutip di dalam file yang tidak pernah ditutup.",
    "The file is empty. It needs a header row and at least one data row.":
        "File kosong. File butuh baris header dan minimal satu baris data.",
    "The file only contains a header. Add at least one data row.":
        "File hanya berisi header. Tambahkan minimal satu baris data.",
    "This action could not be completed.": "Tindakan ini tidak dapat diselesaikan.",
    "This browser does not support IndexedDB.": "Browser ini tidak mendukung IndexedDB.",
    "Epochs must be a whole number of at least 1.": "Epoch harus bilangan bulat minimal 1.",
    "Input shape must be a whole number of at least 1.": "Input shape harus bilangan bulat minimal 1.",
    "Batch size must be a whole number of at least 1.": "Ukuran batch harus bilangan bulat minimal 1.",
    "Seed must be a whole number of 0 or more, or left empty.":
        "Seed harus bilangan bulat 0 atau lebih, atau dikosongkan.",
    "Cosine Proximity needs targets with more than one dimension, but this dataset has a single target column. Choose another loss.":
        "Cosine Proximity butuh target dengan lebih dari satu dimensi, sedangkan dataset ini hanya punya satu kolom target. Pilih loss lain.",
    "Cosine Proximity requires targets with more than one dimension. Choose another loss function.":
        "Cosine Proximity butuh target dengan lebih dari satu dimensi. Pilih fungsi loss lain.",
    "The dataset needs at least 2 columns: one feature and one target.":
        "Dataset butuh minimal 2 kolom: satu fitur dan satu target.",
    "The dataset needs at least 2 data rows.": "Dataset butuh minimal 2 baris data.",
    "Training needs a CSV dataset.": "Pelatihan membutuhkan dataset CSV.",
    "Loss became NaN or infinite. Lower the learning rate or check the dataset for extreme values.":
        "Loss menjadi NaN atau tak hingga. Turunkan learning rate atau periksa dataset dari nilai ekstrem.",
    "Loss became NaN or infinite. Lower the learning rate or check the images for problems.":
        "Loss menjadi NaN atau tak hingga. Turunkan learning rate atau periksa gambar dari masalah.",
    "This model has no Flatten layer, so it cannot be visualized.":
        "Model ini tidak punya lapisan Flatten, sehingga tidak bisa divisualisasikan.",
    "The class names are needed to generate the code.": "Nama kelas dibutuhkan untuk membuat kode.",
    "The source code could not be generated.": "Kode sumber tidak dapat dibuat.",
    "The pop-up was blocked. Allow pop-ups, or use Download report.":
        "Pop-up diblokir. Izinkan pop-up, atau gunakan Download report.",
    "A chart could not be rendered.": "Sebuah grafik tidak dapat dirender.",
    "The ZIP file could not be created.": "File ZIP tidak dapat dibuat.",
    "The model could not be loaded.": "Model tidak dapat dimuat.",
    "Prediction failed.": "Prediksi gagal.",
    "The step-by-step view could not be built.": "Tampilan langkah demi langkah tidak dapat dibuat.",
    "The file could not be predicted.": "File tidak dapat diprediksi.",
    "The file is not valid JSON.": "File bukan JSON yang valid.",
    "This is not a model bundle produced by the training page.":
        "Ini bukan paket model yang dihasilkan oleh halaman pelatihan.",
    "The model is no longer in memory. Train again to get it back.":
        "Model tidak lagi ada di memori. Latih ulang untuk mendapatkannya kembali.",
    "The model could not be handed over to the test page.":
        "Model tidak dapat diserahkan ke halaman uji.",
    "The model could not be downloaded.": "Model tidak dapat diunduh.",
    "The model could not be handed over to the test page. Download the model and load it there instead.":
        "Model tidak dapat diserahkan ke halaman uji. Unduh modelnya lalu muat di sana.",
    "No images found. Pick a folder with one subfolder per class and the images inside each subfolder.":
        "Tidak ada gambar ditemukan. Pilih folder dengan satu subfolder per kelas dan gambar di dalam tiap subfolder.",
    "Only one class folder was found. At least 2 are needed.":
        "Hanya satu folder kelas yang ditemukan. Dibutuhkan minimal 2.",
    "Select a folder of images to continue.": "Pilih folder gambar untuk melanjutkan.",

    // Dataset & kolom
    "Change file": "Ganti file",
    "target": "target",
    "CSV file": "File CSV",
    "Drop a CSV file here, or": "Letakkan file CSV di sini, atau",
    "browse": "telusuri",
    ".csv only, up to 20 MB. The first row is the header, the last column is the target. Comma, semicolon, and tab delimiters are detected automatically.":
        "Hanya .csv, hingga 20 MB. Baris pertama adalah header, kolom terakhir adalah target. Pemisah koma, titik koma, dan tab dideteksi otomatis.",
    "Reading file…": "Membaca file…",
    "Use a sample dataset instead": "Pakai dataset contoh saja",
    "Or start from a sample dataset": "Atau mulai dari dataset contoh",
    "House Prices": "Harga Rumah",
    "Student Graduation": "Kelulusan Siswa",
    "Three Groups": "Tiga Kelompok",
    "Binary Classification": "Klasifikasi Biner",
    "Multiclass Classification": "Klasifikasi Multikelas",
    "Predicts house prices (in million rupiah) based on floor area, number of bedrooms, and house age. 200 rows.":
        "Memprediksi harga rumah (dalam juta rupiah) berdasarkan luas bangunan, jumlah kamar tidur, dan usia rumah. 200 baris.",
    "Predicts whether a student graduates based on study hours, attendance, and assignment scores.":
        "Memprediksi apakah seorang siswa lulus berdasarkan jam belajar, kehadiran, dan nilai tugas.",
    "Three groups of points on a two-dimensional plane. 150 rows.":
        "Tiga kelompok titik pada bidang dua dimensi. 150 baris.",
    "Text columns are converted to numbers so the model can use them. Drop columns that should not influence the prediction, such as IDs or names.":
        "Kolom teks diubah menjadi angka agar bisa dipakai model. Buang kolom yang tidak boleh memengaruhi prediksi, seperti ID atau nama.",
    "Column treatment": "Perlakuan kolom",
    "Detected": "Terdeteksi",
    "Treatment": "Perlakuan",
    "Model inputs": "Input model",
    "One-hot (as category)": "One-hot (sebagai kategori)",
    "One-hot": "One-hot",
    "Label (0, 1, 2…)": "Label (0, 1, 2…)",
    "Drop": "Buang",
    "Used as is, then standardized.": "Dipakai apa adanya, lalu distandarisasi.",
    "One 0/1 input for each distinct value.": "Satu input 0/1 untuk setiap nilai berbeda.",
    "Each value becomes a number, then standardized.": "Setiap nilai menjadi angka, lalu distandarisasi.",
    "Not used by the model.": "Tidak dipakai oleh model.",
    "Numbers": "Angka",
    "Every row is different. This looks like an ID, so it is dropped by default.":
        "Setiap baris berbeda. Ini tampak seperti ID, jadi dibuang secara default.",
    "Target column:": "Kolom target:",
    ". It is always used, and class labels are encoded automatically from the loss function.":
        ". Selalu dipakai, dan label kelas dikodekan otomatis berdasarkan fungsi loss.",
    "Reset to automatic": "Kembalikan ke otomatis",
    "comma": "koma",
    "semicolon": "titik koma",
    "tab": "tab",

    // Pemeriksaan data
    "Target class distribution": "Distribusi kelas target",
    "No obvious problems found in the dataset.": "Tidak ditemukan masalah yang jelas pada dataset.",

    // Konfigurasi model
    "Loss Function": "Fungsi Loss",
    "Learning Rate": "Learning Rate",
    "Batch Size": "Ukuran Batch",
    "Seed (optional)": "Seed (opsional)",
    "Needs multi-dimensional targets, so training fails with a single target column.":
        "Butuh target multi-dimensi, jadi pelatihan gagal dengan satu kolom target.",
    "The last column is treated as a class label.": "Kolom terakhir diperlakukan sebagai label kelas.",
    "The last column is treated as a numeric value.": "Kolom terakhir diperlakukan sebagai nilai numerik.",
    "Step size for weight updates. Must be greater than 0.":
        "Ukuran langkah untuk pembaruan bobot. Harus lebih besar dari 0.",
    "Full passes over the training data.": "Putaran penuh atas data latih.",
    "Full passes over the training images.": "Putaran penuh atas gambar latih.",
    "Samples processed before each weight update.": "Sampel yang diproses sebelum setiap pembaruan bobot.",
    "Images processed before each weight update.": "Gambar yang diproses sebelum setiap pembaruan bobot.",
    "Empty means a different data split every run. A number repeats the same split and starting weights.":
        "Kosong berarti pembagian data berbeda setiap percobaan. Angka mengulang pembagian dan bobot awal yang sama.",
    "Presets": "Preset",
    "Training presets": "Preset pelatihan",
    "Quick": "Cepat",
    "Balanced": "Seimbang",
    "Thorough": "Teliti",
    "30 epochs. A fast first check.": "30 epoch. Pemeriksaan awal yang cepat.",
    "100 epochs. A good default.": "100 epoch. Default yang bagus.",
    "300 epochs with small batches. Slower.": "300 epoch dengan batch kecil. Lebih lambat.",
    "A preset sets epochs, learning rate, and batch size. You can still change them afterwards.":
        "Preset mengatur epoch, learning rate, dan ukuran batch. Kamu tetap bisa mengubahnya setelahnya.",
    "One epoch means the model has looked at every training row once. More epochs give it more chances to learn, but too many can make it memorize the data instead of learning the pattern.":
        "Satu epoch berarti model sudah melihat setiap baris latih satu kali. Lebih banyak epoch memberi lebih banyak kesempatan belajar, tetapi terlalu banyak bisa membuatnya menghafal data alih-alih mempelajari pola.",
    "How big a step the model takes each time it corrects itself. Too high and it overshoots and becomes unstable. Too low and it learns very slowly.":
        "Seberapa besar langkah model setiap kali mengoreksi dirinya. Terlalu tinggi, ia kebablasan dan tidak stabil. Terlalu rendah, ia belajar sangat lambat.",
    "How many rows the model looks at before it adjusts itself. Small batches adjust more often but more noisily. Large batches are smoother but react more slowly.":
        "Berapa banyak baris yang dilihat model sebelum menyesuaikan diri. Batch kecil menyesuaikan lebih sering tetapi lebih berisik. Batch besar lebih mulus tetapi bereaksi lebih lambat.",
    "The score the model tries to push down, a measure of how wrong its predictions are. Use a regression loss when the target is a number, and a crossentropy loss when the target is a category.":
        "Skor yang berusaha diturunkan model, ukuran seberapa salah prediksinya. Pakai loss regresi bila targetnya angka, dan loss crossentropy bila targetnya kategori.",
    "The method used to adjust the model after each batch. Adam is a safe choice for most datasets.":
        "Metode untuk menyesuaikan model setelah setiap batch. Adam adalah pilihan aman untuk kebanyakan dataset.",
    "A number that fixes the random choices: which rows go to training, validation, and test, and the starting weights. The same seed and settings give the same result, which makes comparisons fair. Leave it empty for a different split every run.":
        "Angka yang mengunci pilihan acak: baris mana masuk ke latih, validasi, dan uji, serta bobot awal. Seed dan pengaturan yang sama memberi hasil yang sama, sehingga perbandingan adil. Kosongkan agar pembagiannya berbeda setiap percobaan.",
    "Stops training once the validation loss has not improved for 10 epochs in a row. It saves time and reduces overfitting. It needs validation data, so it does nothing on datasets under 10 rows.":
        "Menghentikan pelatihan setelah loss validasi tidak membaik selama 10 epoch berturut-turut. Menghemat waktu dan mengurangi overfitting. Butuh data validasi, jadi tidak berpengaruh pada dataset di bawah 10 baris.",
    "The number of numbers the network receives per row. It is calculated for you from the columns you keep, including one-hot columns.":
        "Jumlah angka yang diterima jaringan per baris. Dihitung otomatis dari kolom yang kamu pertahankan, termasuk kolom one-hot.",
    "Hidden layers sit between the input and the output. More layers and neurons can learn more complex patterns, but they need more data and are easier to overfit.":
        "Lapisan tersembunyi berada di antara input dan output. Lebih banyak lapisan dan neuron bisa mempelajari pola yang lebih kompleks, tetapi butuh lebih banyak data dan lebih mudah overfitting.",
    "Stop early when validation loss stops improving": "Berhenti lebih awal saat loss validasi berhenti membaik",
    "Network architecture": "Arsitektur jaringan",
    "Advanced and preprocessing": "Lanjutan dan prapemrosesan",
    "Input Shape": "Input Shape",
    "Calculated automatically from the columns you keep.": "Dihitung otomatis dari kolom yang kamu pertahankan.",
    "Load a dataset and this is filled in for you.": "Muat dataset dan ini akan terisi otomatis.",
    "Output layer ": "Lapisan output",
    "Activation follows the loss: linear for regression, softplus for Poisson, sigmoid for binary cross-entropy, linear for hinge losses, softmax for multiclass.":
        "Aktivasi mengikuti loss: linear untuk regresi, softplus untuk Poisson, sigmoid untuk binary cross-entropy, linear untuk loss hinge, softmax untuk multikelas.",
    "Features": "Fitur",
    "Standardized to mean 0 and standard deviation 1.": "Distandarisasi ke rata-rata 0 dan simpangan baku 1.",
    "Rows are shuffled, then split into training, validation, and test parts. Datasets of 30 rows or more get 15% validation and 15% test. From 10 to 29 rows, 20% is held out for validation. Under 10 rows, nothing is held out.":
        "Baris diacak, lalu dibagi menjadi bagian latih, validasi, dan uji. Dataset 30 baris atau lebih mendapat 15% validasi dan 15% uji. Dari 10 sampai 29 baris, 20% disisihkan untuk validasi. Di bawah 10 baris, tidak ada yang disisihkan.",
    "Regression (predicting a number)": "Regresi (memprediksi angka)",
    "regression (predicting a number)": "regresi (memprediksi angka)",
    "binary classification (2 classes)": "klasifikasi biner (2 kelas)",
    "a single repeated value": "satu nilai yang berulang",
    "text with too many distinct values": "teks dengan terlalu banyak nilai berbeda",
    "accuracy": "akurasi",
    "mean absolute error (mae)": "mean absolute error (MAE)",
    "test set": "set uji",
    "validation set": "set validasi",
    "training data": "data latih",

    // Arsitektur
    "Hidden layer": "Lapisan tersembunyi",
    "Add layer ": "Tambah lapisan",

    // Progres
    "Training in progress": "Pelatihan sedang berjalan",
    "The model trains in your browser. Keep this tab open until it finishes.":
        "Model dilatih di browser kamu. Biarkan tab ini terbuka sampai selesai.",
    "Training progress": "Progres pelatihan",
    "Preparing…": "Menyiapkan…",
    "Stop training": "Hentikan pelatihan",
    "Stopping after this epoch…": "Berhenti setelah epoch ini…",
    "The model trained so far is kept, evaluated, and saved as a result.":
        "Model yang sudah dilatih sejauh ini disimpan, dievaluasi, dan dijadikan hasil.",
    "Loss so far": "Loss sejauh ini",
    "Loss before it failed": "Loss sebelum gagal",
    "Retry with learning rate ÷ 10": "Coba lagi dengan learning rate ÷ 10",
    "Retry with same settings": "Coba lagi dengan pengaturan yang sama",

    // Hasil
    "Training Results": "Hasil Pelatihan",
    "Completed": "Selesai",
    "Stopped by you": "Dihentikan olehmu",
    "Stopped by early stopping": "Dihentikan oleh early stopping",
    "Train Again": "Latih Lagi",
    "Load the same dataset file on the configuration page to train again with these settings.":
        "Muat file dataset yang sama di halaman konfigurasi untuk melatih ulang dengan pengaturan ini.",
    "Architecture": "Arsitektur",
    "Epochs completed": "Epoch selesai",
    "Training history": "Riwayat pelatihan",
    "Mean absolute error (MAE)": "Mean absolute error (MAE)",
    "Key metrics": "Metrik utama",
    "Final training loss": "Loss latih akhir",
    "Final validation loss": "Loss validasi akhir",
    "Best validation loss": "Loss validasi terbaik",
    "Training accuracy": "Akurasi latih",
    "Validation accuracy": "Akurasi validasi",
    "Test accuracy": "Akurasi uji",
    "Test RMSE": "RMSE uji",
    "Test R²": "R² uji",
    "Duration": "Durasi",
    "Training time in browser": "Waktu pelatihan di browser",
    "Final epoch": "Epoch terakhir",
    "Validation split": "Pembagian validasi",
    "Training MAE": "MAE latih",
    "Validation MAE": "MAE validasi",
    "Insights": "Insight",
    "Load the same dataset file to train again.": "Muat file dataset yang sama untuk melatih ulang.",
    "Train again with early stopping": "Latih lagi dengan early stopping",
    "Too few epochs to analyze. Try at least 10 epochs.": "Terlalu sedikit epoch untuk dianalisis. Coba minimal 10 epoch.",
    "Loss is still clearly falling at the last epoch. More epochs may still improve the model.":
        "Loss masih jelas turun pada epoch terakhir. Lebih banyak epoch mungkin masih memperbaiki model.",
    "The dataset is too small (under 10 rows) for a validation split, so overfitting cannot be judged.":
        "Dataset terlalu kecil (di bawah 10 baris) untuk pembagian validasi, jadi overfitting tidak bisa dinilai.",
    "Epoch details": "Detail epoch",
    "Per-epoch metrics": "Metrik per epoch",
    "Train loss": "Loss latih",
    "Val. loss": "Loss val.",
    "Train acc.": "Akurasi latih",
    "Val. acc.": "Akurasi val.",
    "Train MAE": "MAE latih",
    "Val. MAE": "MAE val.",
    "best val.": "val. terbaik",
    "Slows down": "Melambat",

    // Grafik
    "Loss": "Loss",
    "Data used for this analysis": "Data yang dipakai untuk analisis ini",
    "Confusion matrix and classification report": "Confusion matrix dan laporan klasifikasi",
    "Regression analysis": "Analisis regresi",
    "Showing the test set, which the model never saw during training.":
        "Menampilkan set uji, yang tidak pernah dilihat model selama pelatihan.",
    "Showing the validation set, which was used to follow training progress.":
        "Menampilkan set validasi, yang dipakai untuk mengikuti progres pelatihan.",
    "No test set was held out for this dataset, so the validation set is shown. It was used to follow training progress.":
        "Tidak ada set uji yang disisihkan untuk dataset ini, jadi set validasi yang ditampilkan. Set ini dipakai untuk mengikuti progres pelatihan.",
    "Showing the training set. Results here are usually better than on new data.":
        "Menampilkan set latih. Hasil di sini biasanya lebih baik daripada pada data baru.",
    "Only training data is available. Results here say little about performance on new data.":
        "Hanya data latih yang tersedia. Hasil di sini sedikit menggambarkan performa pada data baru.",
    "Test set evaluation": "Evaluasi set uji",
    "Metrics by data split": "Metrik per pembagian data",
    "Data": "Data",
    "Rows": "Baris",
    "Macro F1": "Macro F1",
    "Used to fit the weights": "Dipakai untuk menyesuaikan bobot",
    "Watched during training": "Dipantau selama pelatihan",
    "Held out, never seen": "Disisihkan, tidak pernah dilihat",
    "The dataset has fewer than 30 rows, so no test set was held out. Validation results are shown instead, but they were used to follow training and are likely too optimistic.":
        "Dataset punya kurang dari 30 baris, jadi tidak ada set uji yang disisihkan. Hasil validasi ditampilkan sebagai gantinya, tetapi dipakai untuk mengikuti pelatihan dan kemungkinan terlalu optimistis.",
    "The dataset has fewer than 10 rows, so there is no validation or test data. Results on training data say little about performance on new data.":
        "Dataset punya kurang dari 10 baris, jadi tidak ada data validasi atau uji. Hasil pada data latih sedikit menggambarkan performa pada data baru.",
    "Macro precision": "Macro precision",
    "Macro recall": "Macro recall",
    "Macro F1-score": "Macro F1-score",
    "Average over classes": "Rata-rata antar kelas",
    "Classification report": "Laporan klasifikasi",
    "Class": "Kelas",
    "Support": "Support",
    "Macro avg": "Rata-rata makro",
    "Weighted avg": "Rata-rata terbobot",
    "Precision, recall, F1-score, and number of samples for each class.":
        "Precision, recall, F1-score, dan jumlah sampel untuk setiap kelas.",
    "Precision: of the rows predicted as a class, how many were right. Recall: of the rows that truly belong to a class, how many were found. Support: number of rows in that class.":
        "Precision: dari baris yang diprediksi sebagai suatu kelas, berapa yang benar. Recall: dari baris yang benar-benar termasuk suatu kelas, berapa yang ditemukan. Support: jumlah baris pada kelas itu.",
    "Confusion matrix": "Confusion matrix",
    "Rows are the actual class and columns are the predicted class. Each cell is the number of samples.":
        "Baris adalah kelas aktual dan kolom adalah kelas prediksi. Setiap sel adalah jumlah sampel.",
    "Predicted": "Prediksi",
    "Actual": "Aktual",
    "Rows are the actual class and columns are the prediction. Cells on the diagonal are correct predictions. Darker cells hold a larger share of that actual class.":
        "Baris adalah kelas aktual dan kolom adalah prediksi. Sel pada diagonal adalah prediksi yang benar. Sel yang lebih gelap memuat porsi lebih besar dari kelas aktual itu.",
    "Samples": "Sampel",
    "Average error, in target units": "Rata-rata error, dalam satuan target",
    "Penalizes large errors": "Menghukum error besar",
    "1 is a perfect fit": "1 berarti pas sempurna",
    "R² is not defined because every actual value is the same.":
        "R² tidak terdefinisi karena semua nilai aktual sama.",
    "Actual vs predicted": "Aktual vs prediksi",
    "Residual plot": "Plot residual",
    "Residual (actual − predicted)": "Residual (aktual − prediksi)",
    "Points on the dashed line are perfect predictions. Points above it are over-predicted, below it are under-predicted.":
        "Titik pada garis putus-putus adalah prediksi sempurna. Titik di atasnya diprediksi terlalu tinggi, di bawahnya terlalu rendah.",
    "Residual = actual − predicted. Points should scatter evenly around zero. A curve or a funnel shape means the model is missing a pattern.":
        "Residual = aktual − prediksi. Titik seharusnya tersebar merata di sekitar nol. Bentuk lengkung atau corong berarti model melewatkan suatu pola.",
    "Which columns matter most": "Kolom mana yang paling berpengaruh",
    "Values show accuracy lost when the column is shuffled.":
        "Nilai menunjukkan akurasi yang hilang saat kolom diacak.",
    "Values show how much RMSE increases, relative to the normal RMSE, when the column is shuffled.":
        "Nilai menunjukkan seberapa besar RMSE naik, relatif terhadap RMSE normal, saat kolom diacak.",

    // Eksperimen
    "No experiments yet. Every training run is saved here so you can compare settings.":
        "Belum ada eksperimen. Setiap percobaan pelatihan disimpan di sini agar kamu bisa membandingkan pengaturan.",
    "Change one setting at a time and compare the runs. Metrics come from the test set when one exists, otherwise from validation, otherwise from training data.":
        "Ubah satu pengaturan sekali waktu dan bandingkan percobaannya. Metrik berasal dari set uji bila ada, jika tidak dari validasi, jika tidak dari data latih.",
    "New experiment": "Eksperimen baru",
    "Clear all": "Hapus semua",
    "Experiment table": "Tabel eksperimen",
    "Saved training runs with their settings and results. The checkbox adds a run to the chart.":
        "Percobaan pelatihan tersimpan beserta pengaturan dan hasilnya. Kotak centang menambahkan percobaan ke grafik.",
    "Chart": "Grafik",
    "Run": "Percobaan",
    "Result": "Hasil",
    "Time": "Waktu",
    "Actions": "Aksi",
    "best": "terbaik",
    "stopped early": "berhenti lebih awal",
    "Loss curves": "Kurva loss",
    "Which loss to plot": "Loss mana yang digambar",
    "Nothing to plot. Select at least one run that has this kind of loss recorded.":
        "Tidak ada yang bisa digambar. Pilih minimal satu percobaan yang mencatat jenis loss ini.",

    // Kode sumber & artefak
    "Source Code": "Kode Sumber",
    "Training code equivalent to the configuration above. Put the CSV file in the same folder as the script before running it.":
        "Kode pelatihan yang setara dengan konfigurasi di atas. Letakkan file CSV di folder yang sama dengan skrip sebelum menjalankannya.",
    "Training code equivalent to the settings above. Put the script next to your image folder (one subfolder per class) before running it.":
        "Kode pelatihan yang setara dengan pengaturan di atas. Letakkan skrip di samping folder gambarmu (satu subfolder per kelas) sebelum menjalankannya.",
    "Programming language": "Bahasa pemrograman",
    "Could not be generated:": "Tidak dapat dibuat:",
    "Copy code": "Salin kode",
    "Copied": "Tersalin",
    "Code copied to the clipboard": "Kode disalin ke clipboard",
    "View source code (Python and Node.js)": "Lihat kode sumber (Python dan Node.js)",
    "Artifacts & Export": "Artefak & Ekspor",
    "Try the model": "Coba model",
    "Open the test page with this model already loaded. Nothing to upload.":
        "Buka halaman uji dengan model ini sudah termuat. Tidak ada yang perlu diunggah.",
    "Test this model now": "Uji model ini sekarang",
    "Opening…": "Membuka…",
    "Export package": "Paket ekspor",
    "ZIP with the dataset, the trained model, training scripts, and every evaluation result as its own PNG.":
        "ZIP berisi dataset, model terlatih, skrip pelatihan, dan setiap hasil evaluasi sebagai PNG tersendiri.",
    "The weights of this run are no longer stored, so the ZIP will not include the model.":
        "Bobot percobaan ini tidak lagi tersimpan, jadi ZIP tidak akan menyertakan model.",
    "Export ZIP": "Ekspor ZIP",
    "Creating ZIP…": "Membuat ZIP…",
    "Model only (.json)": "Hanya model (.json)",
    "Model only": "Hanya model",
    "Open test page": "Buka halaman uji",
    "Source code": "Kode sumber",
    "Training script equivalent to this configuration.": "Skrip pelatihan yang setara dengan konfigurasi ini.",
    "Training report": "Laporan pelatihan",
    "Standalone HTML with configuration, results, chart, and notes.":
        "HTML mandiri berisi konfigurasi, hasil, grafik, dan catatan.",
    "Download report": "Unduh laporan",
    "Print or save as PDF": "Cetak atau simpan sebagai PDF",

    // Pelatihan gambar
    "Train an image classifier": "Latih pengklasifikasi gambar",
    "Train a small convolutional network in your browser on a folder of images. Each subfolder is one class.":
        "Latih jaringan konvolusi kecil di browser kamu dengan folder berisi gambar. Setiap subfolder adalah satu kelas.",
    "Image folder": "Folder gambar",
    "One subfolder per class, with the images inside.": "Satu subfolder per kelas, dengan gambar di dalamnya.",
    "Image classification results": "Hasil klasifikasi gambar",
    "The network is fixed: three convolution and pooling blocks, a dense layer of 64 neurons, and a softmax output with one neuron per class. Images are split 70/15/15 into training, validation, and test sets when there are at least 30 of them.":
        "Jaringannya tetap: tiga blok konvolusi dan pooling, satu lapisan dense berisi 64 neuron, dan keluaran softmax dengan satu neuron per kelas. Gambar dibagi 70/15/15 menjadi set latih, validasi, dan uji bila ada minimal 30 gambar.",
};

export const PATTERNS = [
    // ---------- Narasi visualisasi jaringan (paling spesifik dulu) ----------
    [`{t}, output neuron "{o}": the weighted sum of inputs plus bias is {z}. The {a} activation produces {v}. The result is 0, so this neuron does not fire.`,
        `{t}, neuron output "{o}": jumlah terbobot input ditambah bias adalah {z}. Aktivasi {a} menghasilkan {v}. Hasilnya 0, jadi neuron ini tidak aktif.`],
    [`{t}, neuron {#n}: the weighted sum of inputs plus bias is {z}. The {a} activation produces {v}. The result is 0, so this neuron does not fire.`,
        `{t}, neuron {n}: jumlah terbobot input ditambah bias adalah {z}. Aktivasi {a} menghasilkan {v}. Hasilnya 0, jadi neuron ini tidak aktif.`],
    [`{t}, output neuron "{o}": the weighted sum of inputs plus bias is {z}. The {a} activation produces {v}.`,
        `{t}, neuron output "{o}": jumlah terbobot input ditambah bias adalah {z}. Aktivasi {a} menghasilkan {v}.`],
    [`{t}, neuron {#n}: the weighted sum of inputs plus bias is {z}. The {a} activation produces {v}.`,
        `{t}, neuron {n}: jumlah terbobot input ditambah bias adalah {z}. Aktivasi {a} menghasilkan {v}.`],
    [`All layers have been calculated. The output neuron "{a}" has the highest value ({b}), so the model's decision is {c}.`,
        `Semua lapisan telah dihitung. Neuron output "{a}" punya nilai tertinggi ({b}), jadi keputusan model adalah {c}.`],
    [`All layers have been calculated. The output neuron's value is {v}, so the model decides on class {c}.`,
        `Semua lapisan telah dihitung. Nilai neuron output adalah {v}, jadi model memutuskan kelas {c}.`],
    [`All layers have been calculated. The output neuron's value is {v}, which is the model's predicted value.`,
        `Semua lapisan telah dihitung. Nilai neuron output adalah {v}, yaitu nilai prediksi model.`],
    ["Layers with more than {#a} neurons only show the {#b} neurons with the largest values. The calculation still uses all neurons.",
        "Lapisan dengan lebih dari {a} neuron hanya menampilkan {b} neuron dengan nilai terbesar. Perhitungan tetap memakai semua neuron."],
    ["Neural network diagram with {#n} layers. The step-by-step explanation is in the text below the diagram.",
        "Diagram neural network dengan {n} lapisan. Penjelasan langkah demi langkah ada pada teks di bawah diagram."],
    ["{#n} features⟦, {#m} shown⟧", "{n} fitur⟦, {m} ditampilkan⟧"],
    ["{#n} values⟦, {#m} shown⟧", "{n} nilai⟦, {m} ditampilkan⟧"],
    ["{#n} neurons, {a}⟦, {#m} shown⟧", "{n} neuron, {a}⟦, {m} ditampilkan⟧"],
    ["Hidden layer {#n}, neuron {#m}", "Lapisan tersembunyi {n}, neuron {m}"],
    ["Input layer, {x}", "Lapisan input, {x}"],
    ["Output layer, {x}", "Lapisan output, {x}"],
    ["Convolution features, {x}", "Fitur konvolusi, {x}"],
    ["{t}, feature {#n}", "{t}, fitur {n}"],
    ["{t}, value {#n}", "{t}, nilai {n}"],
    ["Hidden layer {#n}", "Lapisan tersembunyi {n}"],
    ["{a} activation", "Aktivasi {a}"],
    ["Step {#a} of {#b}", "Langkah {a} dari {b}"],

    // ---------- Beranda / about ----------
    ["Step {#n}", "Langkah {n}"],

    // ---------- Learn ----------
    ["Network diagram with layer sizes {x}.", "Diagram jaringan dengan ukuran lapisan {x}."],
    ["Neurons in hidden {#n}", "Neuron di hidden {n}"],
    ["Remove hidden {#n}", "Hapus hidden {n}"],
    ["There are {a} parameters for {b} rows of data. More parameters than data makes it easy for the model to memorize (overfitting).",
        "Ada {a} parameter untuk {b} baris data. Parameter yang lebih banyak daripada data membuat model mudah menghafal (overfitting)."],
    ["{a} parameters for {b} rows of data. This ratio is still reasonable, but keep watching the validation loss.",
        "{a} parameter untuk {b} baris data. Rasio ini masih wajar, tetapi tetap perhatikan loss validasi."],
    ["6 by 6 feature map from the {x} filter", "Peta fitur 6 kali 6 dari filter {x}"],
    ["Training and validation loss curves. The lowest validation loss is at epoch {a}. The current epoch is {b}.",
        "Kurva loss latih dan validasi. Loss validasi terendah ada di epoch {a}. Epoch saat ini adalah {b}."],
    ["Best validation ({#n})", "Validasi terbaik ({n})"],
    ["Stopped ({#n})", "Berhenti ({n})"],
    ["Slows down ({#n})", "Melambat ({n})"],
    ["{#a} (stopped at {#b})", "{a} (berhenti di {b})"],
    ["{#n} epochs", "{n} epoch"],
    ["The playground stops training if the validation loss does not improve for {#n} epochs in a row. Patience that is too small can stop too early because the validation loss does fluctuate.",
        "Playground menghentikan pelatihan jika loss validasi tidak membaik selama {n} epoch berturut-turut. Patience yang terlalu kecil bisa menghentikan terlalu awal karena loss validasi memang berfluktuasi."],
    ["Valley-shaped loss curve with its bottom at w equals 2. The current point is w equals {x}.",
        "Kurva loss berbentuk lembah dengan dasar di w sama dengan 2. Titik saat ini adalah w sama dengan {x}."],
    ["{n} curve. When z equals {a}, the neuron output is {b}.", "Kurva {n}. Saat z sama dengan {a}, output neuron adalah {b}."],
    ["{n} curve. At value {a} the loss equals {b} and the gradient is {c}.",
        "Kurva {n}. Pada nilai {a}, loss sama dengan {b} dan gradiennya {c}."],
    ["Scatter plot of 12 house data points with prediction line y equals {w} x plus {b}. Mean squared error {m}.",
        "Diagram sebar 12 titik data rumah dengan garis prediksi y sama dengan {w} x ditambah {b}. Mean squared error {m}."],
    ["{#n} numbers", "{n} angka"],
    ["{#n} features", "{n} fitur"],
    ["{#n} neurons", "{n} neuron"],
    ["Layer {#n}", "Lapisan {n}"],

    // ---------- Halaman uji ----------
    ["Prediction for {x}", "Prediksi untuk {x}"],
    ["{x} slider, from {a} to {b}", "Slider {x}, dari {a} sampai {b}"],
    ["from {#n} columns", "dari {n} kolom"],
    ["The CSV is missing these columns: {x}.", "CSV tidak memiliki kolom berikut: {x}."],
    ["Predicted {#a} of {#b} rows. {#c} rows were skipped, see the error column.",
        "Memprediksi {a} dari {b} baris. {c} baris dilewati, lihat kolom error."],
    ["Predicted {#a} of {#b} rows.", "Memprediksi {a} dari {b} baris."],
    ["First {#n} rows with their predictions.", "{n} baris pertama beserta prediksinya."],
    ["Predicted {#a} of {#b} images. The five most likely classes are shown for each.",
        "Memprediksi {a} dari {b} gambar. Lima kelas paling mungkin ditampilkan untuk masing-masing."],
    ["One photo or several, up to {#n}.", "Satu foto atau beberapa, hingga {n}."],
    ["Select up to {#a} images at a time. You selected {#b}.", "Pilih hingga {a} gambar sekaligus. Kamu memilih {b}."],
    ["{#a} by {#b}, RGB", "{a} × {b}, RGB"],
    ["{#n} images", "{n} gambar"],
    ["{#n} rows", "{n} baris"],

    // ---------- Validasi / error pelatihan ----------
    ["The columns produce {#n} model inputs, above the limit of {#m}. Drop columns or use Label instead of One-hot.",
        "Kolom menghasilkan {n} input model, di atas batas {m}. Buang kolom atau gunakan Label, bukan One-hot."],
    ["Input shape ({#a}) must equal the number of model inputs ({#b}) produced by the kept columns, after text columns are converted to numbers.",
        "Input shape ({a}) harus sama dengan jumlah input model ({b}) yang dihasilkan kolom yang dipertahankan, setelah kolom teks diubah menjadi angka."],
    ["Input shape ({#a}) must equal the number of model inputs after encoding and dropping columns ({#b}).",
        "Input shape ({a}) harus sama dengan jumlah input model setelah encoding dan pembuangan kolom ({b})."],
    ["Set to {#n}", "Atur ke {n}"],
    ["The network needs between 1 and {#n} hidden layers.", "Jaringan butuh antara 1 sampai {n} lapisan tersembunyi."],
    ["Hidden layer {#n} needs between {#a} and {#b} neurons.", "Lapisan tersembunyi {n} butuh antara {a} sampai {b} neuron."],
    ["Hidden layer {#n} has an unknown activation: {x}.", "Lapisan tersembunyi {n} punya aktivasi yang tidak dikenal: {x}."],
    ["The file is {a}, which exceeds the {b} limit.", "Ukuran file {a}, melebihi batas {b}."],
    ["Data row {#n} has {#a} columns, but the header has {#b}.", "Baris data ke-{n} punya {a} kolom, tetapi header punya {b}."],
    [`The target column "{a}" must be numeric for {b}, but found "{c}".`, `Kolom target "{a}" harus numerik untuk {b}, tetapi ditemukan "{c}".`],
    [`The target column "{a}" has {#n} distinct values. {l} is a classification loss, but this data looks like regression.`,
        `Kolom target "{a}" punya {n} nilai berbeda. {l} adalah loss klasifikasi, tetapi data ini tampak seperti regresi.`],
    [`{l} needs exactly 2 classes in the target column "{a}", but found {#n}.`,
        `{l} butuh tepat 2 kelas pada kolom target "{a}", tetapi ditemukan {n}.`],
    [`The target column "{a}" has only {#n} class. At least 2 are needed.`,
        `Kolom target "{a}" hanya punya {n} kelas. Dibutuhkan minimal 2.`],
    ["Unsupported loss: {x}.", "Loss tidak didukung: {x}."],
    ["Unsupported loss function: {x}.", "Fungsi loss tidak didukung: {x}."],
    ["Unknown optimizer: {x}.", "Optimizer tidak dikenal: {x}."],
    [`"{x}" could not be read as an image.`, `"{x}" tidak dapat dibaca sebagai gambar.`],
    [`The folder has {#n} images, above the limit of {#m}. Remove some images or classes.`,
        `Folder berisi {n} gambar, di atas batas {m}. Hapus beberapa gambar atau kelas.`],
    ["This loss function needs a numeric target, but \"{x}\" contains text.",
        "Fungsi loss ini butuh target numerik, tetapi \"{x}\" berisi teks."],
    ["This loss function needs exactly 2 classes, but \"{x}\" has {#n} distinct values.",
        "Fungsi loss ini butuh tepat 2 kelas, tetapi \"{x}\" punya {n} nilai berbeda."],
    ["This loss function needs between 2 and {#m} classes, but \"{x}\" has {#n} distinct values.",
        "Fungsi loss ini butuh antara 2 sampai {m} kelas, tetapi \"{x}\" punya {n} nilai berbeda."],
    ["Cosine Proximity needs multi-dimensional targets, so it cannot train on a single target column.",
        "Cosine Proximity butuh target multi-dimensi, jadi tidak bisa dilatih dengan satu kolom target."],
    ["Cosine Proximity needs multi-dimensional targets, so training fails with a single target column.",
        "Cosine Proximity butuh target multi-dimensi, jadi pelatihan gagal dengan satu kolom target."],
    ["The current loss ({x}) cannot train on this target.", "Loss saat ini ({x}) tidak bisa dilatih pada target ini."],
    ["looks like {x}. Recommended loss:", "tampak seperti {x}. Loss yang disarankan:"],
    ["looks like {x}.", "tampak seperti {x}."],
    ["The target column", "Kolom target"],
    ["multiclass classification ({#n} classes)", "klasifikasi multikelas ({n} kelas)"],

    // ---------- Dataset & kolom ----------
    ["{#a} rows, {#b} columns ({#c} features + 1 target), {d} delimiter, {e}",
        "{a} baris, {b} kolom ({c} fitur + 1 target), pemisah {d}, {e}"],
    ["{#a} rows, {#b} columns ({#c} feature + 1 target), {d} delimiter, {e}",
        "{a} baris, {b} kolom ({c} fitur + 1 target), pemisah {d}, {e}"],
    ["First {#a} of {#b} rows. The last column is the target.", "{a} dari {b} baris pertama. Kolom terakhir adalah target."],
    ["Preview of the first {#n} rows", "Pratinjau {n} baris pertama"],
    ["Showing {#a} of {#b} rows.", "Menampilkan {a} dari {b} baris."],
    ["Numbers, {#n} blank, filled with the column mean", "Angka, {n} kosong, diisi dengan rata-rata kolom"],
    ["{#n} distinct values, {#m} blank, treated as “(kosong)”", "{n} nilai berbeda, {m} kosong, diperlakukan sebagai “(kosong)”"],
    ["{#n} distinct value, {#m} blank, treated as “(kosong)”", "{n} nilai berbeda, {m} kosong, diperlakukan sebagai “(kosong)”"],
    ["{#n} distinct values", "{n} nilai berbeda"],
    ["{#n} distinct value", "{n} nilai berbeda"],
    ["e.g. {x}", "mis. {x}"],
    ["Choose how each feature column is used. The last column ({x}) is the target and cannot be changed here.",
        "Pilih bagaimana setiap kolom fitur dipakai. Kolom terakhir ({x}) adalah target dan tidak bisa diubah di sini."],
    ["Treatment for column {x}", "Perlakuan untuk kolom {x}"],
    ["{#a} model {w} from {#c} of {#d} columns⟦, {#e} converted to numbers⟧⟦, {#f} dropped⟧.⟦ The limit is {#g}. Drop columns or use Label instead of One-hot.⟧",
        "{a} input model dari {c} dari {d} kolom⟦, {e} dikonversi menjadi angka⟧⟦, {f} dibuang⟧.⟦ Batasnya {g}. Buang kolom atau gunakan Label, bukan One-hot.⟧"],
    ["And {#n} more classes.", "Dan {n} kelas lainnya."],

    // ---------- Pemeriksaan data ----------
    ["Only {#n} rows. Below 10 rows there is no validation or test data, so results say little about new data.",
        "Hanya {n} baris. Di bawah 10 baris tidak ada data validasi atau uji, jadi hasilnya sedikit menggambarkan data baru."],
    ["Only {#n} rows. Validation and test sets will be tiny, so results can swing a lot between runs. Aim for at least 100 rows.",
        "Hanya {n} baris. Set validasi dan uji akan sangat kecil, jadi hasil bisa berayun jauh antar percobaan. Usahakan minimal 100 baris."],
    [`The target column "{a}" has a single value, so the model has nothing to learn.`,
        `Kolom target "{a}" hanya punya satu nilai, jadi model tidak punya apa pun untuk dipelajari.`],
    [`{#n} rows have no value in the target column "{a}". Training will stop with an error. Remove or fill those rows in the CSV.`,
        `{n} baris tidak punya nilai pada kolom target "{a}". Pelatihan akan berhenti dengan error. Hapus atau isi baris tersebut di CSV.`],
    [`{#n} rows have no value in the target column "{a}". They will be counted as an extra class. Remove or fill them in the CSV.`,
        `{n} baris tidak punya nilai pada kolom target "{a}". Baris itu akan dihitung sebagai kelas tambahan. Hapus atau isi di CSV.`],
    [`Class "{a}" makes up {p} of the rows. A model that always answers "{a}" would already be {p} accurate, so accuracy alone can be misleading. Check recall and the confusion matrix.`,
        `Kelas "{a}" mencakup {p} dari baris. Model yang selalu menjawab "{a}" sudah akurat {p}, jadi akurasi saja bisa menyesatkan. Periksa recall dan confusion matrix.`],
    [`{w} {names}⟦ and others⟧ has fewer than 5 rows, so it may be missing from the validation or test set.`,
        `{w} {names}⟦ dan lainnya⟧ memiliki kurang dari 5 baris, jadi mungkin tidak ada di set validasi atau uji.`],
    [`{w} {names}⟦ and others⟧ have fewer than 5 rows, so they may be missing from the validation or test set.`,
        `{w} {names}⟦ dan lainnya⟧ memiliki kurang dari 5 baris, jadi mungkin tidak ada di set validasi atau uji.`],
    [`Column "{a}" is {p} blank. Blanks are filled automatically, but the column carries little information.`,
        `Kolom "{a}" kosong {p}. Nilai kosong diisi otomatis, tetapi kolom ini membawa sedikit informasi.`],
    [`Column "{a}" has the same value on every row. It cannot help the model, so consider dropping it.`,
        `Kolom "{a}" punya nilai yang sama di setiap baris. Kolom ini tidak membantu model, jadi pertimbangkan untuk membuangnya.`],

    // ---------- Pelatihan: progres / ringkasan ----------
    ["Epoch {#a} / {#b}⟦ · loss {x}⟧⟦ · val. loss {y}⟧", "Epoch {a} / {b}⟦ · loss {x}⟧⟦ · loss val. {y}⟧"],
    ["Elapsed {x}", "Berlalu {x}"],
    ["Reading images {#a} of {#b}…", "Membaca gambar {a} dari {b}…"],
    ["{x} ({#n} rows)", "{x} ({n} baris)"],
    ["{x} ({#a} images in {#b} classes)", "{x} ({a} gambar dalam {b} kelas)"],
    ["{x}, learning rate {y}", "{x}, learning rate {y}"],
    ["{x}, {y} at {z}, batch {w}", "{x}, {y} pada {z}, batch {w}"],
    ["{#a} of {#b}", "{a} dari {b}"],
    ["{#a} train⟦ / {#b} validation⟧⟦ / {#c} test⟧", "{a} latih⟦ / {b} validasi⟧⟦ / {c} uji⟧"],
    ["Compare runs ({#n})", "Bandingkan percobaan ({n})"],
    ["Training completed after {#n} epochs.", "Pelatihan selesai setelah {n} epoch."],
    ["{x}: Training Results", "{x}: Hasil Pelatihan"],
    ["Loss⟦ and {m}⟧ after each epoch, on the training data and on the validation data.",
        "Loss⟦ dan {m}⟧ setelah setiap epoch, pada data latih dan pada data validasi."],
    ["Loss⟦ and {m}⟧ after each epoch, on the training data. No validation data was available for this dataset.",
        "Loss⟦ dan {m}⟧ setelah setiap epoch, pada data latih. Tidak ada data validasi untuk dataset ini."],
    ["{#n}% validation split", "{n}% pembagian validasi"],
    ["{#n} held-out rows", "{n} baris data uji"],
    ["Train again with {#n} epochs", "Latih lagi dengan {n} epoch"],
    ["Training loss went from {a} (epoch 1) to {b} (epoch {#n}), a drop of {c}%.",
        "Loss latih turun dari {a} (epoch 1) menjadi {b} (epoch {n}), turun sebesar {c}%."],
    ["The drop starts to slow down around epoch {#e}. After that point every {#w} epochs lower the loss by less than 5% of the total drop, so fewer epochs are probably enough.",
        "Penurunan mulai melambat sekitar epoch {e}. Setelah titik itu, setiap {w} epoch menurunkan loss kurang dari 5% dari total penurunan, jadi epoch yang lebih sedikit kemungkinan sudah cukup."],
    ["The drop starts to slow down around epoch {#e}. After that point every {#w} epochs lower the loss by less than 5% of the total drop.",
        "Penurunan mulai melambat sekitar epoch {e}. Setelah titik itu, setiap {w} epoch menurunkan loss kurang dari 5% dari total penurunan."],
    ["Sign of overfitting: validation loss was lowest at epoch {#a} ({b}), then rose to {c} while training loss kept falling. Consider around {#d} epochs.",
        "Tanda overfitting: loss validasi terendah pada epoch {a} ({b}), lalu naik menjadi {c} sementara loss latih terus turun. Pertimbangkan sekitar {d} epoch."],
    ["Lowest validation loss is {a} at epoch {#b}, with no meaningful rise afterwards.",
        "Loss validasi terendah adalah {a} pada epoch {b}, tanpa kenaikan berarti sesudahnya."],
    ["Final validation loss is {a}x the training loss. The model does better on training data than on new data.",
        "Loss validasi akhir adalah {a}x loss latih. Model lebih baik pada data latih daripada pada data baru."],

    // ---------- Grafik & evaluasi ----------
    ["No {x} values were recorded, so there is nothing to plot.", "Tidak ada nilai {x} yang tercatat, jadi tidak ada yang bisa digambar."],
    ["{x} per epoch chart. Use the left and right arrow keys to inspect each epoch. All values are also listed in the epoch details table.",
        "Grafik {x} per epoch. Gunakan tombol panah kiri dan kanan untuk memeriksa setiap epoch. Semua nilai juga tercantum di tabel detail epoch."],
    ["{x} per epoch for {#n} runs. The table above lists the final values.", "{x} per epoch untuk {n} percobaan. Tabel di atas mencantumkan nilai akhir."],
    ["Epoch {#n}: {x}", "Epoch {n}: {x}"],
    ["({#n} epochs)", "({n} epoch)"],
    ["Rows were shuffled and split into {#a} training⟦, {#b} validation⟧⟦, and {#c} test⟧ rows. The same metrics are computed on each part so you can compare them.",
        "Baris diacak dan dibagi menjadi {a} baris latih⟦, {b} baris validasi⟧⟦, dan {c} baris uji⟧. Metrik yang sama dihitung pada setiap bagian agar bisa dibandingkan."],
    ["The test set has {#n} rows. They were not used to train the model or to choose the number of epochs, so this is the fairest estimate of how the model behaves on new data.",
        "Set uji punya {n} baris. Baris ini tidak dipakai untuk melatih model atau memilih jumlah epoch, jadi ini adalah perkiraan paling adil tentang perilaku model pada data baru."],
    ["Accuracy falls from {a} on training data to {b} on the test set. The model may be overfitting.",
        "Akurasi turun dari {a} pada data latih menjadi {b} pada set uji. Model mungkin overfitting."],
    ["Test accuracy ({a}) is close to training accuracy ({b}).", "Akurasi uji ({a}) mendekati akurasi latih ({b})."],
    ["Test RMSE ({a}) is {b}x the training RMSE ({c}). The model may be overfitting.",
        "RMSE uji ({a}) adalah {b}x RMSE latih ({c}). Model mungkin overfitting."],
    ["Test RMSE ({a}) is close to training RMSE ({b}).", "RMSE uji ({a}) mendekati RMSE latih ({b})."],
    ["{#n} samples", "{n} sampel"],
    ["Actual {a}, predicted {b}: {#n} ({p} of actual {c})", "Aktual {a}, prediksi {b}: {n} ({p} dari aktual {c})"],
    ["R² is negative ({x}): on this data the model does worse than always predicting the average.",
        "R² negatif ({x}): pada data ini model lebih buruk daripada selalu memprediksi rata-rata."],
    ["R² of {x} means the model explains about {p} of the variation in {t}.",
        "R² sebesar {x} berarti model menjelaskan sekitar {p} dari variasi pada {t}."],
    ["Scatter plot of actual versus predicted {t}. Points close to the dashed diagonal line are accurate predictions. MAE {a}, RMSE {b}.",
        "Diagram sebar {t} aktual versus prediksi. Titik yang dekat dengan garis diagonal putus-putus adalah prediksi akurat. MAE {a}, RMSE {b}."],
    ["Residual plot: predicted {t} against the error of each prediction. Points scattered evenly around the dashed zero line indicate no systematic bias.",
        "Plot residual: {t} prediksi terhadap error setiap prediksi. Titik yang tersebar merata di sekitar garis nol putus-putus menandakan tidak ada bias sistematis."],
    ["The charts show an evenly spaced sample of {#a} points. The metrics above use all {#b} rows.",
        "Grafik menampilkan sampel {a} titik dengan jarak merata. Metrik di atas memakai seluruh {b} baris."],
    ["Each column is shuffled in turn, and we measure how much worse the model gets. A big drop means the model relies on that column. A value near zero means it barely matters, so you could drop it. Measured on the {b}⟦, which is less reliable than held-out data⟧.",
        "Setiap kolom diacak bergantian, lalu kita ukur seberapa buruk model jadinya. Penurunan besar berarti model bergantung pada kolom itu. Nilai mendekati nol berarti kolom itu hampir tidak penting, jadi bisa dibuang. Diukur pada {b}⟦, yang kurang andal dibanding data yang disisihkan⟧."],
    ["{x} pts", "{x} poin"],
    ["{#a} of {#b} epochs, {x}", "{a} dari {b} epoch, {x}"],
    ["Show {x} in the chart", "Tampilkan {x} di grafik"],
    ["Delete {x}", "Hapus {x}"],
    ["Pick up to {#n} runs with the checkboxes. Runs on different datasets use different loss scales, so compare curves from the same dataset.",
        "Pilih hingga {n} percobaan dengan kotak centang. Percobaan pada dataset berbeda memakai skala loss berbeda, jadi bandingkan kurva dari dataset yang sama."],

    // ---------- Kode sumber ----------
    ["{#n} lines", "{n} baris"],
    ["{x} code preview", "Pratinjau kode {x}"],

    // ---------- Pelatihan gambar ----------
    ["Example: pets/cats/1.jpg and pets/dogs/1.jpg. JPG, PNG, WebP, BMP and GIF files are read and resized to {#a} by {#b} pixels. Up to {#n} images.",
        "Contoh: pets/cats/1.jpg dan pets/dogs/1.jpg. File JPG, PNG, WebP, BMP dan GIF dibaca dan diubah ukurannya menjadi {a} kali {b} piksel. Hingga {n} gambar."],
    [": {#a} images in {#b} classes.⟦ {#c} other files were ignored (not an image, or not inside a class folder).⟧",
        ": {a} gambar dalam {b} kelas.⟦ {c} file lain diabaikan (bukan gambar, atau tidak berada di dalam folder kelas).⟧"],
    [": {#a} images in {#b} class.⟦ {#c} other files were ignored (not an image, or not inside a class folder).⟧",
        ": {a} gambar dalam {b} kelas.⟦ {c} file lain diabaikan (bukan gambar, atau tidak berada di dalam folder kelas).⟧"],

    // ---------- Paling umum (taruh terakhir) ----------
    ["Predicted {x}", "Prediksi {x}"],
    ["Actual {x}", "Aktual {x}"],
    ["{#n}. {x}", "{n}. {x}"],
    ["({x})", "({x})"],
];

// ===================== Entri yang dibuat otomatis =====================
const LOSS_LABELS = [
    "Mean Squared Error (MSE)",
    "Mean Absolute Error (MAE)",
    "Mean Absolute Percentage Error (MAPE)",
    "Mean Squared Logarithmic Error (MSLE)",
    "Categorical Crossentropy",
    "Binary Crossentropy",
    "Sparse Categorical Crossentropy",
    "Hinge",
    "Squared Hinge",
    "Kullback-Leibler Divergence",
    "Poisson",
    "Cosine Proximity",
];
for (const label of LOSS_LABELS) EXACT[`Use ${label}`] = `Gunakan ${label}`;

for (const name of ["MSE", "MAE", "MAPE", "MSLE", "Poisson", "Binary crossentropy", "Hinge", "Squared hinge"]) {
    EXACT[`${name} loss`] = `Loss ${name}`;
}

for (const file of ["train.py", "train.js"]) EXACT[`Download ${file}`] = `Unduh ${file}`;

for (const metric of ["Accuracy", "RMSE"]) {
    for (const [basis, id] of [["test", "uji"], ["validation", "validasi"], ["train", "latih"]]) {
        EXACT[`${metric}, ${basis}`] = `${metric === "Accuracy" ? "Akurasi" : "RMSE"}, ${id}`;
    }
}