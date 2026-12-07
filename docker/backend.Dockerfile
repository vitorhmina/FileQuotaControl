# syntax=docker/dockerfile:1
FROM eclipse-temurin:11-jdk AS build
WORKDIR /src
COPY gradlew gradle.properties settings.gradle ./
COPY gradle gradle
COPY backoffice/backend/build.gradle backoffice/backend/
# The Grails plugin expects grails-app to exist, even just to resolve dependencies
RUN mkdir backoffice/backend/grails-app
# Gradle's cache stays on the machine between builds, so the few hundred jars Grails needs are
# only downloaded once, even when build.gradle changes
RUN --mount=type=cache,target=/root/.gradle \
    sed -i 's/\r$//' gradlew && ./gradlew --no-daemon -q :backoffice:backend:dependencies > /dev/null
COPY backoffice/backend backoffice/backend
RUN --mount=type=cache,target=/root/.gradle \
    ./gradlew --no-daemon :backoffice:backend:bootWar -x test

FROM eclipse-temurin:11-jre
WORKDIR /app
COPY --from=build /src/backoffice/backend/build/libs/backend-*.war app.war
EXPOSE 8080
CMD ["java", "-jar", "app.war"]
