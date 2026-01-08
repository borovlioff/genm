import type { Entity } from "../../types/Entity";

interface generateExpressApiParams {
    Entity: Entity;
    EntityName: string;
    EntityUseCasesName: {
        getAll: string;
        getById: string;
        add: string;
        update: string;
        delete: string;
    };
}

export function generateExpressApi({ EntityName, EntityUseCasesName }: generateExpressApiParams){
    return `
        import express, { Application, Request, Response } from 'express';
        import { ${EntityUseCasesName.add}, ${EntityUseCasesName.delete}, ${EntityUseCasesName.getAll}, ${EntityUseCasesName.getById}, ${EntityUseCasesName.update} } from '../domain/${EntityName}.usecases.js';
        import { Logger } from '../port/Logger.ts';
        import { ApiConfig } from '../config/ApiConfig.ts';
        const {DEFAULT_LIMIT, MAX_LIMIT, DEFAULT_OFFSET} = ApiConfig;
       

        export class ExpressApi {
        private app: Application;

  constructor(
    private readonly getAllUseCase: ${EntityUseCasesName.getAll},
    private readonly getByIdUseCase: ${EntityUseCasesName.getById},
    private readonly addUseCase: ${EntityUseCasesName.add},
    private readonly updateUseCase: ${EntityUseCasesName.update},
    private readonly deleteUseCase: ${EntityUseCasesName.delete},
    private readonly logger: Logger
  ) {
    this.app = express();
    this.setupMiddleware();
    this.setupRoutes();
  }

  private setupMiddleware(): void {
    this.app.use(express.json());
  }

  private setupRoutes(): void {
    const router = express.Router();

    
    router.get('/${EntityName.toLowerCase()}s', async (req: Request, res: Response) => {
      try {
        const limit = Math.min(
          parseInt(req.query.limit as string) || DEFAULT_LIMIT,
          MAX_LIMIT
        );
        const offset = Math.max(
          parseInt(req.query.offset as string) || DEFAULT_OFFSET,
          0
        );

        const ${EntityName.toLowerCase()}s = await this.getAllUseCase.execute({ limit, offset });
        res.json(${EntityName.toLowerCase()}s);
      } catch (error) {
        this.logger.error("GET /${EntityName.toLowerCase()}s failed: "  + error instanceof Error ? error.message : String(error)});
        res.status(500).json({ error: 'Failed to fetch ${EntityName.toLowerCase()}s' });
      }
    });

    
    router.get('/${EntityName.toLowerCase()}s/:id', async (req: Request, res: Response) => {
      try {
        const id = req.params.id;
        const ${EntityName.toLowerCase()} = await this.getByIdUseCase.execute(id);
        if (!${EntityName.toLowerCase()}) return res.status(404).json({ error: '${EntityName.toLowerCase()} not found' });
        res.json(${EntityName.toLowerCase()});
      } catch (error) {
        this.logger.error('GET /todos/' + req.params.id + 'failed:' + error instanceof Error ? error.message : String(error));
        res.status(500).json({ error: 'Failed to fetch ${EntityName.toLowerCase()}' });
      }
    });

    
    router.post('/${EntityName.toLowerCase()}s', async (req: Request, res: Response) => {
      try {
        const ${EntityName.toLowerCase()} = await this.addUseCase.execute(req.body);
        let error;
        try {
          error = vaildate(${EntityName.toLowerCase()});

          await this.addUseCase.execute(req.body);
          res.status(201).json(${EntityName.toLowerCase()});
        } catch (error) {
          this.logger.error('POST /${EntityName.toLowerCase()}s failed:' + error instanceof Error ? error.message : String(error));
        }
    });

    
    router.put('/${EntityName.toLowerCase()}s/:id', async (req: Request, res: Response) => {
      try {
        const id = req.params.id;
        const ${EntityName.toLowerCase()} = await this.updateUseCase.execute(req.body);
        let error;
        try {
          error = vaildate(${EntityName.toLowerCase()});
          await this.updateUseCase.execute(req.body);
          res.json(${EntityName.toLowerCase()});
        } catch (error) {
          this.logger.error('PUT /${EntityName.toLowerCase()}s/' + req.params.id + 'failed:' + error instanceof Error ? error.message : String(error));
          res.status(500).json({ error: 'Failed to update ${EntityName.toLowerCase()}' });
        }
    });

    
    router.delete('/${EntityName.toLowerCase()}s/:id', async (req: Request, res: Response) => {
      try {
        const id = req.params.id;
        const deleted = await this.deleteUseCase.execute(id);
        res.status(deleted ? 204 : 404).end();
      } catch (error) {
        this.logger.error('DELETE /${EntityName.toLowerCase()}s/' + req.params.id + 'failed:' + error instanceof Error ? error.message : String(error));
        res.status(500).json({ error: 'Failed to delete ${EntityName.toLowerCase()}' });
      }
    });

    this.app.use('/api/v1', router);

    
    this.app.get('/api', (req, res) => {
      res.json({
        message: '${EntityName.toLowerCase()} API',
        versions: ['v1'],
        docs: '/api/v1/docs',
      });
    });
  }

  async start(port: number): Promise<void> {
    this.app.listen(port, () => {
      this.logger.info('✅ Express API запущен на порту ' + port);
      this.logger.info('📘 Доступные маршруты: /api/v1/${EntityName.toLowerCase()}s');
    });
  }
}
    `

}