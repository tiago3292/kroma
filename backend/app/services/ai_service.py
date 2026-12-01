from google import genai
from gradio_client import Client
import shutil
from pathlib import Path
import uuid

from app.core.config import settings

def gemini_text(prompt):
    client = genai.Client(api_key=settings.gemini_api_key)

    response = client.models.generate_content(
    model="gemini-3.5-flash-lite",
    contents=f"{prompt}. Responda apenas com o texto do post, por favor.",
    )

    return response.text or ""

def gradio_image(prompt):

    BASE_APP_DIR = Path(__file__).resolve().parent.parent
    STATIC_DIR = BASE_APP_DIR / "static"

    STATIC_DIR.mkdir(parents=True, exist_ok=True)

    # Conecta ao Space oficial gratuito do FLUX.1-schnell
    client = Client("HiDream-ai/HiDream-I1-Dev",''' token=settings.hf_token''')

    result = client.predict(
        prompt=prompt,
        aspect_ratio="1:1",
        seed=0,
        api_name="/generate_with_status",
    )

    # O retorno é uma tupla onde o primeiro item é o caminho local da imagem baixada
    caminho_temporario = Path(result[0])

    extensao = caminho_temporario.suffix or ".png"
    novo_nome = f"{uuid.uuid4().hex}{extensao}"
    destino_final = STATIC_DIR / novo_nome
    shutil.move(str(caminho_temporario), str(destino_final))

    return novo_nome