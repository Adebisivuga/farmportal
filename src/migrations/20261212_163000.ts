import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-vercel-postgres'

/** Page content → Menu photos: one optional photo per pop-out menu link. */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "page_content" ADD COLUMN IF NOT EXISTS "menu_photo_home_id" integer;

    DO $$ BEGIN
      ALTER TABLE "page_content" ADD CONSTRAINT "page_content_menu_photo_home_id_media_id_fk"
        FOREIGN KEY ("menu_photo_home_id") REFERENCES "public"."media"("id")
        ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    CREATE INDEX IF NOT EXISTS "page_content_menu_photo_home_idx"
      ON "page_content" USING btree ("menu_photo_home_id");

    ALTER TABLE "page_content" ADD COLUMN IF NOT EXISTS "menu_photo_our_roots_id" integer;

    DO $$ BEGIN
      ALTER TABLE "page_content" ADD CONSTRAINT "page_content_menu_photo_our_roots_id_media_id_fk"
        FOREIGN KEY ("menu_photo_our_roots_id") REFERENCES "public"."media"("id")
        ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    CREATE INDEX IF NOT EXISTS "page_content_menu_photo_our_roots_idx"
      ON "page_content" USING btree ("menu_photo_our_roots_id");

    ALTER TABLE "page_content" ADD COLUMN IF NOT EXISTS "menu_photo_learn_id" integer;

    DO $$ BEGIN
      ALTER TABLE "page_content" ADD CONSTRAINT "page_content_menu_photo_learn_id_media_id_fk"
        FOREIGN KEY ("menu_photo_learn_id") REFERENCES "public"."media"("id")
        ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    CREATE INDEX IF NOT EXISTS "page_content_menu_photo_learn_idx"
      ON "page_content" USING btree ("menu_photo_learn_id");

    ALTER TABLE "page_content" ADD COLUMN IF NOT EXISTS "menu_photo_land_gardens_id" integer;

    DO $$ BEGIN
      ALTER TABLE "page_content" ADD CONSTRAINT "page_content_menu_photo_land_gardens_id_media_id_fk"
        FOREIGN KEY ("menu_photo_land_gardens_id") REFERENCES "public"."media"("id")
        ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    CREATE INDEX IF NOT EXISTS "page_content_menu_photo_land_gardens_idx"
      ON "page_content" USING btree ("menu_photo_land_gardens_id");

    ALTER TABLE "page_content" ADD COLUMN IF NOT EXISTS "menu_photo_food_culture_id" integer;

    DO $$ BEGIN
      ALTER TABLE "page_content" ADD CONSTRAINT "page_content_menu_photo_food_culture_id_media_id_fk"
        FOREIGN KEY ("menu_photo_food_culture_id") REFERENCES "public"."media"("id")
        ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    CREATE INDEX IF NOT EXISTS "page_content_menu_photo_food_culture_idx"
      ON "page_content" USING btree ("menu_photo_food_culture_id");

    ALTER TABLE "page_content" ADD COLUMN IF NOT EXISTS "menu_photo_events_id" integer;

    DO $$ BEGIN
      ALTER TABLE "page_content" ADD CONSTRAINT "page_content_menu_photo_events_id_media_id_fk"
        FOREIGN KEY ("menu_photo_events_id") REFERENCES "public"."media"("id")
        ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    CREATE INDEX IF NOT EXISTS "page_content_menu_photo_events_idx"
      ON "page_content" USING btree ("menu_photo_events_id");

    ALTER TABLE "page_content" ADD COLUMN IF NOT EXISTS "menu_photo_marketplace_id" integer;

    DO $$ BEGIN
      ALTER TABLE "page_content" ADD CONSTRAINT "page_content_menu_photo_marketplace_id_media_id_fk"
        FOREIGN KEY ("menu_photo_marketplace_id") REFERENCES "public"."media"("id")
        ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    CREATE INDEX IF NOT EXISTS "page_content_menu_photo_marketplace_idx"
      ON "page_content" USING btree ("menu_photo_marketplace_id");

    ALTER TABLE "page_content" ADD COLUMN IF NOT EXISTS "menu_photo_get_involved_id" integer;

    DO $$ BEGIN
      ALTER TABLE "page_content" ADD CONSTRAINT "page_content_menu_photo_get_involved_id_media_id_fk"
        FOREIGN KEY ("menu_photo_get_involved_id") REFERENCES "public"."media"("id")
        ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    CREATE INDEX IF NOT EXISTS "page_content_menu_photo_get_involved_idx"
      ON "page_content" USING btree ("menu_photo_get_involved_id");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DROP INDEX IF EXISTS "page_content_menu_photo_home_idx";
    ALTER TABLE "page_content" DROP CONSTRAINT IF EXISTS "page_content_menu_photo_home_id_media_id_fk";
    ALTER TABLE "page_content" DROP COLUMN IF EXISTS "menu_photo_home_id";
    DROP INDEX IF EXISTS "page_content_menu_photo_our_roots_idx";
    ALTER TABLE "page_content" DROP CONSTRAINT IF EXISTS "page_content_menu_photo_our_roots_id_media_id_fk";
    ALTER TABLE "page_content" DROP COLUMN IF EXISTS "menu_photo_our_roots_id";
    DROP INDEX IF EXISTS "page_content_menu_photo_learn_idx";
    ALTER TABLE "page_content" DROP CONSTRAINT IF EXISTS "page_content_menu_photo_learn_id_media_id_fk";
    ALTER TABLE "page_content" DROP COLUMN IF EXISTS "menu_photo_learn_id";
    DROP INDEX IF EXISTS "page_content_menu_photo_land_gardens_idx";
    ALTER TABLE "page_content" DROP CONSTRAINT IF EXISTS "page_content_menu_photo_land_gardens_id_media_id_fk";
    ALTER TABLE "page_content" DROP COLUMN IF EXISTS "menu_photo_land_gardens_id";
    DROP INDEX IF EXISTS "page_content_menu_photo_food_culture_idx";
    ALTER TABLE "page_content" DROP CONSTRAINT IF EXISTS "page_content_menu_photo_food_culture_id_media_id_fk";
    ALTER TABLE "page_content" DROP COLUMN IF EXISTS "menu_photo_food_culture_id";
    DROP INDEX IF EXISTS "page_content_menu_photo_events_idx";
    ALTER TABLE "page_content" DROP CONSTRAINT IF EXISTS "page_content_menu_photo_events_id_media_id_fk";
    ALTER TABLE "page_content" DROP COLUMN IF EXISTS "menu_photo_events_id";
    DROP INDEX IF EXISTS "page_content_menu_photo_marketplace_idx";
    ALTER TABLE "page_content" DROP CONSTRAINT IF EXISTS "page_content_menu_photo_marketplace_id_media_id_fk";
    ALTER TABLE "page_content" DROP COLUMN IF EXISTS "menu_photo_marketplace_id";
    DROP INDEX IF EXISTS "page_content_menu_photo_get_involved_idx";
    ALTER TABLE "page_content" DROP CONSTRAINT IF EXISTS "page_content_menu_photo_get_involved_id_media_id_fk";
    ALTER TABLE "page_content" DROP COLUMN IF EXISTS "menu_photo_get_involved_id";
  `)
}
