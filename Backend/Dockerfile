# syntax=docker/dockerfile:1

# ---------- Build stage ----------
# Build the Spring Boot jar with Maven + JDK 23.
FROM maven:3.9-eclipse-temurin-23 AS build
WORKDIR /app

# Cache dependencies first: copy only the pom, resolve, then copy sources.
COPY pom.xml .
RUN mvn -q -B dependency:go-offline

COPY src ./src
RUN mvn -q -B clean package -DskipTests

# ---------- Runtime stage ----------
# Slim JRE image to run the packaged jar.
FROM eclipse-temurin:23-jre AS runtime
WORKDIR /app

# Create a non-root user to run the app.
RUN groupadd --system spring && useradd --system --gid spring spring

# Copy the built jar (there is a single application jar in target/).
COPY --from=build /app/target/*.jar app.jar

# The app writes temp files under ./tomcat-temp (see application.properties),
# make sure the runtime user can write there.
RUN mkdir -p /app/tomcat-temp && chown -R spring:spring /app
USER spring

EXPOSE 8089

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
