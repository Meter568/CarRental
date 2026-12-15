#!/usr/bin/env bash

#################################
## Run application in DEV mode ##
#################################

started_at=$(date +"%s")

echo "-----> Provisioning containers"
docker compose --env-file ./server/.env --file docker-compose.yaml up -d
echo ""

# Run Sequalize's migrations.
echo "-----> Running application migrations"
docker compose --env-file ./server/.env --file docker-compose.yaml exec server npm run migall
echo ""

# Run Sequalize's seeds.
echo "-----> Running application seeds"
docker compose --env-file ./server/.env --file docker-compose.yaml exec server npm run seedall
echo "<----- Seeds created"

ended_at=$(date +"%s")

minutes=$(((ended_at - started_at) / 60))
seconds=$(((ended_at - started_at) % 60))

echo "-----> Done in ${minutes}m${seconds}s"