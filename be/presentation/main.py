from fastapi import FastAPI
from infra.database.database import lifespan
from presentation.routes import auth_router, files_router

app = FastAPI(
    lifespan=lifespan,
    title="ContabHub File Management API",
    description="API for managing files and folders in ContabHub",
    version="1.0.0",
)
app.include_router(auth_router)
app.include_router(files_router)


@app.get("/", tags=["*"])
def health_check():
    return {
        "status": "healthy",
        "service": "ContabHub File Management API",
        "version": "1.0.0",
    }
