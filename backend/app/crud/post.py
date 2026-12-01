from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.post import Post
from app.models.user import User
from app.schemas.post import PostCreate, PostUpdate, Status
from app.services.ai_service import gemini_text, gradio_image

def create_post(post: PostCreate, author: User, db: Session,):
    # Variáveis de teste
    # text_generation = "texto criado"
    # image_generation = "imagem criada"

    text_generation = gemini_text(post.text_prompt)
    image_generation = gradio_image(post.image_prompt)

    new_post = Post(
        image_prompt=post.image_prompt,
        text_prompt=post.text_prompt,
        image=image_generation,
        text=text_generation,
        scheduled_at=None,
        status=Status.DRAFT,
        author_id=author.id
    )

    db.add(new_post)
    db.commit()
    db.refresh(new_post)

    return new_post

def list_posts(author: User, db: Session):
    posts = db.query(Post).filter(Post.author_id == author.id).all()
    return posts

def read_post(post_id: int, author: User, db: Session):
    post = db.query(Post).filter(Post.id == post_id).first()

    if not post:
        raise HTTPException(status_code=404, detail="Post not found.")
    if post.author_id != author.id:
        raise HTTPException(status_code=403, detail="Access denied.")
    
    return post

def patch_posts(post_id: int, updated_post: PostUpdate, author: User, db: Session):
    post = db.query(Post).filter(Post.id == post_id).first()

    if not post:
        raise HTTPException(status_code=404, detail="Post not found.")
    if post.author_id != author.id:
        raise HTTPException(status_code=403, detail="Access denied.")

    post.text = updated_post.text
    post.scheduled_at = updated_post.scheduled_at
    post.status = Status.SCHEDULED

    db.commit()
    db.refresh(post)

    return post

def delete_post(post_id: int, author: User, db: Session):
    post = db.query(Post).filter(Post.id == post_id).first()

    if not post:
        raise HTTPException(status_code=404, detail="Post not found.")
    if post.author_id != author.id:
        raise HTTPException(status_code=403, detail="Access denied.")
    
    db.delete(post)
    db.commit()

    return {"message": "Post deleted successfully"}