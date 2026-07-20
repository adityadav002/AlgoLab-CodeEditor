FROM node:18

WORKDIR /app

# Install OpenJDK 17 for Java execution inside the worker
RUN apt-get update && apt-get install -y --no-install-recommends \
    openjdk-17-jdk-headless \
    && rm -rf /var/lib/apt/lists/*

# Copy package.json from worker folder
COPY worker/package*.json ./

RUN npm install

# Copy runner helper scripts from backend folder
COPY backend/runCpp.js ./runCpp.js
COPY backend/runPy.js ./runPy.js
COPY backend/runJs.js ./runJs.js
COPY backend/runJava.js ./runJava.js

# Copy worker.js itself
COPY worker/worker.js ./worker.js

CMD ["node", "worker.js"]
