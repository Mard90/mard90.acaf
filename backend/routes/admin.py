from fastapi import APIRouter, HTTPException, Depends
from typing import List, Optional
from datetime import datetime, timezone
from models import (
    Activity, ActivityCreate, ActivityUpdate,
    Event, EventCreate, EventUpdate,
    BlogPost, BlogPostCreate, BlogPostUpdate,
    BoardMember, BoardMemberCreate, BoardMemberUpdate,
    Mandate, MandateCreate, MandateUpdate,
    MuseumItem, MuseumItemCreate, MuseumItemUpdate,
    GalleryImage, GalleryImageCreate,
    MarchaYear, MarchaYearCreate, MarchaYearUpdate,
    RepertoireItem, RepertoireItemCreate,
    ContactMessage, SiteConfigUpdate, AdminUser
)
from database import db
from auth import get_current_admin

router = APIRouter(prefix="/api/admin", tags=["Admin"])

# ============ Activities ============
@router.get("/activities", response_model=List[Activity])
async def admin_get_activities(admin: AdminUser = Depends(get_current_admin)):
    activities = await db.activities.find({}, {"_id": 0}).sort("order", 1).to_list(100)
    return activities

@router.post("/activities", response_model=Activity)
async def create_activity(data: ActivityCreate, admin: AdminUser = Depends(get_current_admin)):
    activity = Activity(**data.model_dump())
    doc = activity.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['updated_at'] = doc['updated_at'].isoformat()
    await db.activities.insert_one(doc)
    return activity

