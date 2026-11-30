"""A small cache-aside example using FastAPI and redis-py."""

import json
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from redis.asyncio import Redis
from redis.exceptions import RedisError

REDIS_URL = "redis://127.0.0.1:6379/0"
CACHE_TTL_SECONDS = 60

# This dictionary stands in for a database in this teaching example.
PRODUCTS = {
    1: {"id": 1, "name": "Keyboard", "price": 49.99},
    2: {"id": 2, "name": "Mouse", "price": 24.50},
}


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.redis = Redis.from_url(REDIS_URL, decode_responses=True)
    try:
        await app.state.redis.ping()
    except RedisError:
        # The API can still serve the sample source data without Redis.
        pass
    yield
    await app.state.redis.aclose()


app = FastAPI(title="Redis Cache-Aside Example", lifespan=lifespan)


@app.get("/health")
async def health():
    try:
        await app.state.redis.ping()
        return {"api": "ok", "redis": "ok"}
    except RedisError:
        return {"api": "ok", "redis": "unavailable"}


@app.get("/products/{product_id}")
async def get_product(product_id: int):
    cache_key = f"product:{product_id}"
    redis_client: Redis = app.state.redis

    try:
        cached = await redis_client.get(cache_key)
        if cached is not None:
            return {"source": "redis", "product": json.loads(cached)}
    except RedisError:
        # A cache outage should not necessarily take down a read endpoint.
        pass

    product = PRODUCTS.get(product_id)
    if product is None:
        raise HTTPException(status_code=404, detail="Product not found")

    try:
        await redis_client.set(
            cache_key,
            json.dumps(product),
            ex=CACHE_TTL_SECONDS,
        )
    except RedisError:
        pass

    return {"source": "database", "product": product}
