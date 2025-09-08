# Domain Layer

- Entities
- Values Objects
- Domain Events
  A way of tracking data changes within aggregates in the form of an event.
- Domain Services
  A way of organizing domain processes that doesn't fit within a single entity.
- Interfaces
- Exceptions
- Enums

# Application Layer

- Orchestrates the domain
  Responsible for telling the domain processes what to do
- Contains business logic
  Checks any pre-conditions before calling domain
- Defines the Use Cases
  Applications Services
  CQRS

# Infrastructure Layer

- External systems
  Data bases, Messaging, Email providers, Storage Services, Identity, System clock

# Presentation Layer

- Entry point for interaction with the system
  API
  Middleware
  DI setup

# Domain Events

Is an immutable fact that a data alteration happened in a domain.