@router.put("/activities/{activity_id}", response_model=Activity)
async def update_activity(activity_id: str, data: ActivityUpdate, admin: AdminUser = Depends(get_current_admin)):
    update_data = {k: v for k, v in data.model_dump().items() if v is not None}
    update_data["updated_at"] = datetime.now(timezone.utc).isoformat()
    
    result = await db.activities.update_one({"id": activity_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Atividade não encontrada")
    
    activity = await db.activities.find_one({"id": activity_id}, {"_id": 0})
    return activity

@router.delete("/activities/{activity_id}")
async def delete_activity(activity_id: str, admin: AdminUser = Depends(get_current_admin)):
    result = await db.activities.delete_one({"id": activity_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Atividade não encontrada")
    return {"message": "Atividade eliminada"}

# ============ Events ============
@router.get("/events", response_model=List[Event])
async def admin_get_events(admin: AdminUser = Depends(get_current_admin)):
    events = await db.events.find({}, {"_id": 0}).sort("date", -1).to_list(100)
    return events

@router.post("/events", response_model=Event)
async def create_event(data: EventCreate, admin: AdminUser = Depends(get_current_admin)):
    event = Event(**data.model_dump())
    doc = event.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['updated_at'] = doc['updated_at'].isoformat()
    await db.events.insert_one(doc)
    return event

@router.put("/events/{event_id}", response_model=Event)
async def update_event(event_id: str, data: EventUpdate, admin: AdminUser = Depends(get_current_admin)):
    update_data = {k: v for k, v in data.model_dump().items() if v is not None}
    update_data["updated_at"] = datetime.now(timezone.utc).isoformat()
    
    result = await db.events.update_one({"id": event_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Evento não encontrado")
    
    event = await db.events.find_one({"id": event_id}, {"_id": 0})
    return event

@router.delete("/events/{event_id}")
async def delete_event(event_id: str, admin: AdminUser = Depends(get_current_admin)):
    result = await db.events.delete_one({"id": event_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Evento não encontrado")
    return {"message": "Evento eliminado"}

# ============ Blog ============
@router.get("/blog", response_model=List[BlogPost])
async def admin_get_blog_posts(admin: AdminUser = Depends(get_current_admin)):
    posts = await db.blog_posts.find({}, {"_id": 0}).sort("date", -1).to_list(100)
    return posts

@router.post("/blog", response_model=BlogPost)
async def create_blog_post(data: BlogPostCreate, admin: AdminUser = Depends(get_current_admin)):
    post = BlogPost(**data.model_dump())
    doc = post.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['updated_at'] = doc['updated_at'].isoformat()
    await db.blog_posts.insert_one(doc)
    return post

@router.put("/blog/{post_id}", response_model=BlogPost)
async def update_blog_post(post_id: str, data: BlogPostUpdate, admin: AdminUser = Depends(get_current_admin)):
    update_data = {k: v for k, v in data.model_dump().items() if v is not None}
    update_data["updated_at"] = datetime.now(timezone.utc).isoformat()
    
    result = await db.blog_posts.update_one({"id": post_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Artigo não encontrado")
    
    post = await db.blog_posts.find_one({"id": post_id}, {"_id": 0})
    return post

@router.delete("/blog/{post_id}")
async def delete_blog_post(post_id: str, admin: AdminUser = Depends(get_current_admin)):
    result = await db.blog_posts.delete_one({"id": post_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Artigo não encontrado")
    return {"message": "Artigo eliminado"}

# ============ Board Members ============
@router.get("/board", response_model=List[BoardMember])
async def admin_get_board_members(admin: AdminUser = Depends(get_current_admin)):
    members = await db.board_members.find({}, {"_id": 0}).to_list(500)
    return members

@router.post("/board", response_model=BoardMember)
async def create_board_member(data: BoardMemberCreate, admin: AdminUser = Depends(get_current_admin)):
    member = BoardMember(**data.model_dump())
    doc = member.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.board_members.insert_one(doc)
    return member

@router.put("/board/{member_id}", response_model=BoardMember)
async def update_board_member(member_id: str, data: BoardMemberUpdate, admin: AdminUser = Depends(get_current_admin)):
    update_data = {k: v for k, v in data.model_dump().items() if v is not None}
    
    result = await db.board_members.update_one({"id": member_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Membro não encontrado")
    
    member = await db.board_members.find_one({"id": member_id}, {"_id": 0})
    return member

@router.delete("/board/{member_id}")
async def delete_board_member(member_id: str, admin: AdminUser = Depends(get_current_admin)):
    result = await db.board_members.delete_one({"id": member_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Membro não encontrado")
    return {"message": "Membro eliminado"}

# ============ Mandates ============
@router.get("/mandates", response_model=List[Mandate])
async def admin_get_mandates(admin: AdminUser = Depends(get_current_admin)):
    mandates = await db.mandates.find({}, {"_id": 0}).sort("period", -1).to_list(100)
    return mandates

@router.post("/mandates", response_model=Mandate)
async def create_mandate(data: MandateCreate, admin: AdminUser = Depends(get_current_admin)):
    # If setting as current, unset other current mandates
    if data.current:
        await db.mandates.update_many({}, {"$set": {"current": False}})
    
    mandate = Mandate(**data.model_dump())
    doc = mandate.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.mandates.insert_one(doc)
    return mandate

@router.put("/mandates/{mandate_id}", response_model=Mandate)
async def update_mandate(mandate_id: str, data: MandateUpdate, admin: AdminUser = Depends(get_current_admin)):
    update_data = {k: v for k, v in data.model_dump().items() if v is not None}
    
    # If setting as current, unset other current mandates
    if update_data.get("current"):
        await db.mandates.update_many({"id": {"$ne": mandate_id}}, {"$set": {"current": False}})
    
    result = await db.mandates.update_one({"id": mandate_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Mandato não encontrado")
    
    mandate = await db.mandates.find_one({"id": mandate_id}, {"_id": 0})
    return mandate

@router.delete("/mandates/{mandate_id}")
async def delete_mandate(mandate_id: str, admin: AdminUser = Depends(get_current_admin)):
    # Also delete all board members associated with this mandate
    await db.board_members.delete_many({"mandate_id": mandate_id})
    
    result = await db.mandates.delete_one({"id": mandate_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Mandato não encontrado")
    return {"message": "Mandato e membros associados eliminados"}

# ============ Museum ============
@router.get("/museum", response_model=List[MuseumItem])
async def admin_get_museum_items(admin: AdminUser = Depends(get_current_admin)):
    items = await db.museum_items.find({}, {"_id": 0}).sort("year", 1).to_list(500)
    return items

@router.post("/museum", response_model=MuseumItem)
async def create_museum_item(data: MuseumItemCreate, admin: AdminUser = Depends(get_current_admin)):
    item = MuseumItem(**data.model_dump())
    doc = item.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['updated_at'] = doc['updated_at'].isoformat()
    await db.museum_items.insert_one(doc)
    return item

@router.put("/museum/{item_id}", response_model=MuseumItem)
async def update_museum_item(item_id: str, data: MuseumItemUpdate, admin: AdminUser = Depends(get_current_admin)):
    update_data = {k: v for k, v in data.model_dump().items() if v is not None}
    update_data["updated_at"] = datetime.now(timezone.utc).isoformat()
    
    result = await db.museum_items.update_one({"id": item_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Item não encontrado")
    
    item = await db.museum_items.find_one({"id": item_id}, {"_id": 0})
    return item

@router.delete("/museum/{item_id}")
async def delete_museum_item(item_id: str, admin: AdminUser = Depends(get_current_admin)):
    result = await db.museum_items.delete_one({"id": item_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Item não encontrado")
    return {"message": "Item eliminado"}

# ============ Gallery ============
@router.get("/gallery", response_model=List[GalleryImage])
async def admin_get_gallery(admin: AdminUser = Depends(get_current_admin)):
    images = await db.gallery_images.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return images

@router.post("/gallery", response_model=GalleryImage)
async def create_gallery_image(data: GalleryImageCreate, admin: AdminUser = Depends(get_current_admin)):
    image = GalleryImage(**data.model_dump())
    doc = image.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.gallery_images.insert_one(doc)
    return image

@router.delete("/gallery/{image_id}")
async def delete_gallery_image(image_id: str, admin: AdminUser = Depends(get_current_admin)):
    result = await db.gallery_images.delete_one({"id": image_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Imagem não encontrada")
    return {"message": "Imagem eliminada"}

# ============ Marchas ============
@router.get("/marchas", response_model=List[MarchaYear])
async def admin_get_marchas(admin: AdminUser = Depends(get_current_admin)):
    marchas = await db.marchas.find({}, {"_id": 0}).sort("year", -1).to_list(100)
    return marchas

@router.post("/marchas", response_model=MarchaYear)
async def create_marcha(data: MarchaYearCreate, admin: AdminUser = Depends(get_current_admin)):
    marcha = MarchaYear(**data.model_dump())
    doc = marcha.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['updated_at'] = doc['updated_at'].isoformat()
    await db.marchas.insert_one(doc)
    return marcha

@router.put("/marchas/{marcha_id}", response_model=MarchaYear)
async def update_marcha(marcha_id: str, data: MarchaYearUpdate, admin: AdminUser = Depends(get_current_admin)):
    update_data = {k: v for k, v in data.model_dump().items() if v is not None}
    update_data["updated_at"] = datetime.now(timezone.utc).isoformat()
    
    result = await db.marchas.update_one({"id": marcha_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Marcha não encontrada")
    
    marcha = await db.marchas.find_one({"id": marcha_id}, {"_id": 0})
    return marcha

@router.delete("/marchas/{marcha_id}")
async def delete_marcha(marcha_id: str, admin: AdminUser = Depends(get_current_admin)):
    result = await db.marchas.delete_one({"id": marcha_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Marcha não encontrada")
    return {"message": "Marcha eliminada"}

# ============ Repertoire ============
@router.get("/repertoire", response_model=List[RepertoireItem])
async def admin_get_repertoire(admin: AdminUser = Depends(get_current_admin)):
    items = await db.repertoire.find({}, {"_id": 0}).to_list(500)
    return items

@router.post("/repertoire", response_model=RepertoireItem)
async def create_repertoire_item(data: RepertoireItemCreate, admin: AdminUser = Depends(get_current_admin)):
    item = RepertoireItem(**data.model_dump())
    doc = item.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.repertoire.insert_one(doc)
    return item

@router.delete("/repertoire/{item_id}")
async def delete_repertoire_item(item_id: str, admin: AdminUser = Depends(get_current_admin)):
    result = await db.repertoire.delete_one({"id": item_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Item não encontrado")
    return {"message": "Item eliminado"}

# ============ Contact Messages ============
@router.get("/messages", response_model=List[ContactMessage])
async def get_contact_messages(admin: AdminUser = Depends(get_current_admin)):
    messages = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return messages

@router.put("/messages/{message_id}/read")
async def mark_message_read(message_id: str, admin: AdminUser = Depends(get_current_admin)):
    result = await db.contact_messages.update_one({"id": message_id}, {"$set": {"read": True}})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Mensagem não encontrada")
    return {"message": "Mensagem marcada como lida"}

@router.delete("/messages/{message_id}")
async def delete_message(message_id: str, admin: AdminUser = Depends(get_current_admin)):
    result = await db.contact_messages.delete_one({"id": message_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Mensagem não encontrada")
    return {"message": "Mensagem eliminada"}

# ============ Site Config ============
@router.put("/config/{key}")
async def update_site_config(key: str, data: SiteConfigUpdate, admin: AdminUser = Depends(get_current_admin)):
    result = await db.site_config.update_one(
        {"key": key},
        {"$set": {"value": data.value, "updated_at": datetime.now(timezone.utc).isoformat()}},
        upsert=True
    )
    return {"message": f"Configuração '{key}' atualizada"}

# ============ Admin Users ============
@router.get("/users", response_model=List[AdminUser])
async def get_admin_users(admin: AdminUser = Depends(get_current_admin)):
    if admin.role != "super_admin":
        raise HTTPException(status_code=403, detail="Apenas super admins podem ver utilizadores")
    users = await db.admin_users.find({}, {"_id": 0}).to_list(100)
    return users

@router.post("/users")
async def add_admin_user(email: str, admin: AdminUser = Depends(get_current_admin)):
    if admin.role != "super_admin":
        raise HTTPException(status_code=403, detail="Apenas super admins podem adicionar utilizadores")
    
    # Check if user already exists
    existing = await db.admin_users.find_one({"email": email})
    if existing:
        raise HTTPException(status_code=400, detail="Utilizador já existe")
    
    # Create admin user placeholder (will be filled on first login)
    user = AdminUser(email=email, name=email.split("@")[0])
    doc = user.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.admin_users.insert_one(doc)
    return {"message": f"Utilizador {email} adicionado como admin"}

@router.delete("/users/{user_id}")
async def delete_admin_user(user_id: str, admin: AdminUser = Depends(get_current_admin)):
    if admin.role != "super_admin":
        raise HTTPException(status_code=403, detail="Apenas super admins podem remover utilizadores")
    
    result = await db.admin_users.delete_one({"id": user_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Utilizador não encontrado")
    return {"message": "Utilizador removido"}
