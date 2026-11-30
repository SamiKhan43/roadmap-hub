# Redis Roadmap Lab

This folder contains the interactive Redis learning path and a local development environment.

## Requirements

- Docker Engine with the Compose plugin
- Python 3.12+ for the Python examples

## Start Redis

From this directory:

```bash
docker compose up -d
docker compose ps
docker compose exec redis redis-cli PING
```

The expected response to `PING` is `PONG`. The service binds to `127.0.0.1:6379`, so it is available to local development tools without publishing the port on every network interface. The named volume keeps local Redis data between container restarts.

Open the interactive lesson page at `index.html` or visit the deployed Redis roadmap from Roadmap Hub.

## Run the FastAPI cache example

```bash
cd examples/fastapi-cache
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Open `http://127.0.0.1:8000/docs`. The example uses an in-memory dictionary as a stand-in for a database so you can focus on the cache-aside flow. Redis stores cached JSON for 60 seconds. If Redis is unavailable, the endpoint falls back to the sample source data.

Stop Redis when finished:

```bash
docker compose down
```

Use `docker compose down -v` only when you intentionally want to delete the local Redis data volume.
