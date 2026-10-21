# Jobs

Local queue for scheduled delivery, expiry cleanup, video storyboard export, and database backups.

- `video-export` writes `public/exports/{jobId}/storyboard.html` and `manifest.json`.
- `backup` copies `prisma/dev.db` into `backups/`.
- Development processes a job as soon as it is queued. Production should call `POST /api/admin/jobs`.
