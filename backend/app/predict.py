
import torch
from PIL import Image
from torchvision import transforms

from app.model import model, DEVICE


# Class mapping
CLASS_NAMES = {
    0: "Organic",
    1: "Recyclable"
}


# Image preprocessing
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])


def predict_image(image: Image.Image):
    # Convert image to RGB
    image = image.convert("RGB")

    # Preprocessing
    image_tensor = transform(image)

    # Add batch dimension
    image_tensor = image_tensor.unsqueeze(0).to(DEVICE)

    # Model inference
    with torch.inference_mode():
        outputs = model(image_tensor)

        probabilities = torch.softmax(outputs, dim=1)

        confidence, predicted_class = torch.max(
            probabilities, dim=1
        )

    # Extract prediction
    class_id = predicted_class.item()
    confidence_score = confidence.item()

    return {
        "class": CLASS_NAMES[class_id],
        "class_id": class_id,
        "confidence": round(confidence_score, 4)
    }
