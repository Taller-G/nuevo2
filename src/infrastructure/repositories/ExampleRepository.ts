import { IExampleRepository } from '@domain/repositories/IExampleRepository';
import { ExampleEntity } from '@domain/entities/ExampleEntity';

export class ExampleRepository implements IExampleRepository {
  private dataStore: ExampleEntity[] = [
    new ExampleEntity('1', 'Sample Name')
  ];

  async findById(id: string): Promise<ExampleEntity | null> {
    return this.dataStore.find(entity => entity.id === id) || null;
  }
}
