import { createSubscription } from "../controllers/subscription.controller.js";
import authorize from "../middlewares/auth.middleware.js";
import { Router } from "express";

const subscriptionRouter = Router();

subscriptionRouter.get('/', (req, res) => res.send({ body: { title: 'GET all subscription' } }));

subscriptionRouter.get('/:id', (req, res) => res.send({ body: { title: 'GET subscription details' } }));

subscriptionRouter.post('/', authorize, createSubscription);

subscriptionRouter.put('/:id', (req, res) => res.send({ body: { title: 'UPDATE subscription' } }));

subscriptionRouter.delete('/:id', (req, res) => res.send({ body: { title: 'DELETE subscription' } }));

subscriptionRouter.get('/user/:id', (req, res) => res.send({ body: { title: 'GET all user subscriptions' } }));

subscriptionRouter.put('/:id/cancel', (req, res) => res.send({ body: { title: 'CANCEL subscriptions' } }));

subscriptionRouter.get('/upcoming-renewals', (req, res) => res.send({ body: { title: 'GET upcoming renewals' } }));

export default subscriptionRouter;