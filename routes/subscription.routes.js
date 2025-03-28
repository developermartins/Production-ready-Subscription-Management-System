import { Router } from "express";

const subscriptionRouter = Router();

subscriptionRouter.get('/', (req, res) => res.send({ body: { title: 'GET all subscription' } }));

subscriptionRouter.get('/:id', (req, res) => res.send({ body: { title: 'GET subscription details' } }));

subscriptionRouter.post('/', (req, res) => res.send({ body: { title: 'CREATE new subscription' } }));

subscriptionRouter.put('/:id', (req, res) => res.send({ body: { title: 'UPDATE subscription' } }));

subscriptionRouter.delete('/:id', (req, res) => res.send({ body: { title: 'DELETE subscription' } }));

export default subscriptionRouter;