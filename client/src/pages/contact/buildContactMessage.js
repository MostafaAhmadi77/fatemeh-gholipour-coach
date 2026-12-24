// Turns the form fields into the { name, phone, topic, text } the API stores.
export function buildContactMessage({ name, phone, age, weight, goal, planName, note }) {
  const lines = [
    age?.trim() && `سن: ${age.trim()}`,
    weight?.trim() && `وزن: ${weight.trim()}`,
    goal?.trim() && `هدف: ${goal.trim()}`,
    planName?.trim() && `پلن: ${planName.trim()}`,
    note?.trim(),
  ].filter(Boolean);

  return {
    name: name.trim(),
    phone: phone.trim() || undefined,
    topic: planName?.trim() || goal?.trim() || 'درخواست مشاوره',
    text: lines.length ? lines.join('\n') : 'درخواست مشاوره (بدون توضیح)',
  };
}
