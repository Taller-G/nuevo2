# Nuevo2

Nuevo2 is a production-ready Angular project scaffolded using Clean Architecture principles. This architecture ensures a separation of concerns, making the codebase more maintainable and scalable by clearly defining the responsibilities of each layer.

## Structure

### Domain Layer
Contains business logic entities, value objects, domain services, and repository interfaces.

### Application Layer
Orchestrates domain objects to implement use cases.

### Infrastructure Layer
Handles database interactions, HTTP requests, and other I/O operations.

### Interfaces Layer
Entry points for user interactions through controllers or other interfaces.

## Setup Instructions
1. Navigate to the project directory.
2. Review the configuration files like `package.json` and `tsconfig.json`.
3. Execute the following command(s) as needed:
   ```bash
   npm install  # To install dependencies
   npm start    # To start the development server
   npm run build # To build the project for production
   ```

## Technology Stack
- Angular
- TypeScript
- CSS

Clean Architecture is followed to ensure the dependency rule is maintained: interfaces → application → domain, and infrastructure → application → domain.