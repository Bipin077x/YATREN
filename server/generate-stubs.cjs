const fs = require('fs');
const path = require('path');

const domains = [
  'user', 'destination', 'experience', 'ecostay', 'listing', 
  'product', 'marketplace', 'cart', 'booking', 'order', 
  'payment', 'ai', 'notification', 'gis', 'search'
];

const basePath = path.join('d:', 'YATREN', 'server', 'src');

domains.forEach(domain => {
  const Name = domain.charAt(0).toUpperCase() + domain.slice(1);
  
  // Controller
  const controllerCode = `import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types/api';

export class ${Name}Controller {
  static async list(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: [], message: '${Name}s retrieved' });
  }

  static async get(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: '${Name} retrieved' });
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    res.status(201).json({ success: true, data: {}, message: '${Name} created' });
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: '${Name} updated' });
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: '${Name} deleted' });
  }
}
`;
  fs.writeFileSync(path.join(basePath, 'controllers', `${domain}.controller.ts`), controllerCode);

  // Route
  const routeCode = `import { Router } from 'express';
import { ${Name}Controller } from '../controllers/${domain}.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', ${Name}Controller.list);
router.get('/:id', ${Name}Controller.get);
router.post('/', authenticate, ${Name}Controller.create);
router.put('/:id', authenticate, ${Name}Controller.update);
router.delete('/:id', authenticate, ${Name}Controller.delete);

export default router;
`;
  fs.writeFileSync(path.join(basePath, 'routes', `${domain}.routes.ts`), routeCode);
});
console.log('Stubs generated.');
