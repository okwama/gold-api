#!/bin/bash

# Set environment variables for the Gold Standard Cars API
export PORT=3001
export NODE_ENV=development
export DEFAULT_CURRENCY=KES
export DEFAULT_COUNTRY=KE

# Exchange Rate API Configuration
export EXCHANGE_RATE_API_KEY=72acba5a30d023fca43e979b9e8caf2f
export EXCHANGE_RATE_API_URL=https://api.exchangerate-api.com/v4

# Cache Configuration
export CACHE_TTL=3600000
export CACHE_MAX_ITEMS=100

# CORS Configuration
export FRONTEND_URL=http://localhost:8082
export CORS_ORIGINS=http://localhost:8082,http://localhost:3000,http://192.168.100.2:8080,http://192.168.100.2:8082

echo "Environment variables set successfully!"
echo "API Key: $EXCHANGE_RATE_API_KEY"
echo "Server will run on port: $PORT"
