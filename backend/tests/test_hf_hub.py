from pathlib import Path
import shutil
from gradio_client import Client

from app.core.config import settings

# Localiza a pasta kroma/backend/app/tests -> .parent vira kroma/backend/app
BASE_APP_DIR = Path(__file__).resolve().parent.parent
STATIC_DIR = BASE_APP_DIR / "static"

# Garante que a pasta static exista (evita erro caso alguém clone o repo sem a pasta vazia)
STATIC_DIR.mkdir(parents=True, exist_ok=True)

client = Client("black-forest-labs/FLUX.1-schnell", token=settings.hf_token)

result = client.predict(
    prompt="A smiley face giving a thumbs up",
    seed=0,
    randomize_seed=True,
    width=500,
    height=500,
    num_inference_steps=4,
    api_name="/infer",
)

caminho_temporario = Path(result[0])

# Define o caminho final (opcional: você pode renomear o arquivo aqui se quiser)
destino_final = STATIC_DIR / caminho_temporario.name

# shutil.move aceita objetos Path e move o arquivo para dentro de static
shutil.move(str(caminho_temporario), str(destino_final))

print(f"Imagem salva em: {destino_final}")