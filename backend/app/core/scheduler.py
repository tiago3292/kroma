from contextlib import asynccontextmanager
from datetime import datetime, timezone

from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.jobstores.sqlalchemy import SQLAlchemyJobStore
from sqlalchemy import select

from app.db.session import SessionLocal
from app.models.post import Post
from app.schemas.post import Status
from app.core.config import settings

scheduler = BackgroundScheduler()

def fetch_scheduled():
    db = SessionLocal()
    posts = db.scalars(
                select(Post).where(
                    Post.status == Status.SCHEDULED,
                    Post.scheduled_at <= datetime.now(timezone.utc),
                )
            ).all()
    try:
        for p in posts:
            p.status = Status.PUBLISHED
            db.commit()
            print(f'[SUCESSO]: Post ID {p.id} do usuário {p.author.username} '
                  f'publicado às {datetime.now().strftime("%H:%M:%S")}')
    except Exception:
        db.rollback()
        for p in posts:
            p.status = Status.FAILED
        db.commit()
        print("[FALHA]: Algo deu errado")
    finally:
        db.close()

@asynccontextmanager
async def lifespan(app):
    scheduler.add_jobstore(SQLAlchemyJobStore(url=settings.database_url))
    scheduler.add_job(
        fetch_scheduled,
        "interval",
        minutes=1,
        id="fetch_scheduled",
        replace_existing=True,
    )
    scheduler.start()
    yield
    scheduler.shutdown()