export interface IExampleRepository {
  findById(id: string): Promise<ExampleEntity | null>;
}
