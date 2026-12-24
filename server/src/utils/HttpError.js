// An Error that carries an HTTP status code. Throw it anywhere; errorHandler turns it into JSON.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const badRequest = (message) => new HttpError(400, message);
export const unauthorized = (message = 'ابتدا وارد شوید.') => new HttpError(401, message);
export const forbidden = (message = 'به این بخش دسترسی ندارید.') => new HttpError(403, message);
export const notFound = (message = 'پیدا نشد.') => new HttpError(404, message);
