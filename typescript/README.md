# TypeScript learning project

Small TypeScript project used to learn SonarQube locally.

## Run tests and generate coverage

```sh
npm test
```

This runs the Node test runner with built-in TypeScript support and writes `coverage/lcov.info`.

## Run a local SonarQube scan

The token is read from the macOS keychain (`github-infrastructure/SONAR_GLOBAL_TOKEN`) and is never written to disk:

```sh
SONAR_HOST_URL=https://sonarqube.miedificio.store \
SONAR_TOKEN="$(security find-generic-password -s 'github-infrastructure/SONAR_GLOBAL_TOKEN' -w)" \
npm run scan
```
