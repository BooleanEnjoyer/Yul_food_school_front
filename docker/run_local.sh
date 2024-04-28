#!/bin/sh

docker image rm foodhub-backend -f
docker compose -f docker-compose.yml up --build
