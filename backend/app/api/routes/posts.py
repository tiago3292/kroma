from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import Annotated

from app.api.deps import get_db, get_current_user
from app.crud import post as crud
from app.schemas import post as schema
from app.models.post import Post
from app.models.user import User

router = APIRouter()

@router.post("/", response_model=schema.PostResponse)
def create_post(
    post: schema.PostCreate,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Session = Depends(get_db)
    ):
    return crud.create_post(post, current_user, db)

@router.get("/", response_model=list[schema.PostResponse])
async def fetch_posts(
      current_user: Annotated[User, Depends(get_current_user)],
      db: Session = Depends(get_db)  
    ):
    return crud.list_posts(current_user, db)

@router.get("/{post_id}", response_model=schema.PostResponse)
def get_post(
    post_id: int,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Session = Depends(get_db)
    ):
    return crud.read_post(post_id, current_user, db)

@router.patch("/{post_id}", response_model=schema.PostResponse)
def patch_post(
    post_id: int,
    updated_post: schema.PostUpdate,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Session = Depends(get_db)
    ):
    return crud.patch_posts(post_id, updated_post, current_user, db)

@router.delete("/{post_id}")
def del_post(
    post_id: int,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Session = Depends(get_db)
    ):
    return crud.delete_post(post_id, current_user, db)