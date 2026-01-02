from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone
import uuid

def generate_id():
    return str(uuid.uuid4())

def utc_now():
    return datetime.now(timezone.utc)

# ============ Site Config ============
class SiteConfig(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=generate_id)
    key: str
    value: str
    updated_at: datetime = Field(default_factory=utc_now)

class SiteConfigUpdate(BaseModel):
    value: str

# ============ Activity ============
class Activity(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=generate_id)
    name: str
    slug: str
    short_description: str
    author: Optional[str] = None
    image: str
    description: str
    has_events: bool = False
    has_music: bool = False
    has_gallery: bool = False
    has_repertoire: bool = False
    has_portfolio: bool = False
    has_by_year: bool = False
    has_gallery_by_year: bool = False
    is_virtual_museum: bool = False
    order: int = 0
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)

class ActivityCreate(BaseModel):
    name: str
    slug: str
    short_description: str
    author: Optional[str] = None
    image: str
    description: str
    has_events: bool = False
    has_music: bool = False
    has_gallery: bool = False
    has_repertoire: bool = False
    has_portfolio: bool = False
    has_by_year: bool = False
    has_gallery_by_year: bool = False
    is_virtual_museum: bool = False
    order: int = 0

class ActivityUpdate(BaseModel):
    name: Optional[str] = None
    slug: Optional[str] = None
    short_description: Optional[str] = None
    author: Optional[str] = None
    image: Optional[str] = None
    description: Optional[str] = None
    has_events: Optional[bool] = None
    has_music: Optional[bool] = None
    has_gallery: Optional[bool] = None
    has_repertoire: Optional[bool] = None
    has_portfolio: Optional[bool] = None
    has_by_year: Optional[bool] = None
    has_gallery_by_year: Optional[bool] = None
    is_virtual_museum: Optional[bool] = None
    order: Optional[int] = None

# ============ Event ============
class Event(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=generate_id)
    title: str
    date: str  # YYYY-MM-DD format
    time: str
    location: str
    description: str
    image: str
    activity_id: Optional[str] = None
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)

class EventCreate(BaseModel):
    title: str
    date: str
    time: str
    location: str
    description: str
    image: str
    activity_id: Optional[str] = None

class EventUpdate(BaseModel):
    title: Optional[str] = None
    date: Optional[str] = None
    time: Optional[str] = None
    location: Optional[str] = None
    description: Optional[str] = None
    image: Optional[str] = None
    activity_id: Optional[str] = None

# ============ Blog Post ============
class BlogPost(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=generate_id)
    title: str
    slug: str
    excerpt: str
    content: str
    author: str
    date: str  # YYYY-MM-DD format
    image: str
    category: str
    published: bool = True
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)

class BlogPostCreate(BaseModel):
    title: str
    slug: str
    excerpt: str
    content: str
    author: str
    date: str
    image: str
    category: str
    published: bool = True

class BlogPostUpdate(BaseModel):
    title: Optional[str] = None
    slug: Optional[str] = None
    excerpt: Optional[str] = None
    content: Optional[str] = None
    author: Optional[str] = None
    date: Optional[str] = None
    image: Optional[str] = None
    category: Optional[str] = None
    published: Optional[bool] = None

# ============ Board Member ============
class BoardMember(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=generate_id)
    name: str
    role: str
    image: Optional[str] = None
    bio: Optional[str] = None
    board_type: str  # direcao, fiscal, assembleia
    mandate_id: str
    order: int = 0
    created_at: datetime = Field(default_factory=utc_now)

class BoardMemberCreate(BaseModel):
    name: str
    role: str
    image: Optional[str] = None
    bio: Optional[str] = None
    board_type: str
    mandate_id: str
    order: int = 0

class BoardMemberUpdate(BaseModel):
    name: Optional[str] = None
    role: Optional[str] = None
    image: Optional[str] = None
    bio: Optional[str] = None
    board_type: Optional[str] = None
    order: Optional[int] = None

# ============ Mandate ============
class Mandate(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=generate_id)
    period: str  # e.g., "2025 - 2029"
    current: bool = False
    created_at: datetime = Field(default_factory=utc_now)

class MandateCreate(BaseModel):
    period: str
    current: bool = False

class MandateUpdate(BaseModel):
    period: Optional[str] = None
    current: Optional[bool] = None

# ============ Museum Item ============
class MuseumItem(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=generate_id)
    title: str
    year: int
    description: str
    image: str
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)

class MuseumItemCreate(BaseModel):
    title: str
    year: int
    description: str
    image: str

class MuseumItemUpdate(BaseModel):
    title: Optional[str] = None
    year: Optional[int] = None
    description: Optional[str] = None
    image: Optional[str] = None

# ============ Gallery Image ============
class GalleryImage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=generate_id)
    url: str
    title: str
    event: Optional[str] = None
    activity_id: str
    year: Optional[int] = None
    created_at: datetime = Field(default_factory=utc_now)

class GalleryImageCreate(BaseModel):
    url: str
    title: str
    event: Optional[str] = None
    activity_id: str
    year: Optional[int] = None

# ============ Marcha (by year) ============
class MarchaYear(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=generate_id)
    year: int
    theme: str
    music: str
    lyrics: str
    audio_url: Optional[str] = None
    gallery: List[str] = []
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)

class MarchaYearCreate(BaseModel):
    year: int
    theme: str
    music: str
    lyrics: str
    audio_url: Optional[str] = None
    gallery: List[str] = []

class MarchaYearUpdate(BaseModel):
    year: Optional[int] = None
    theme: Optional[str] = None
    music: Optional[str] = None
    lyrics: Optional[str] = None
    audio_url: Optional[str] = None
    gallery: Optional[List[str]] = None

# ============ Repertoire ============
class RepertoireItem(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=generate_id)
    title: str
    category: str
    region: str
    activity_id: Optional[str] = None
    created_at: datetime = Field(default_factory=utc_now)

class RepertoireItemCreate(BaseModel):
    title: str
    category: str
    region: str
    activity_id: Optional[str] = None

# ============ Contact Message ============
class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=generate_id)
    name: str
    email: str
    subject: str
    message: str
    read: bool = False
    created_at: datetime = Field(default_factory=utc_now)

class ContactMessageCreate(BaseModel):
    name: str
    email: str
    subject: str
    message: str

# ============ Admin User ============
class AdminUser(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=generate_id)
    email: str
    name: str
    picture: Optional[str] = None
    role: str = "admin"  # admin, super_admin
    created_at: datetime = Field(default_factory=utc_now)
    last_login: Optional[datetime] = None
