from google import genai
from gradio_client import Client
import shutil
from pathlib import Path

from app.core.config import settings

def gemini_text(prompt):
    client = genai.Client(api_key=settings.gemini_api_key)

    response = client.models.generate_content(
    model="gemini-3.5-flash-lite",
    contents=prompt,
    )

    return response.text or ""

def gradio_image(prompt):

    BASE_APP_DIR = Path(__file__).resolve().parent.parent
    STATIC_DIR = BASE_APP_DIR / "static"

    STATIC_DIR.mkdir(parents=True, exist_ok=True)

    # Conecta ao Space oficial gratuito do FLUX.1-schnell
    client = Client("black-forest-labs/FLUX.1-schnell", token=settings.hf_token)

    result = client.predict(
        prompt=prompt,
        seed=0,
        randomize_seed=True,
        width=500,
        height=500,
        num_inference_steps=4,
        api_name="/infer"
    )

    # O retorno é uma tupla onde o primeiro item é o caminho local da imagem baixada
    caminho_temporario = Path(result[0])
    destino_final = STATIC_DIR / caminho_temporario.name
    shutil.move(str(caminho_temporario), str(destino_final))

    return str(destino_final)