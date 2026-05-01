import { ExampleUseCase } from '@application/use_cases/ExampleUseCase';
import { Request, Response } from 'express';

export class ExampleController {
  constructor(private exampleUseCase: ExampleUseCase) {}

  public async handleRequest(req: Request, res: Response): Promise<void> {
    try {
      const result = await this.exampleUseCase.execute(req.body);
      res.status(200).json({ message: result });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
}
