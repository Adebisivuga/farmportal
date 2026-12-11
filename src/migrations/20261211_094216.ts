import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "page_content" ADD COLUMN IF NOT EXISTS "get_involved_image_id" integer;

    DO $$ BEGIN
      ALTER TABLE "page_content" ADD CONSTRAINT "page_content_get_involved_image_id_media_id_fk"
        FOREIGN KEY ("get_involved_image_id") REFERENCES "public"."media"("id")
        ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    CREATE INDEX IF NOT EXISTS "page_content_get_involved_image_idx"
      ON "page_content" USING btree ("get_involved_image_id");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DROP INDEX IF EXISTS "page_content_get_involved_image_idx";
    ALTER TABLE "page_content" DROP CONSTRAINT IF EXISTS "page_content_get_involved_image_id_media_id_fk";
    ALTER TABLE "page_content" DROP COLUMN IF EXISTS "get_involved_image_id";
  `)
}
