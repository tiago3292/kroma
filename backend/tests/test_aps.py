from fastapi import FastAPI
from contextlib import asynccontextmanager
from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.jobstores.sqlalchemy import SQLAlchemyJobStore

from app.db.session import SessionLocal
from app.models.post import Post
from app.models.user import User
from app.schemas.post import Status
from app.core.config import settings

scheduler = BackgroundScheduler()

counter = 0

def job_counter():
    global counter
    print(counter)
    counter = counter + 1

def fetch_scheduled():
    db = SessionLocal()
    try:
        posts = db.query(Post).filter(Post.status == Status.SCHEDULED).all()
        print(str(posts))
    finally:
        db.close()

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("app started :^)")
    scheduler.add_jobstore(SQLAlchemyJobStore(url=settings.database_url))
    scheduler.add_job(
        fetch_scheduled,
        "interval",
        seconds=10,
        id="fetch_scheduled",
        replace_existing=True,
        #id e replace_existing evitam acúmulo de jobs no sqlalchemyjobstore
        )
    scheduler.start()
    yield
    print("app stopped >_>")
    scheduler.shutdown()

app = FastAPI(lifespan=lifespan)