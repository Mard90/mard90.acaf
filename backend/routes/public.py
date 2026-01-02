from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from models import (
    Activity, Event, BlogPost, BoardMember, Mandate,
    MuseumItem, GalleryImage, MarchaYear, RepertoireItem,
    ContactMessage, ContactMessageCreate
)
from database import db
from datetime import datetime, timezone

router = APIRouter(prefix="/api", tags=["Public"])

# ============ Activities ============
@router.get("/activities", response_model=List[Activity])
async def get_activities():
    activities = await db.activities.find({}, {"_id": 0}).sort("order", 1).to_list(100)
    return activities

@router.get("/activities/{slug}", response_model=Activity)
async def get_activity_by_slug(slug: str):
    activity = await db.activities.find_one({"slug": slug}, {"_id": 0})
    if not activity:
        raise HTTPException(status_code=404, detail="Atividade não encontrada")
    return activity

# ============ Events ============
@router.get("/events", response_model=List[Event])
async def get_events(activity_id: Optional[str] = Query(None)):
    query = {}
    if activity_id:
        query["activity_id"] = activity_id
    events = await db.events.find(query, {"_id": 0}).sort("date", -1).to_list(100)
    return events

@router.get("/events/{event_id}", response_model=Event)
async def get_event(event_id: str):
    event = await db.events.find_one({"id": event_id}, {"_id": 0})
    if not event:
        raise HTTPException(status_code=404, detail="Evento não encontrado")
    return event

# ============ Blog ============
@router.get("/blog", response_model=List[BlogPost])
async def get_blog_posts(category: Optional[str] = Query(None)):
    query = {"published": True}
    if category:
        query["category"] = category
    posts = await db.blog_posts.find(query, {"_id": 0}).sort("date", -1).to_list(100)
    return posts

@router.get("/blog/{slug}", response_model=BlogPost)
async def get_blog_post(slug: str):
    # Try by slug first, then by id
    post = await db.blog_posts.find_one({"$or": [{"slug": slug}, {"id": slug}], "published": True}, {"_id": 0})
    if not post:
        raise HTTPException(status_code=404, detail="Artigo não encontrado")
    return post

# ============ Board Members ============
@router.get("/board")
async def get_board_members():
    # Get current mandate
    current_mandate = await db.mandates.find_one({"current": True}, {"_id": 0})
    if not current_mandate:
        return {"direcao": {"title": "Direção", "members": []}, "fiscal": {"title": "Conselho Fiscal", "members": []}, "assembleia": {"title": "Assembleia Geral", "members": []}}
    
    members = await db.board_members.find({"mandate_id": current_mandate["id"]}, {"_id": 0}).sort("order", 1).to_list(100)
    
    result = {
        "direcao": {"title": "Direção", "members": []},
        "fiscal": {"title": "Conselho Fiscal", "members": []},
        "assembleia": {"title": "Assembleia Geral", "members": []}
    }
    
    for member in members:
        if member["board_type"] in result:
            result[member["board_type"]]["members"].append(member)
    
    return result

@router.get("/mandates")
async def get_all_mandates():
    mandates = await db.mandates.find({}, {"_id": 0}).sort("period", -1).to_list(100)
    
    result = []
    for mandate in mandates:
        members = await db.board_members.find({"mandate_id": mandate["id"]}, {"_id": 0}).sort("order", 1).to_list(100)
        
        mandate_data = {
            "period": mandate["period"],
            "current": mandate["current"],
            "direcao": {"title": "Direção", "members": []},
            "fiscal": {"title": "Conselho Fiscal", "members": []},
            "assembleia": {"title": "Assembleia Geral", "members": []}
        }
        
        for member in members:
            if member["board_type"] in mandate_data:
                mandate_data[member["board_type"]]["members"].append(member)
        
        result.append(mandate_data)
    
    return result

# ============ Gallery ============
@router.get("/gallery/{activity_id}", response_model=List[GalleryImage])
async def get_gallery(activity_id: str, year: Optional[int] = Query(None)):
    query = {"activity_id": activity_id}
    if year:
        query["year"] = year
    images = await db.gallery_images.find(query, {"_id": 0}).sort("created_at", -1).to_list(500)
    return images

# ============ Museum ============
@router.get("/museum", response_model=List[MuseumItem])
async def get_museum_items():
    items = await db.museum_items.find({}, {"_id": 0}).sort("year", 1).to_list(500)
    return items

# ============ Marchas ============
@router.get("/marchas", response_model=List[MarchaYear])
async def get_marchas():
    marchas = await db.marchas.find({}, {"_id": 0}).sort("year", -1).to_list(100)
    return marchas

@router.get("/marchas/{year}", response_model=MarchaYear)
async def get_marcha_by_year(year: int):
    marcha = await db.marchas.find_one({"year": year}, {"_id": 0})
    if not marcha:
        raise HTTPException(status_code=404, detail="Marcha não encontrada")
    return marcha

# ============ Repertoire ============
@router.get("/repertoire", response_model=List[RepertoireItem])
async def get_repertoire(activity_id: Optional[str] = Query(None)):
    query = {}
    if activity_id:
        query["activity_id"] = activity_id
    items = await db.repertoire.find(query, {"_id": 0}).to_list(500)
    return items

# ============ Contact ============
@router.post("/contact", response_model=ContactMessage)
async def submit_contact(data: ContactMessageCreate):
    message = ContactMessage(**data.model_dump())
    doc = message.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_messages.insert_one(doc)
    return message

# ============ Site Config ============
@router.get("/config")
async def get_site_config():
    configs = await db.site_config.find({}, {"_id": 0}).to_list(100)
    result = {}
    for config in configs:
        result[config["key"]] = config["value"]
    return result
