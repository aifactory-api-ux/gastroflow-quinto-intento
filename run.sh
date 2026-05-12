#!/bin/bash
set -e

echo "Starting GastroFlow services..."

docker-compose down --remove-orphans 2>/dev/null || true
docker-compose build --no-cache
docker-compose up -d

echo ""
echo "Services starting..."
echo "  Backend:  http://localhost:23001"
echo "  Frontend: http://localhost:23002"
echo "  MinIO:    http://localhost:26300"
echo ""
echo "Waiting for services to be healthy..."

max_wait=120
counter=0
while [ $counter -lt $max_wait ]; do
    if curl -sf http://localhost:23001/health > /dev/null 2>&1; then
        echo ""
        echo "All services are up!"
        exit 0
    fi
    sleep 2
    counter=$((counter + 2))
    echo -n "."
done

echo ""
echo "Warning: Backend may still be starting. Check logs with: docker-compose logs"