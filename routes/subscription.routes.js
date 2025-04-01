import { createSubscription, getUserSubscriptions } from "../controllers/subscription.controller.js";
import authorize from "../middlewares/auth.middleware.js";
import { Router } from "express";

const subscriptionsRouter = Router();

subscriptionsRouter.get('/', (req, res) => res.send({ body: { title: 'GET all subscription' } }));

subscriptionsRouter.get('/:id', (req, res) => res.send({ body: { title: 'GET subscription details' } }));

subscriptionsRouter.post('/', authorize, createSubscription);

subscriptionsRouter.put('/:id', (req, res) => res.send({ body: { title: 'UPDATE subscription' } }));

subscriptionsRouter.delete('/:id', (req, res) => res.send({ body: { title: 'DELETE subscription' } }));

subscriptionsRouter.get('/user/:id', authorize, getUserSubscriptions);

subscriptionsRouter.put('/:id/cancel', (req, res) => res.send({ body: { title: 'CANCEL subscriptions' } }));

subscriptionsRouter.get('/upcoming-renewals', (req, res) => res.send({ body: { title: 'GET upcoming renewals' } }));

export default subscriptionsRouter;
