# WASTAL : AI Powered Waste Classification Web Application

**WASTAL** is an AI-powered waste classification web application designed to automatically identify and classify waste into two categories: **Organic** and **Recyclable** using Deep Learning and Computer Vision.

The application leverages a Convolutional Neural Network (CNN) trained from scratch to perform image-based waste classification. Users can upload images or capture waste images directly through a webcam for interactive waste classification.

## Features

- **Image Classification:** Automatically classifies waste images into Organic or Recyclable categories.
- **Image Upload:** Upload waste images directly through the web interface.
- **Webcam Detection:** Capture waste images using a webcam for classification.
- **Deep Learning Model:** Utilizes a CNN architecture developed and trained from scratch.
- **REST API:** Integrates the model with the frontend through a FastAPI backend.
- **Interactive Interface:** Provides a user-friendly interface for waste classification.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Python, FastAPI |
| Deep Learning | PyTorch |
| Computer Vision | Pillow, Torchvision |
| Model Architecture | Convolutional Neural Network (CNN) |
| API Communication | REST API |

## Dataset

WASTAL uses the Waste Classification dataset containing images of two waste categories.

| Dataset | Organic | Recyclable | Total |
|---|---:|---:|---:|
| Training | 12,565 | 9,999 | 22,564 |
| Testing | 1,401 | 1,112 | 2,513 |
| **Total** | **13,966** | **11,111** | **25,077** |

### Classification Categories

| Label | Category | Description |
|---|---|---|
| O | Organic | Biodegradable waste, such as food scraps and natural materials. |
| R | Recyclable | Waste materials that can be processed and reused, such as plastic, paper, and metal. |

## Model Architecture

WASTAL employs a Convolutional Neural Network (CNN) trained from scratch for binary image classification.

The model processes input images through convolutional and pooling operations to extract relevant visual features before generating classification predictions.

**Model Pipeline:**

1. Input image acquisition.
2. Image preprocessing and resizing.
3. Feature extraction using convolutional layers.
4. Spatial dimension reduction through pooling.
5. Feature representation using fully connected layers.
6. Binary classification into Organic or Recyclable.

## System Architecture

WASTAL implements a client-server architecture that integrates a React-based frontend, a FastAPI backend, and a PyTorch-based deep learning model. Each component has a dedicated responsibility to ensure a structured and efficient classification workflow.

**1. Frontend Layer**

The frontend is developed using React and TypeScript to provide an interactive user interface. Users can submit waste images through two input methods: uploading an image from their device or capturing an image directly using a webcam. The frontend communicates with the backend through HTTP requests and displays the classification results, including the predicted waste category and confidence score.

**2. Backend Layer**

The backend is developed using Python and FastAPI, serving as the communication layer between the frontend and the deep learning model. It receives image data through REST API endpoints, validates the input, performs the required image preprocessing, and passes the processed image to the model for inference. After receiving the prediction, the backend formats the output into a structured JSON response and sends it back to the frontend.

**3. Deep Learning Layer**

The deep learning layer uses a CNN architecture implemented with PyTorch and trained from scratch. The model extracts visual features from the input image through convolutional and pooling operations before performing binary classification. The inference process generates prediction scores for the Organic and Recyclable categories, which are subsequently used to determine the final predicted class.

**Classification Workflow:**

```text
User Input
    |
    v
React Frontend
    |
    | HTTP Request (Image)
    v
FastAPI Backend
    |
    v
Image Preprocessing
    |
    v
CNN Model (PyTorch)
    |
    v
Waste Classification
    |
    v
Prediction Result
    |
    v
FastAPI Response (JSON)
    |
    v
React Frontend
    |
    v
Result Visualization
```

This architecture separates user interaction, API processing, and model inference into distinct components, making the application easier to maintain, test, and extend.

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/your-username/wastal.git
cd wastal
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the environment:

**Windows:**
```bash
venv\Scripts\activate
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the FastAPI server:

```bash
uvicorn main:app --reload
```

The API documentation will be available at:

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Access the application through the local development URL provided by the frontend framework.

## Model Training

The CNN model is developed and trained using PyTorch.

The training pipeline includes:

- Dataset exploration and analysis.
- Duplicate detection and data cleaning.
- Image resizing and RGB conversion.
- Image normalization.
- Data augmentation.
- Model training and validation.
- Model evaluation and performance analysis.
- Model checkpoint saving.

## Evaluation Metrics

The model's performance can be evaluated using the following classification metrics:

- Accuracy
- Precision
- Recall
- F1-Score
- Confusion Matrix

These metrics provide an overview of the model's classification performance across both waste categories.

## Future Improvements

- Improve classification performance through hyperparameter optimization.
- Explore more advanced CNN architectures.
- Implement model explainability using Grad-CAM.
- Expand the classification categories.
- Optimize inference latency for real-time applications.
- Deploy the application to a cloud environment.

## Author

**WASTAL — AI-Powered Waste Classification**

Developed as an Artificial Intelligence and Computer Vision project.

---

*WASTAL aims to support smarter waste management through the application of Deep Learning and Computer Vision.*
