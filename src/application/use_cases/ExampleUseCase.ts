import { IExampleRepository } from '@domain/repositories/IExampleRepository';
import { ExampleService } from '@domain/services/ExampleService';

interface ExampleDTO {
  id: string;
  name: string;
}

export class ExampleUseCase {
  constructor(private exampleRepository: IExampleRepository, private exampleService: ExampleService) {}

  public async execute(dto: ExampleDTO): Promise<string> {
    const entity = await this.exampleRepository.findById(dto.id);
    if (!entity) {
      throw new Error('Entity not found');
    }
    return this.exampleService.performDomainLogic(entity);
  }
}
