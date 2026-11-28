from fastapi import FastAPI
from contextlib import asynccontextmanager
from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.jobstores.sqlalchemy import SQLAlchemyJobStore
from sqlalchemy import select
from datetime import datetime, timezone, time

from app.db.session import SessionLocal
from app.models.post import Post
from app.models.user import User
from app.schemas.post import Status, PostResponse
from app.core.config import settings

scheduler = BackgroundScheduler()

counter = 0

def job_counter():
    global counter
    print(counter)
    counter = counter + 1

def fetch_scheduled():
    db = SessionLocal()
    posts = db.scalars(select(Post).where(Post.status == Status.SCHEDULED, Post.scheduled_at <= datetime.now(timezone.utc))).all()
    try:
        #items = [PostResponse.model_validate(p).model_dump() for p in posts]
        #summary = [f"{p.id}, {p.status}, {p.scheduled_at}" for p in posts]
        #print(summary)
        for p in posts:
            p.status = Status.PUBLISHED
            db.commit()
            print(f"[SUCESSO]: Post ID {p.id} do usuário {p.author.username} publicado às {datetime.now().strftime("%H:%M:%S")}")
    except:
        for p in posts:
            p.status = Status.PUBLISHED
            print("[FALHA]: Algo deu errado")
    finally:
        db.close()

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("app started :^)")
    scheduler.add_jobstore(SQLAlchemyJobStore(url=settings.database_url))
    scheduler.add_job(
        fetch_scheduled,
        "interval",
        seconds=5,
        id="fetch_scheduled",
        replace_existing=True,
        #id e replace_existing evitam acúmulo de jobs no sqlalchemyjobstore
        )
    scheduler.start()
    yield
    print("app stopped >_>")
    scheduler.shutdown()

app = FastAPI(lifespan=lifespan)