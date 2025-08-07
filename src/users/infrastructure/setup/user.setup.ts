import { Pagination } from '../../domain/pagination';
import { User, userScheme } from '../../domain/user';
import { buildUserService } from '../build';
import { Express } from 'express';

export function setupUser(app: Express) {

  console.log("User setup");
  
  app.get('/users', async function (req, res) {

    const pagination = req.params as Pagination;

    const service = buildUserService()

    try {
      const users = await service.listAll(pagination);
      res.status(200).json(users);
    } catch (error: unknown) {
      res.status(500).send((error as Error).message)
    }
  })

  app.post('/users', async function (req, res) {
    try {
      const user = userScheme.safeParse(req.body);
      
      if (user.error) {
        res.status(400).send(user.error.message)
        return;
      }
      const service = buildUserService();

      await service.create(user.data as User);
      res.status(201).send();
    } catch (error: unknown) {
      res.status(500).send((error as Error).message)
    }
  })

}