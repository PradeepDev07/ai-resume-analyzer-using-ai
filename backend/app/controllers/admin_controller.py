import os
import subprocess
from fastapi import HTTPException
from fastapi.responses import FileResponse


def create_db_dump(env):
    """Run pg_dump and return path to dump file. Caller must ensure env vars are correct."""
    user = env.get('DB_USER')
    host = env.get('DB_HOST', 'localhost')
    port = env.get('DB_PORT', '5432')
    dbname = env.get('DB_NAME')
    password = env.get('DB_PASSWORD', '')

    if not all([user, host, port, dbname]):
        raise HTTPException(status_code=500, detail='Database environment not configured')

    out_path = f"/tmp/{dbname}_dump.sql"

    # Build pg_dump command
    cmd = [
        'pg_dump',
        '-h', host,
        '-p', str(port),
        '-U', user,
        '-F', 'p',
        '-f', out_path,
        dbname
    ]

    # Use environment to pass password (PGPASSWORD)
    envp = os.environ.copy()
    envp['PGPASSWORD'] = password or ''

    try:
        subprocess.check_call(cmd, env=envp)
    except subprocess.CalledProcessError as e:
        raise HTTPException(status_code=500, detail=f'pg_dump failed: {e}')

    return out_path


def get_db_dump_file():
    from dotenv import load_dotenv
    load_dotenv()
    path = create_db_dump(os.environ)
    if not os.path.exists(path):
        raise HTTPException(status_code=500, detail='Dump file not created')
    return FileResponse(path, filename=os.path.basename(path), media_type='application/sql')


def clear_frontend_build():
    """Delete the frontend/build directory if it exists. Restricted to local use."""
    project_root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
    build_dir = os.path.join(project_root, 'frontend', 'build')
    if not os.path.exists(build_dir):
        return {'status': 'not_found', 'message': 'build directory does not exist'}
    try:
        # remove build directory tree
        import shutil
        shutil.rmtree(build_dir)
        return {'status': 'ok', 'message': 'build directory removed'}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f'Failed to remove build dir: {e}')
