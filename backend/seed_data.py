"""
Seed script to populate the database with initial data
Run with: python seed_data.py
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path
from datetime import datetime, timezone
import uuid

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

def generate_id():
    return str(uuid.uuid4())

def utc_now():
    return datetime.now(timezone.utc).isoformat()

async def seed_site_config():
    """Seed site configuration"""
    configs = [
        {"key": "name", "value": "ACAF"},
        {"key": "fullName", "value": "Associação Cultural Amendoeiras em Flor"},
        {"key": "description", "value": "Fundada em 09 de agosto de 2012, nossa organização tem como missão primordial a divulgação da rica cultura de nossa região."},
        {"key": "address", "value": "Rua João de Almeida 24, 8950-414 Altura"},
        {"key": "email", "value": "geral@acaf.pt"},
        {"key": "whatsappNumbers", "value": "965213125,966569275"},
        {"key": "facebookUrl", "value": "https://facebook.com/acaf"},
        {"key": "instagramUrl", "value": "https://instagram.com/acaf"},
        {"key": "lat", "value": "37.17910116536743"},
        {"key": "lng", "value": "-7.501023778951404"},
    ]
    
    for config in configs:
        await db.site_config.update_one(
            {"key": config["key"]},
            {"$set": {"id": generate_id(), "value": config["value"], "updated_at": utc_now()}},
            upsert=True
        )
    print("✓ Site config seeded")

async def seed_activities():
    """Seed activities"""
    activities = [
        {
            "id": generate_id(),
            "name": "Grupo Etnográfico Amendoeiras em Flor",
            "slug": "grupo-etnografico",
            "short_description": "Qualquer povo defende sempre mais os seus costumes do que as leis",
            "author": "Barão de Montesquieu",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/grupo_etnografico.jpg",
            "description": "O Grupo Etnográfico Amendoeiras em Flor dedica-se à preservação e divulgação das tradições culturais da nossa região, através de danças, cantares e trajes tradicionais.",
            "has_events": True,
            "has_music": True,
            "has_gallery": True,
            "order": 1,
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "name": "Escola de Cordas Paco de Lucia",
            "slug": "escola-cordas",
            "short_description": "No hay que plantearse si vas a llegar o no, si te vas a hacer rico o si te vas a hacer famoso. Hay que tocar la guitarra para disfrutar...",
            "author": "Paco de Lucía",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/course/course2.png",
            "description": "A Escola de Cordas Paco de Lucia oferece formação musical em instrumentos de corda, promovendo o talento local e a apreciação pela música.",
            "has_gallery": True,
            "order": 2,
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "name": "Cancioneiro Tradicional",
            "slug": "cancioneiro",
            "short_description": "A mais humilde canção popular, quando imbuída de humanidade, é poesia.",
            "author": "Benedetto Croce",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/course/course3.png",
            "description": "O Cancioneiro Tradicional preserva e divulga as canções tradicionais da nossa região, mantendo viva a nossa herança musical.",
            "has_repertoire": True,
            "has_portfolio": True,
            "order": 3,
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "name": "Aprender com o Passado",
            "slug": "aprender-passado",
            "short_description": "Quando se gosta da vida, gosta-se do passado, porque ele é o presente tal como sobreviveu na memória humana.",
            "author": "Marguerite Yourcenar",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/02/Imagem-WhatsApp-2025-02-20-as-23.58.43_ddd58ad2-rotated.jpg",
            "description": "Através de workshops e atividades educativas, ensinamos as gerações mais novas sobre as tradições e ofícios do passado.",
            "has_gallery": True,
            "order": 4,
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "name": "Carnaval",
            "slug": "carnaval",
            "short_description": "O Carnaval é efémero, mas as lembranças podem durar sempre.",
            "author": "Autor desconhecido",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/carnaval.jpg",
            "description": "Participamos ativamente nas festividades carnavalescas, trazendo alegria e tradição às celebrações locais.",
            "has_gallery_by_year": True,
            "order": 5,
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "name": "Marchas Populares",
            "slug": "marchas",
            "short_description": "As Marchas Populares são uma tradição que une a comunidade em celebração.",
            "author": "",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/foto_marchas.png",
            "description": "As nossas Marchas Populares celebram os Santos Populares com música, dança e trajes coloridos.",
            "has_by_year": True,
            "order": 6,
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "name": "Biblioteca",
            "slug": "biblioteca",
            "short_description": "O livro é um mudo que fala, um surdo que responde, um cego que guia, um morto que vive.",
            "author": "Padre António Vieira",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/foto_biblioteca-scaled.jpg",
            "description": "A nossa biblioteca preserva obras literárias e documentos históricos sobre a cultura e história local.",
            "has_gallery": True,
            "order": 7,
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "name": "Núcleo Museológico",
            "slug": "nucleo-museologico",
            "short_description": "Não se preservam apenas objetos, mas a alma de uma cultura.",
            "author": "Autor desconhecido",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/foto_museo-scaled.jpg",
            "description": "O nosso museu virtual apresenta peças históricas e artefactos que contam a história da nossa região.",
            "is_virtual_museum": True,
            "order": 8,
            "created_at": utc_now(),
            "updated_at": utc_now()
        }
    ]
    
    for activity in activities:
        await db.activities.update_one(
            {"slug": activity["slug"]},
            {"$set": activity},
            upsert=True
        )
    print("✓ Activities seeded")

async def seed_events():
    """Seed events"""
    events = [
        {
            "id": generate_id(),
            "title": "Festival de Folclore 2025",
            "date": "2025-09-15",
            "time": "15:00",
            "location": "Altura",
            "description": "Grande festival anual de folclore com grupos convidados de todo o país.",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/22012025.jpg",
            "activity_id": None,
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "title": "Concerto de Guitarra",
            "date": "2025-10-20",
            "time": "21:00",
            "location": "Auditório Municipal",
            "description": "Concerto dos alunos da Escola de Cordas Paco de Lucia.",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/event/event2.png",
            "activity_id": None,
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "title": "Noite de Fados",
            "date": "2025-11-08",
            "time": "20:30",
            "location": "Sede ACAF",
            "description": "Uma noite dedicada ao fado e às canções tradicionais portuguesas.",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/grupo_etnografico.jpg",
            "activity_id": None,
            "created_at": utc_now(),
            "updated_at": utc_now()
        }
    ]
    
    for event in events:
        await db.events.insert_one(event)
    print("✓ Events seeded")

async def seed_blog_posts():
    """Seed blog posts"""
    posts = [
        {
            "id": generate_id(),
            "title": "Festival de Verão 2025 foi um Sucesso",
            "slug": "festival-verao-2025-sucesso",
            "excerpt": "O nosso festival anual superou todas as expectativas com a participação de centenas de visitantes.",
            "content": "O Festival de Verão 2025 da ACAF foi um verdadeiro sucesso. Durante três dias, a nossa associação recebeu centenas de visitantes que puderam apreciar as nossas tradições culturais. A ACAF continua a desenvolver o seu trabalho de preservação e divulgação da cultura tradicional portuguesa.",
            "author": "Direção ACAF",
            "date": "2025-07-28",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/grupo_etnografico.jpg",
            "category": "Eventos",
            "published": True,
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "title": "Novos Instrumentos para a Escola de Cordas",
            "slug": "novos-instrumentos-escola-cordas",
            "excerpt": "A escola recebeu novos instrumentos que irão beneficiar os nossos alunos.",
            "content": "Graças ao apoio dos nossos sócios e parceiros, a Escola de Cordas Paco de Lucia recebeu um conjunto de novos instrumentos. Agradecemos a todos os que contribuíram para este importante investimento na formação musical dos nossos jovens.",
            "author": "Coordenação Musical",
            "date": "2025-06-15",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/course/course2.png",
            "category": "Notícias",
            "published": True,
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "title": "Workshops de Artesanato Tradicional",
            "slug": "workshops-artesanato-tradicional",
            "excerpt": "Aprenda técnicas ancestrais com os nossos mestres artesãos.",
            "content": "A ACAF irá realizar uma série de workshops dedicados às artes tradicionais da nossa região. Venha aprender técnicas de tecelagem, olaria e cestaria com mestres artesãos locais.",
            "author": "Equipa Cultural",
            "date": "2025-05-20",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/02/Imagem-WhatsApp-2025-02-20-as-23.58.43_ddd58ad2-rotated.jpg",
            "category": "Atividades",
            "published": True,
            "created_at": utc_now(),
            "updated_at": utc_now()
        }
    ]
    
    for post in posts:
        await db.blog_posts.update_one(
            {"slug": post["slug"]},
            {"$set": post},
            upsert=True
        )
    print("✓ Blog posts seeded")

async def seed_mandates_and_board():
    """Seed mandates and board members"""
    # Current mandate
    current_mandate_id = generate_id()
    await db.mandates.update_one(
        {"period": "2025 - 2029"},
        {"$set": {
            "id": current_mandate_id,
            "period": "2025 - 2029",
            "current": True,
            "created_at": utc_now()
        }},
        upsert=True
    )
    
    # Get the mandate id
    mandate = await db.mandates.find_one({"period": "2025 - 2029"})
    current_mandate_id = mandate["id"]
    
    # Board members for current mandate
    board_members = [
        # Direção
        {"name": "Humberto", "role": "Presidente", "board_type": "direcao", "order": 1, "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/490299212_10224409088609535_3395465171619355036_n.jpg", "bio": "Presidente da Direção da ACAF, lidera a equipa executiva e representa a associação em eventos e parcerias institucionais."},
        {"name": "Zelinda", "role": "Vice-Presidente", "board_type": "direcao", "order": 2, "image": "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/teacher/teacher2.png", "bio": "Vice-Presidente da Direção, colabora diretamente com o Presidente na gestão das atividades."},
        {"name": "Nuno", "role": "Tesoureiro", "board_type": "direcao", "order": 3, "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/Imagem-WhatsApp-2025-04-12-as-19.24.55_08820420.jpg", "bio": "Tesoureiro da ACAF, responsável pela gestão financeira."},
        {"name": "Madalena", "role": "Secretário", "board_type": "direcao", "order": 4, "image": "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/teacher/teacher4.png", "bio": "Secretária da Direção, gere a correspondência e documentação."},
        {"name": "Cristina", "role": "Vogal", "board_type": "direcao", "order": 5, "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/488755974_10224409091489607_5131844936265849787_n.jpg", "bio": "Vogal da Direção, participa nas reuniões e contribui para decisões estratégicas."},
        # Conselho Fiscal
        {"name": "Maria de Fátima da Conceição Lourenço Cristina", "role": "Presidente", "board_type": "fiscal", "order": 1, "bio": "Presidente do Conselho Fiscal."},
        {"name": "Rita Maria Fernandes Germano de Jesus", "role": "Secretário", "board_type": "fiscal", "order": 2, "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/489928103_10224409085089447_1353831305886073719_n.jpg", "bio": "Secretária do Conselho Fiscal."},
        {"name": "Maria Raquel de Sousa Noias da Conceição", "role": "Relator", "board_type": "fiscal", "order": 3, "bio": "Relatora do Conselho Fiscal."},
        # Assembleia Geral
        {"name": "Maria Idalina Gonçalves Rodrigues dos Santos Pereira", "role": "Presidente", "board_type": "assembleia", "order": 1, "bio": "Presidente da Assembleia Geral."},
        {"name": "Corália Maria Nunes Ribeiro Serafim", "role": "Secretário", "board_type": "assembleia", "order": 2, "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/487221205_10224409091889617_2647309667309049096_n.jpg", "bio": "Secretária da Assembleia Geral."},
        {"name": "Joaquim Emanuel Cerejo Seabra", "role": "Vogal", "board_type": "assembleia", "order": 3, "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/Imagem-WhatsApp-2025-04-12-as-19.44.38_b06ec94f.jpg", "bio": "Vogal da Assembleia Geral."},
    ]
    
    for member in board_members:
        await db.board_members.update_one(
            {"name": member["name"], "mandate_id": current_mandate_id},
            {"$set": {
                "id": generate_id(),
                "mandate_id": current_mandate_id,
                "created_at": utc_now(),
                **member
            }},
            upsert=True
        )
    
    print("✓ Mandates and board members seeded")

async def seed_museum():
    """Seed museum items"""
    items = [
        {
            "id": generate_id(),
            "title": "Traje Tradicional Feminino",
            "year": 1920,
            "description": "Traje tradicional feminino usado nas festas populares do início do século XX. Confeccionado em linho e algodão, com bordados feitos à mão representando motivos florais típicos da região.",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/grupo_etnografico.jpg",
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "title": "Viola Campaniça",
            "year": 1890,
            "description": "Instrumento musical tradicional do Alentejo e Algarve. Esta viola pertenceu a um músico local e foi utilizada em serenatas e festas populares.",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/course/course2.png",
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "title": "Tear Manual",
            "year": 1850,
            "description": "Tear manual em madeira utilizado para tecer mantas e tapetes. Peça rara que demonstra a habilidade dos artesãos locais.",
            "image": "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/02/Imagem-WhatsApp-2025-02-20-as-23.58.43_ddd58ad2-rotated.jpg",
            "created_at": utc_now(),
            "updated_at": utc_now()
        }
    ]
    
    for item in items:
        await db.museum_items.insert_one(item)
    print("✓ Museum items seeded")

async def seed_marchas():
    """Seed marchas"""
    marchas = [
        {
            "id": generate_id(),
            "year": 2024,
            "theme": "Amor à Terra",
            "music": "Compositor Local",
            "lyrics": "Ó terra minha querida,\nDe sol e mar a brilhar,\nNas marchas vamos cantando,\nA nossa história a contar...",
            "gallery": ["https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/foto_marchas.png"],
            "created_at": utc_now(),
            "updated_at": utc_now()
        },
        {
            "id": generate_id(),
            "year": 2023,
            "theme": "Tradições Algarvias",
            "music": "Maestro Regional",
            "lyrics": "Algarve de sol dourado,\nDe gente hospitaleira,\nCantamos com alegria,\nA nossa terra inteira...",
            "gallery": ["https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/foto_marchas.png"],
            "created_at": utc_now(),
            "updated_at": utc_now()
        }
    ]
    
    for marcha in marchas:
        await db.marchas.update_one(
            {"year": marcha["year"]},
            {"$set": marcha},
            upsert=True
        )
    print("✓ Marchas seeded")

async def seed_repertoire():
    """Seed repertoire"""
    items = [
        {"title": "Bailinho da Madeira", "category": "Tradicional", "region": "Madeira"},
        {"title": "Corridinho Algarvio", "category": "Tradicional", "region": "Algarve"},
        {"title": "Vira do Minho", "category": "Tradicional", "region": "Minho"},
        {"title": "Fandango Ribatejano", "category": "Tradicional", "region": "Ribatejo"},
    ]
    
    for item in items:
        await db.repertoire.update_one(
            {"title": item["title"]},
            {"$set": {"id": generate_id(), "created_at": utc_now(), **item}},
            upsert=True
        )
    print("✓ Repertoire seeded")

async def main():
    print("🌱 Starting database seed...")
    
    # Clear existing data (optional - comment out if you want to preserve data)
    # await db.activities.delete_many({})
    # await db.events.delete_many({})
    # await db.blog_posts.delete_many({})
    # await db.mandates.delete_many({})
    # await db.board_members.delete_many({})
    # await db.museum_items.delete_many({})
    # await db.marchas.delete_many({})
    # await db.repertoire.delete_many({})
    
    await seed_site_config()
    await seed_activities()
    await seed_events()
    await seed_blog_posts()
    await seed_mandates_and_board()
    await seed_museum()
    await seed_marchas()
    await seed_repertoire()
    
    print("✅ Database seeded successfully!")
    client.close()

if __name__ == "__main__":
    asyncio.run(main())
