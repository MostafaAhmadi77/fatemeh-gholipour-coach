// Coach <-> athlete chat.
import * as chatService from '../services/chat.service.js';

export const list = (req, res) => res.json(chatService.listMessages(req.params.athleteId));

export function send(req, res) {
  const message = chatService.sendMessage(
    req.params.athleteId,
    req.user.role,
    req.body.text.trim(),
  );
  res.status(201).json(message);
}

export function markRead(req, res) {
  if (req.user.role === 'coach') chatService.markReadByCoach(req.params.athleteId);
  res.status(204).end();
}

export const unread = (_req, res) => res.json(chatService.unreadCounts());
