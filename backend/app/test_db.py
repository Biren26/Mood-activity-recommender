import asyncio
import traceback
from app.database import engine
from sqlalchemy import text

async def test_connection():
    try:
        async with engine.connect() as conn:
            result = await conn.execute(text("SELECT 1"))
            print("[SUCCESS] Connection successful!")
            print(f"Result: {result.scalar()}")
    except Exception as e:
        print(f"[ERROR] Connection failed:")
        traceback.print_exc()
    finally:
        await engine.dispose()

if __name__ == "__main__":
    asyncio.run(test_connection())