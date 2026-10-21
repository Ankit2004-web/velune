-- CreateTable
CREATE TABLE "Collaborator" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "birthdayId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "role" TEXT NOT NULL DEFAULT 'contributor',
    "inviteToken" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'invited',
    "expiresAt" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Collaborator_birthdayId_fkey" FOREIGN KEY ("birthdayId") REFERENCES "Birthday" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Contribution" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "birthdayId" TEXT NOT NULL,
    "collaboratorId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "payload" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Contribution_birthdayId_fkey" FOREIGN KEY ("birthdayId") REFERENCES "Birthday" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Contribution_collaboratorId_fkey" FOREIGN KEY ("collaboratorId") REFERENCES "Collaborator" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Collaborator_inviteToken_key" ON "Collaborator"("inviteToken");

-- CreateIndex
CREATE INDEX "Collaborator_birthdayId_email_idx" ON "Collaborator"("birthdayId", "email");
