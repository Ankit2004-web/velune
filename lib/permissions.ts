export class AuthorizationError extends Error {
  constructor(message = "Unauthorized") {
    super(message);
    this.name = "AuthorizationError";
  }
}

export class NotFoundError extends Error {
  constructor(message = "Not found") {
    super(message);
    this.name = "NotFoundError";
  }
}

export function isOwner(actorId: string, ownerId: string) {
  return actorId === ownerId;
}

export function assertOwner(actorId: string, ownerId: string) {
  if (!isOwner(actorId, ownerId)) {
    throw new AuthorizationError("You do not own this birthday");
  }
}
