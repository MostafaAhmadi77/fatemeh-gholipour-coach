// Public consultation form + the coach's inbox.
import * as contactService from '../services/contact.service.js';
import { normalizePhone } from '../utils/digits.js';

export function create(req, res) {
  const { name, phone, topic, text } = req.body;
  const request = contactService.createContactRequest({
    name: name.trim(),
    phone: phone ? normalizePhone(phone) : undefined,
    topic: topic?.trim() || 'درخواست مشاوره',
    text: text?.trim() || 'درخواست مشاوره (بدون توضیح)',
  });
  res.status(201).json(request);
}

export const list = (_req, res) => res.json(contactService.listContactRequests());

export function markRead(req, res) {
  contactService.markContactRead(req.params.id);
  res.status(204).end();
}
