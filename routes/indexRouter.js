import { Router } from 'express';

const indexRouter = Router();

const messages = [
  {
    text: 'Hi there!',
    user: 'Amando',
    added: new Date(),
  },
  {
    text: 'Hello World!',
    user: 'Charles',
    added: new Date(),
  },
];

indexRouter.get('/', (req, res) => {
  res.render('index', { title: 'Mini Message Board', messages });
});

indexRouter.get('/new', (req, res) => {
  res.render('form', { title: 'New Message' });
});

indexRouter.post('/new', (req, res) => {
  const { user, text } = req.body;
  messages.push({ text, user, added: new Date() });
  res.redirect('/');
});

indexRouter.get('/message/:id', (req, res) => {
  const messageId = req.params.id;
  const message = messages[messageId];

  if (!message) {
    res.status(404).send("Message not found");
    return;
  }

  res.render('message', { title: 'Message Details', message });
});

export default indexRouter;
