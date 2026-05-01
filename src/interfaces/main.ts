import express from 'express';
import { ExampleController } from './controllers/ExampleController';
import { ExampleUseCase } from '@application/use_cases/ExampleUseCase';
import { ExampleRepository } from '@infrastructure/repositories/ExampleRepository';
import { ExampleService } from '@domain/services/ExampleService';

const app = express();
app.use(express.json());

const exampleRepository = new ExampleRepository();
const exampleService = new ExampleService();
const exampleUseCase = new ExampleUseCase(exampleRepository, exampleService);
const exampleController = new ExampleController(exampleUseCase);

app.post('/example', (req, res) => exampleController.handleRequest(req, res));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
