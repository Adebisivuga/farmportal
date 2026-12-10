import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE IF NOT EXISTS "page_content_roots_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "page_content_land_gardens_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "page_content_food_culture_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "page_content_events_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "page_content" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  DO $$ BEGIN
    ALTER TABLE "page_content_roots_gallery" ADD CONSTRAINT "page_content_roots_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN
    ALTER TABLE "page_content_roots_gallery" ADD CONSTRAINT "page_content_roots_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_content"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN
    ALTER TABLE "page_content_land_gardens_gallery" ADD CONSTRAINT "page_content_land_gardens_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN
    ALTER TABLE "page_content_land_gardens_gallery" ADD CONSTRAINT "page_content_land_gardens_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_content"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN
    ALTER TABLE "page_content_food_culture_gallery" ADD CONSTRAINT "page_content_food_culture_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN
    ALTER TABLE "page_content_food_culture_gallery" ADD CONSTRAINT "page_content_food_culture_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_content"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN
    ALTER TABLE "page_content_events_gallery" ADD CONSTRAINT "page_content_events_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN
    ALTER TABLE "page_content_events_gallery" ADD CONSTRAINT "page_content_events_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_content"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  CREATE INDEX IF NOT EXISTS "page_content_roots_gallery_order_idx" ON "page_content_roots_gallery" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "page_content_roots_gallery_parent_id_idx" ON "page_content_roots_gallery" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "page_content_roots_gallery_image_idx" ON "page_content_roots_gallery" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "page_content_land_gardens_gallery_order_idx" ON "page_content_land_gardens_gallery" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "page_content_land_gardens_gallery_parent_id_idx" ON "page_content_land_gardens_gallery" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "page_content_land_gardens_gallery_image_idx" ON "page_content_land_gardens_gallery" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "page_content_food_culture_gallery_order_idx" ON "page_content_food_culture_gallery" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "page_content_food_culture_gallery_parent_id_idx" ON "page_content_food_culture_gallery" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "page_content_food_culture_gallery_image_idx" ON "page_content_food_culture_gallery" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "page_content_events_gallery_order_idx" ON "page_content_events_gallery" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "page_content_events_gallery_parent_id_idx" ON "page_content_events_gallery" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "page_content_events_gallery_image_idx" ON "page_content_events_gallery" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE IF EXISTS "page_content_roots_gallery" CASCADE;
  DROP TABLE IF EXISTS "page_content_land_gardens_gallery" CASCADE;
  DROP TABLE IF EXISTS "page_content_food_culture_gallery" CASCADE;
  DROP TABLE IF EXISTS "page_content_events_gallery" CASCADE;
  DROP TABLE IF EXISTS "page_content" CASCADE;`)
}
