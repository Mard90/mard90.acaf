# ACAF Website - API Contracts

## Overview
Website para a Associação Cultural Amendoeiras em Flor com backoffice para gestão de conteúdos.

## Mock Data Location
- `/app/frontend/src/data/mock.js` - Contains all mock data to be replaced with API calls

## Data Models

### Activity
```json
{
  "id": "string",
  "name": "string",
  "slug": "string",
  "shortDescription": "string",
  "author": "string (optional)",
  "image": "string (URL)",
  "description": "string",
  "hasEvents": "boolean",
  "hasMusic": "boolean",
  "hasGallery": "boolean",
  "hasRepertoire": "boolean",
  "hasPortfolio": "boolean",
  "hasByYear": "boolean",
  "hasGalleryByYear": "boolean",
  "isVirtualMuseum": "boolean",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### Event
```json
{
  "id": "string",
  "title": "string",
  "date": "date",
  "time": "string",
  "location": "string",
  "description": "string",
  "image": "string (URL)",
  "activityId": "string (optional - links to activity)",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### BlogPost
```json
{
  "id": "string",
  "title": "string",
  "slug": "string",
  "excerpt": "string",
  "content": "string (HTML/Markdown)",
  "author": "string",
  "date": "date",
  "image": "string (URL)",
  "category": "string",
  "published": "boolean",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### BoardMember
```json
{
  "id": "string",
  "name": "string",
  "role": "string",
  "image": "string (URL)",
  "board_type": "string (assembleia | fiscal | direcao)",
  "order": "integer",
  "created_at": "datetime"
}
```

### MuseumItem
```json
{
  "id": "string",
  "title": "string",
  "year": "integer",
  "description": "string",
  "image": "string (URL)",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### GalleryImage
```json
{
  "id": "string",
  "url": "string",
  "title": "string",
  "event": "string (optional)",
  "activityId": "string (links to activity)",
  "year": "integer (optional - for yearly galleries)",
  "created_at": "datetime"
}
```

### MarchaYear
```json
{
  "id": "string",
  "year": "integer",
  "theme": "string",
  "music": "string",
  "lyrics": "string (multiline text)",
  "audioUrl": "string (optional URL)",
  "gallery": ["string (URLs)"],
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### RepertoireItem
```json
{
  "id": "string",
  "title": "string",
  "category": "string",
  "region": "string",
  "activityId": "string (optional)",
  "created_at": "datetime"
}
```

### ContactMessage
```json
{
  "id": "string",
  "name": "string",
  "email": "string",
  "subject": "string",
  "message": "string",
  "read": "boolean",
  "created_at": "datetime"
}
```

### SiteConfig
```json
{
  "id": "string",
  "key": "string",
  "value": "string",
  "updated_at": "datetime"
}
```
Keys: name, fullName, description, address, email, whatsappNumbers, facebookUrl, instagramUrl, lat, lng

## API Endpoints

### Public API

#### Activities
- `GET /api/activities` - List all activities
- `GET /api/activities/{slug}` - Get activity by slug

#### Events
- `GET /api/events` - List all events (with optional activity filter)
- `GET /api/events/{id}` - Get event by ID

#### Blog
- `GET /api/blog` - List published posts (with category filter)
- `GET /api/blog/{slug}` - Get post by slug

#### Gallery
- `GET /api/gallery/{activityId}` - Get gallery for activity
- `GET /api/gallery/{activityId}/year/{year}` - Get yearly gallery

#### Museum
- `GET /api/museum` - List museum items

#### Marchas
- `GET /api/marchas` - List all marchas years
- `GET /api/marchas/{year}` - Get marcha by year

#### Board Members
- `GET /api/board` - Get all board members grouped by type

#### Repertoire
- `GET /api/repertoire` - List repertoire items

#### Contact
- `POST /api/contact` - Submit contact form

#### Site Config
- `GET /api/config` - Get site configuration

### Admin API (Protected - requires auth)

#### Activities Management
- `POST /api/admin/activities` - Create activity
- `PUT /api/admin/activities/{id}` - Update activity
- `DELETE /api/admin/activities/{id}` - Delete activity

#### Events Management
- `POST /api/admin/events` - Create event
- `PUT /api/admin/events/{id}` - Update event
- `DELETE /api/admin/events/{id}` - Delete event

#### Blog Management
- `GET /api/admin/blog` - List all posts (including unpublished)
- `POST /api/admin/blog` - Create post
- `PUT /api/admin/blog/{id}` - Update post
- `DELETE /api/admin/blog/{id}` - Delete post

#### Gallery Management
- `POST /api/admin/gallery` - Upload image
- `DELETE /api/admin/gallery/{id}` - Delete image

#### Museum Management
- `POST /api/admin/museum` - Create museum item
- `PUT /api/admin/museum/{id}` - Update museum item
- `DELETE /api/admin/museum/{id}` - Delete museum item

#### Marchas Management
- `POST /api/admin/marchas` - Create marcha year
- `PUT /api/admin/marchas/{id}` - Update marcha year
- `DELETE /api/admin/marchas/{id}` - Delete marcha year

#### Board Members Management
- `POST /api/admin/board` - Add board member
- `PUT /api/admin/board/{id}` - Update board member
- `DELETE /api/admin/board/{id}` - Delete board member

#### Repertoire Management
- `POST /api/admin/repertoire` - Add repertoire item
- `DELETE /api/admin/repertoire/{id}` - Delete repertoire item

#### Contact Messages
- `GET /api/admin/messages` - List all messages
- `PUT /api/admin/messages/{id}/read` - Mark as read
- `DELETE /api/admin/messages/{id}` - Delete message

#### Site Config
- `PUT /api/admin/config` - Update site configuration

### Auth Endpoints
- `GET /api/auth/me` - Get current user (validates session)
- `POST /api/auth/session` - Exchange session_id for session_token
- `POST /api/auth/logout` - Logout user

## Frontend Integration Notes

1. Replace mock imports with API calls using axios
2. Create API service layer in `/app/frontend/src/services/api.js`
3. Add loading states and error handling
4. Implement React Context for auth state
5. Create admin dashboard at `/admin` route (protected)

## Authentication
- Using Emergent Google OAuth
- Session token stored in httpOnly cookie
- Admin users defined by email whitelist or role in database
