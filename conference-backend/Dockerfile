FROM eclipse-temurin:17-jre
WORKDIR /app
COPY target/conference-backend-1.0.0.jar app.jar
EXPOSE 8089
ENTRYPOINT ["java", "-Dserver.port=${PORT:8089}", "-jar", "app.jar"]

