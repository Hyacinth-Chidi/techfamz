-- CreateTable
CREATE TABLE "WriterSettings" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "enabledAt" TIMESTAMP(3),
    "timeZone" TEXT NOT NULL DEFAULT 'UTC',
    "sessionHours" INTEGER[] DEFAULT ARRAY[7, 13, 18]::INTEGER[],
    "mainModel" TEXT,
    "backupModels" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "searchEnabled" BOOLEAN NOT NULL DEFAULT true,
    "humanizerGuide" TEXT,
    "maxWaitingDrafts" INTEGER NOT NULL DEFAULT 9,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WriterSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WriterKey" (
    "id" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "encrypted" TEXT NOT NULL,
    "last4" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ready',
    "statusAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WriterKey_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WriterTopic" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "postCategory" TEXT NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "searchSites" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "WriterTopic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WriterSource" (
    "id" TEXT NOT NULL,
    "topicId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "feedUrl" TEXT NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "lastOkAt" TIMESTAMP(3),
    "lastError" TEXT,
    "failures" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "WriterSource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WriterHeadline" (
    "id" TEXT NOT NULL,
    "sourceId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "fullText" TEXT,
    "publishedAt" TIMESTAMP(3) NOT NULL,
    "collectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WriterHeadline_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WriterRun" (
    "id" TEXT NOT NULL,
    "slot" TEXT NOT NULL,
    "trigger" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'running',
    "step" TEXT NOT NULL,
    "state" JSONB NOT NULL DEFAULT '{}',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "requests" INTEGER NOT NULL DEFAULT 0,
    "costUsd" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "modelsUsed" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "topicId" TEXT,
    "topicName" TEXT,
    "storyTitle" TEXT,
    "storyAt" TIMESTAMP(3),
    "voice" TEXT,
    "sources" JSONB NOT NULL DEFAULT '[]',
    "warnings" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "note" TEXT,
    "lockedUntil" TIMESTAMP(3),
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "finishedAt" TIMESTAMP(3),
    "postId" TEXT,
    "firstPublishedAt" TIMESTAMP(3),

    CONSTRAINT "WriterRun_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "WriterTopic_name_key" ON "WriterTopic"("name");

-- CreateIndex
CREATE UNIQUE INDEX "WriterSource_feedUrl_key" ON "WriterSource"("feedUrl");

-- CreateIndex
CREATE UNIQUE INDEX "WriterHeadline_url_key" ON "WriterHeadline"("url");

-- CreateIndex
CREATE INDEX "WriterHeadline_publishedAt_idx" ON "WriterHeadline"("publishedAt");

-- CreateIndex
CREATE UNIQUE INDEX "WriterRun_slot_key" ON "WriterRun"("slot");

-- CreateIndex
CREATE UNIQUE INDEX "WriterRun_postId_key" ON "WriterRun"("postId");

-- CreateIndex
CREATE INDEX "WriterRun_startedAt_idx" ON "WriterRun"("startedAt");

-- AddForeignKey
ALTER TABLE "WriterSource" ADD CONSTRAINT "WriterSource_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "WriterTopic"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WriterHeadline" ADD CONSTRAINT "WriterHeadline_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "WriterSource"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WriterRun" ADD CONSTRAINT "WriterRun_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE SET NULL ON UPDATE CASCADE;

