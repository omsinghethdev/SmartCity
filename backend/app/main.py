from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.api import admin, auth, citizen, public
from app.core.config import settings

app = FastAPI(title=settings.app_name, debug=settings.debug)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

upload_root = Path(settings.upload_dir)
upload_root.mkdir(parents=True, exist_ok=True)
app.mount(
    settings.upload_url_prefix,
    StaticFiles(directory=upload_root),
    name="uploads",
)

app.include_router(auth.router, prefix="/api")
app.include_router(citizen.router, prefix="/api")
app.include_router(admin.router, prefix="/api")
app.include_router(public.router, prefix="/api")

frontend_dist = Path(__file__).resolve().parents[2] / "frontend" / "dist"
frontend_root = frontend_dist.resolve()


@app.get("/")
def root():
    index = frontend_dist / "index.html"
    if index.is_file():
        return FileResponse(index)
    return {"message": "Welcome to the API"}


@app.get("/{full_path:path}")
def frontend(full_path: str):
    if full_path == "api" or full_path.startswith("api/"):
        raise HTTPException(status_code=404)

    requested_file = (frontend_dist / full_path).resolve()
    if requested_file != frontend_root and frontend_root not in requested_file.parents:
        raise HTTPException(status_code=404)
    if requested_file.is_file():
        return FileResponse(requested_file)

    index = frontend_dist / "index.html"
    if index.is_file():
        return FileResponse(index)
    raise HTTPException(status_code=404)
