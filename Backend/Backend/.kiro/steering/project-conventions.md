# Project Conventions

## Package structure (case-sensitive, follow exactly)
- Models: com.FinalIteration.Backend.Model (capital M)
- Repositories: com.FinalIteration.Backend.repository (lowercase)
- Services: com.FinalIteration.Backend.Service (capital S)
- Controllers: com.FinalIteration.Backend.controller (lowercase)
- DTOs: com.FinalIteration.Backend.dto (lowercase)

## Existing entities (don't collide with these names)
- User (Model) — has username, email, userPassword, userRole (defaults to USER, never self-assignable via register)
- Question (Model) — linked to Species, for species-trivia feature, NOT quizzes

## Tech stack
- Java 23 (NOT 25 — pom.xml sometimes drifts to 25, this breaks compilation, fix it back to 23)
- Spring Boot 4.1.0, Maven
- MySQL via TiDB Cloud (credentials in .env via spring-dotenv, NOT hardcoded in application.properties)
- JWT auth already implemented (AuthController, AuthService, JwtService, SecurityConfig, JwtAuthenticationFilter)

## Testing
- Keep tests simple: standard JUnit/Mockito. No jqwik/property-based testing — this is a time-constrained student project.

## Security pattern
- No @EnableMethodSecurity / @PreAuthorize — manual role checks inside service methods, matching AuthService's existing exception-throwing style