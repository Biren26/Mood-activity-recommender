"""
Populates the `activities` table with one entry per category referenced in
app/core/rules.py. Without this, /recommend/ has nothing to return and will
404 on a fresh database.

Run once after the tables are created (main.py creates them on startup):
    python seed.py
"""
from app.database import SessionLocal
from app.models import Activity

ACTIVITIES = [
    {"name": "Yoga Flow", "category": "yoga", "description": "A gentle flow to release physical tension and quiet the mind.", "duration_minutes": 15, "intensity_level": "medium"},
    {"name": "Calm Music", "category": "music", "description": "A curated playlist to help settle your mood.", "duration_minutes": 0, "intensity_level": "low"},
    {"name": "Guided Meditation", "category": "meditation", "description": "A short guided session to find inner peace.", "duration_minutes": 10, "intensity_level": "low"},
    {"name": "Journaling", "category": "journaling", "description": "Reflect and express what's on your mind.", "duration_minutes": 10, "intensity_level": "low"},
    {"name": "Study Focus", "category": "study", "description": "A structured block to stay productive.", "duration_minutes": 30, "intensity_level": "medium"},
    {"name": "Light Exercise", "category": "exercise", "description": "A quick movement session to boost your mood.", "duration_minutes": 15, "intensity_level": "high"},
    {"name": "Call a Friend", "category": "social", "description": "Reach out and connect with someone you trust.", "duration_minutes": 15, "intensity_level": "medium"},
    {"name": "Box Breathing", "category": "breathing", "description": "A simple 4-4-4-4 breathing pattern to calm your nervous system.", "duration_minutes": 5, "intensity_level": "low"},
    {"name": "5-Senses Grounding", "category": "grounding", "description": "Notice 5 things you can see, hear, and feel to anchor yourself.", "duration_minutes": 5, "intensity_level": "low"},
    {"name": "Nature Walk", "category": "nature_walk", "description": "Step outside and get some fresh air and light movement.", "duration_minutes": 20, "intensity_level": "medium"},
    {"name": "Rest & Recharge", "category": "rest", "description": "Give yourself permission to lie down and do nothing.", "duration_minutes": 20, "intensity_level": "low"},
    {"name": "Creative Sketching", "category": "creative", "description": "Doodle or sketch freely with no pressure to make it good.", "duration_minutes": 15, "intensity_level": "medium"},
]


def seed():
    db = SessionLocal()
    try:
        existing_categories = {a.category for a in db.query(Activity).all()}
        added = 0
        for item in ACTIVITIES:
            if item["category"] in existing_categories:
                continue
            db.add(Activity(**item))
            added += 1
        db.commit()
        print(f"Seeded {added} new activities ({len(ACTIVITIES) - added} categories already had one).")
    finally:
        db.close()


if __name__ == "__main__":
    seed()