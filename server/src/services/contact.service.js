// Consultation requests from the public contact form (read by the coach on the dashboard).
import { getDb, updateDb } from '../data/store.js';
import { createId } from '../utils/createId.js';

const MAX_REQUESTS = 200;

export const listContactRequests = () => getDb().contactRequests;

export function createContactRequest({ name, phone, topic, text }) {
  const request = {
    id: createId('c'),
    name,
    phone,
    topic,
    text,
    read: false,
    at: new Date().toISOString(),
  };
  updateDb((db) => {
    db.contactRequests = [request, ...db.contactRequests].slice(0, MAX_REQUESTS);
  });
  return request;
}

export function markContactRead(id) {
  updateDb((db) => {
    const request = db.contactRequests.find((r) => r.id === id);
    if (request) request.read = true;
  });
}
