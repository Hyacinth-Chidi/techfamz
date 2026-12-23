/**
 * The date to give a post, or null to leave it alone. A writer draft can wait for days before
 * the owner publishes it, so its first publishing sets the date that readers see.
 */
export function firstPublishDate(o: { willPublish: boolean; run: { firstPublishedAt: Date | null } | null; now: Date }): Date | null {
  return o.willPublish && o.run && !o.run.firstPublishedAt ? o.now : null;
}
