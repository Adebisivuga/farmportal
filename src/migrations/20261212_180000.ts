import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-vercel-postgres'

/**
 * Data only: describes each of the 44 FF Photos library images for screen readers and image search.
 * A row is updated only while it still has the original placeholder alt text, matched by id and
 * file name, so alt text someone has already rewritten in the admin is left alone.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    UPDATE "media" AS m
    SET "alt" = v.alt
    FROM (VALUES
      (1, 'AfroVanConnect_FFCF-11.jpg', 'A FARE Farms grower and a volunteer plant seedlings in wooden raised beds on a grassy hillside, with mountains in the distance.'),
      (2, 'AfroVanConnect_FFCF-10.jpg', 'A grower in a toque and yellow vest kneels to set a seedling into a raised bed with gloved hands.'),
      (3, 'AfroVanConnect_FFCF-12.jpg', 'A grower in a yellow vest and plaid shirt leans over a raised bed, planting seedlings with gloved hands.'),
      (4, 'AfroVanConnect_FFCF-13.jpg', 'A grower plants seedlings in a raised bed outside a teal community building.'),
      (5, 'AfroVanConnect_FFCF-14.jpg', 'A hand works a trowel into dark soil beside young seedlings in a raised bed.'),
      (6, 'AfroVanConnect_FFCF-15.jpg', 'Gloved hands lower a seedling into dark soil among young plants in a raised bed.'),
      (7, 'AfroVanConnect_FFCF-16.jpg', 'A bare hand and a gloved hand plant a seedling in dark soil.'),
      (8, 'AfroVanConnect_FFCF-17.jpg', 'A grower plants seedlings in a raised bed beside purple flowers, with city towers in the distance.'),
      (9, 'AfroVanConnect_FFCF-20.jpg', 'Gloved hands set a leafy seedling and its soil block into a raised bed.'),
      (10, 'AfroVanConnect_FFCF-21.jpg', 'Gloved hands press soil around a newly planted leafy seedling.'),
      (11, 'AfroVanConnect_FFCF-23.jpg', 'Young leafy seedlings planted in dark soil, with purple flowers behind the bed.'),
      (12, 'AfroVanConnect_FFCF-26.jpg', 'Water from a hose soaks young seedlings in a wooden raised bed.'),
      (13, 'AfroVanConnect_FFCF-7.jpg', 'Close-up of leafy green seedlings in a planting tray.'),
      (14, 'AfroVanConnect_FFCF-8.jpg', 'A grower lowers a tray of seedlings into a raised bed on an open lawn.'),
      (15, 'AfroVanConnect_FFCF-9.jpg', 'A grower in a yellow vest stands among wooden raised beds on an open lawn, with trees behind.'),
      (16, 'Green Healthy Food Photo Collage copy.jpg', 'Collage of garden photos: red dahlias, leafy greens, cream lilies and orange flowers.'),
      (17, 'Green Healthy Food Photo Collage.jpg', 'Collage of garden photos: red dahlias, leafy greens, cream lilies and orange flowers.'),
      (18, 'IMG_0215 copy.jpg', 'New wooden raised beds on a lawn in front of a building with a tall, angled roof.'),
      (19, 'IMG_0236 copy.jpg', 'A gardener crouches beside rows of raised beds planted with young greens on a sloped lot.'),
      (20, 'IMG_0240 copy.jpg', 'Volunteers in hats and vests work among newly built raised beds on a waterfront lawn.'),
      (21, 'IMG_0241 copy.jpg', 'Volunteers fill and tend new raised beds on a grassy field by the water.'),
      (22, 'IMG_0242 copy.jpg', 'Volunteers work among rows of raised beds of fresh soil on a waterfront lawn.'),
      (23, 'IMG_1185 copy.jpg', 'A hand holds a truss of cherry tomatoes ripening from green to red.'),
      (24, 'IMG_1999.jpg', 'A guide leads a garden tour group past planted beds in front of a domed building on a sunny day.'),
      (25, 'IMG_2001.jpg', 'Visitors in sun hats gather around a guide during a garden tour beside a domed building.'),
      (26, 'IMG_2002.jpg', 'A garden tour group listens to a guide among planted beds near a domed building.'),
      (27, 'IMG_2008.jpg', 'A guide speaks to visitors among tall sunflowers and garden beds outside a teal building.'),
      (28, 'IMG_2009.jpg', 'A guide in a colourful cap holds a clipboard and speaks beside tall yellow flowers.'),
      (29, 'IMG_2010.jpg', 'Visitors explore a flowering garden in front of a building with a tall, angled glass roof.'),
      (30, 'IMG_2011.jpg', 'A garden tour group gathers among planted beds outside a building with a tall, angled glass roof.'),
      (31, 'IMG_2687 copy.jpg', 'Empty wooden raised beds on a lawn beside a wooded path.'),
      (32, 'IMG_3755.jpg', 'Deep red dahlias blooming in a raised bed, with city towers in the distance.'),
      (33, 'IMG_3756.jpg', 'Red dahlias and green foliage in a raised bed, with city towers on the horizon.'),
      (34, 'IMG_3757.jpg', 'Cream-coloured lilies in bloom among green garden foliage.'),
      (35, 'IMG_3758.jpg', 'Orange flowers blooming among dense green foliage in the garden.'),
      (36, 'IMG_3759.jpg', 'Leafy vegetable plants growing thickly in a wooden raised bed beside a building.'),
      (37, 'IMG_3762.jpg', 'Tall leafy plants fill a wooden raised bed on an open field.'),
      (38, 'IMG_3763.jpg', 'Raised beds of leafy greens and vegetables on an open field, with the city skyline behind.'),
      (39, 'IMG_3764.jpg', 'Close-up of tall, leafy plants growing in bright sunlight.'),
      (40, 'IMG_3766.jpg', 'A raised bed of young leafy greens, with taller plants at the back, on an open lawn.'),
      (41, 'IMG_3767.jpg', 'A raised bed of young greens and taller leafy plants on an open field, with mountains behind.'),
      (42, 'IMG_4568.jpg', 'Raised garden beds full of greens and flowers, with the city skyline under a cloudy sky.'),
      (43, 'PXL_20250823_201600056 copy.jpg', 'Garden tour participants in sun hats gather beside an information sign among trees.'),
      (44, 'PXL_20250823_201828952 copy.jpg', 'A guide in a colourful cap holds up a sheet for visitors beside a garden information sign.')
    ) AS v(id, filename, alt)
    WHERE m."id" = v.id
      AND m."filename" = v.filename
      AND m."alt" IN ('FARE Farms community gathering', 'FARE Farms community and garden photograph', 'Healthy food and garden collage', 'FARE Farms garden and land photograph', 'FARE Farms land and garden photograph');
  `)
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Nothing to undo: the old placeholder text carried no information.
}
