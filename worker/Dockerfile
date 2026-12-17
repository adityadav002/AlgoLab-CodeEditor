FROM node:18

WORKDIR /app

# Install OpenJDK 17 from Docker Hub instead of deb.debian.org apt-get
COPY --from=eclipse-temurin:17-jdk /opt/java/openjdk /opt/java/openjdk
ENV JAVA_HOME=/opt/java/openjdk
ENV PATH="${JAVA_HOME}/bin:${PATH}"

COPY worker/package*.json ./
RUN npm install --omit=dev

COPY backend/runnerExec.js ./runnerExec.js
COPY backend/runCpp.js ./runCpp.js
COPY backend/runPy.js ./runPy.js
COPY backend/runJs.js ./runJs.js
COPY backend/runJava.js ./runJava.js
COPY worker/worker.js ./worker.js

RUN mkdir -p /temp && chown -R node:node /temp /app

USER node

CMD ["node", "worker.js"]
