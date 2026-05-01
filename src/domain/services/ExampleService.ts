import { ExampleEntity } from '../entities/ExampleEntity';

export class ExampleService {
  public performDomainLogic(entity: ExampleEntity): string {
    // Example of domain service logic
    return `Processed ${entity.name}`;
  }
}
