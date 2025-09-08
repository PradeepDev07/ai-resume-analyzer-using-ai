from fastapi import APIRouter
from app.controllers import admin_controller

router = APIRouter()


@router.get('/dump-db')
def dump_db():
    """Create a SQL dump and return it as a file attachment."""
    return admin_controller.get_db_dump_file()


@router.post('/clear-build')
def clear_build():
    return admin_controller.clear_frontend_build()
