export class ExampleEntity {
  constructor(public id: string, public name: string) {
    if (!id || !name) {
      throw new Error('Invalid entity state.');
    }
  }
}
