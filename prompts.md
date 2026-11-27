# Peek-a-mood image prompts

10 images: 7 demo images (one per feeling) and 3 level images.

For each image:
1. Run prompt A in an image generator.
2. Attach the resulting image to a vision model and run prompt B.
3. Save the image and JSON under the scene id (for example, `demo-joy.png` and `demo-joy.json`).

## Demo: Joy (scene tone: grief) (`demo-joy`)

### A. Generate the image

```text
A crowded 16th-century Netherlandish oil painting on wood panel in the style of Pieter Bruegel the Elder's village scenes: bird's-eye view, dozens of small figures doing everyday activities, medieval European village, visible brushwork, aged earthy palette, soft natural light, wide 16:9 format, no focal point. No text, no letters, no captions.

Setting: a village the morning after a funeral, under a heavy grey sky.
Crowd activity: mourners in black filing toward a chapel, a widow being comforted at a doorway, candles being carried, a cart bearing a plain coffin.
Overall mood: grief. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a small pale, weathered balloon half-buried in a pile of discarded rags on a cart, barely showing above the rim
2. a snapped wooden spoon half-buried in a jumble of broken crates and firewood beside a cart
3. a single wilted stem drooping among a crowd of other potted plants crammed on a window ledge, shaded the same dull colour as the sill behind it
4. a small lantern hanging among a cluster of tools and coiled rope under a shadowed eave, its flame almost indistinguishable from the dark wood around it
5. a small wooden bucket half-hidden among a cluster of barrels and crates stacked by a well
6. a short wooden ladder half-hidden among stacked timber and crates leaning against a shed wall

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other balloons, spoons, potted flowers, lanterns, buckets, ladders anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
balloon | pale balloon | a small pale, weathered balloon half-buried in a pile of discarded rags on a cart, barely showing above the rim | joy
spoon | snapped spoon | a snapped wooden spoon half-buried in a jumble of broken crates and firewood beside a cart | anger
flower | wilted flower | a single wilted stem drooping among a crowd of other potted plants crammed on a window ledge, shaded the same dull colour as the sill behind it | sadness
lantern | dim lantern | a small lantern hanging among a cluster of tools and coiled rope under a shadowed eave, its flame almost indistinguishable from the dark wood around it | fear
bucket | wooden bucket | a small wooden bucket half-hidden among a cluster of barrels and crates stacked by a well | null
ladder | wooden ladder | a short wooden ladder half-hidden among stacked timber and crates leaning against a shed wall | null

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given. Use JSON null, not the string "null".
- Return all 6 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-joy","intendedFeeling":"joy","intendedObjectId":"balloon","objects":[{"id":"balloon","label":"pale balloon","feeling":"joy","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Demo: Sadness (scene tone: celebration) (`demo-sadness`)

### A. Generate the image

```text
A crowded 16th-century Netherlandish oil painting on wood panel in the style of Pieter Bruegel the Elder's village scenes: bird's-eye view, dozens of small figures doing everyday activities, medieval European village, visible brushwork, aged earthy palette, soft natural light, wide 16:9 format, no focal point. No text, no letters, no captions.

Setting: a sunlit village wedding procession.
Crowd activity: fiddlers and a piper leading the way, children dancing in a ring, a bride and groom showered with petals, neighbours laughing at long feast tables.
Overall mood: celebration. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a single wilted stem drooping among a crowd of other potted plants crammed on a window ledge, shaded the same dull colour as the sill behind it
2. a small pale, weathered balloon half-buried in a pile of discarded rags on a cart, barely showing above the rim
3. two small clay cups lost among a cluttered stack of pots and jars piled on a low wall
4. a snapped wooden spoon half-buried in a jumble of broken crates and firewood beside a cart
5. a straw broom half-hidden among a stack of tools and poles in a cluttered corner by a fence
6. a tied grain sack half-buried among a pile of other sacks and crates by a doorway

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other potted flowers, balloons, cups, spoons, brooms, grain sacks anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
flower | wilted flower | a single wilted stem drooping among a crowd of other potted plants crammed on a window ledge, shaded the same dull colour as the sill behind it | sadness
balloon | pale balloon | a small pale, weathered balloon half-buried in a pile of discarded rags on a cart, barely showing above the rim | joy
cups | two cups | two small clay cups lost among a cluttered stack of pots and jars piled on a low wall | friendship
spoon | snapped spoon | a snapped wooden spoon half-buried in a jumble of broken crates and firewood beside a cart | anger
broom | straw broom | a straw broom half-hidden among a stack of tools and poles in a cluttered corner by a fence | null
sack | grain sack | a tied grain sack half-buried among a pile of other sacks and crates by a doorway | null

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given. Use JSON null, not the string "null".
- Return all 6 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-sadness","intendedFeeling":"sadness","intendedObjectId":"flower","objects":[{"id":"flower","label":"wilted flower","feeling":"sadness","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Demo: Anger (scene tone: calm) (`demo-anger`)

### A. Generate the image

```text
A crowded 16th-century Netherlandish oil painting on wood panel in the style of Pieter Bruegel the Elder's village scenes: bird's-eye view, dozens of small figures doing everyday activities, medieval European village, visible brushwork, aged earthy palette, soft natural light, wide 16:9 format, no focal point. No text, no letters, no captions.

Setting: a quiet village at first light, before anyone has properly woken.
Crowd activity: a shepherd leading sheep down an empty lane, an old man dozing on a bench, women drawing water in silence at a well, cats sunning themselves on rooftops.
Overall mood: calm. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a snapped wooden spoon half-buried in a jumble of broken crates and firewood beside a cart
2. a small pale, weathered balloon half-buried in a pile of discarded rags on a cart, barely showing above the rim
3. a single green shoot barely showing among a heap of fallen leaves and loose stones at the base of a wall
4. two small clay cups lost among a cluttered stack of pots and jars piled on a low wall
5. a coil of rope half-hidden among tools and sacks hanging under an eave
6. a spare cart wheel half-hidden among a stack of timber and tools leaning against a wall

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other spoons, balloons, seedlings, cups, coiled ropes, loose cart wheels anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
spoon | snapped spoon | a snapped wooden spoon half-buried in a jumble of broken crates and firewood beside a cart | anger
balloon | pale balloon | a small pale, weathered balloon half-buried in a pile of discarded rags on a cart, barely showing above the rim | joy
seedling | green shoot | a single green shoot barely showing among a heap of fallen leaves and loose stones at the base of a wall | hope
cups | two cups | two small clay cups lost among a cluttered stack of pots and jars piled on a low wall | friendship
rope | coiled rope | a coil of rope half-hidden among tools and sacks hanging under an eave | null
wheel | cart wheel | a spare cart wheel half-hidden among a stack of timber and tools leaning against a wall | null

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given. Use JSON null, not the string "null".
- Return all 6 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-anger","intendedFeeling":"anger","intendedObjectId":"spoon","objects":[{"id":"spoon","label":"snapped spoon","feeling":"anger","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Demo: Fear (scene tone: safety) (`demo-fear`)

### A. Generate the image

```text
A crowded 16th-century Netherlandish oil painting on wood panel in the style of Pieter Bruegel the Elder's village scenes: bird's-eye view, dozens of small figures doing everyday activities, medieval European village, visible brushwork, aged earthy palette, soft natural light, wide 16:9 format, no focal point. No text, no letters, no captions.

Setting: a bright midsummer village fair at midday.
Crowd activity: jugglers performing for a crowd, children chasing hoops across the green, families picnicking on blankets, a piper leading a cheerful parade.
Overall mood: safety. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a small lantern hanging among a cluster of tools and coiled rope under a shadowed eave, its flame almost indistinguishable from the dark wood around it
2. a small bundle of dried wildflowers half-hidden among stacked firewood and sacks piled by a doorway, the same dusty brown as the wood
3. two small clay cups lost among a cluttered stack of pots and jars piled on a low wall
4. a single green shoot barely showing among a heap of fallen leaves and loose stones at the base of a wall
5. a straw broom half-hidden among a stack of tools and poles in a cluttered corner by a fence
6. a small clay jug half-hidden among a cluster of pots and jars on a barrel lid

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other lanterns, tied bundles of dried flowers, cups, seedlings, brooms, jugs anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
lantern | dim lantern | a small lantern hanging among a cluster of tools and coiled rope under a shadowed eave, its flame almost indistinguishable from the dark wood around it | fear
posy | wildflower posy | a small bundle of dried wildflowers half-hidden among stacked firewood and sacks piled by a doorway, the same dusty brown as the wood | love
cups | two cups | two small clay cups lost among a cluttered stack of pots and jars piled on a low wall | friendship
seedling | green shoot | a single green shoot barely showing among a heap of fallen leaves and loose stones at the base of a wall | hope
broom | straw broom | a straw broom half-hidden among a stack of tools and poles in a cluttered corner by a fence | null
jug | clay jug | a small clay jug half-hidden among a cluster of pots and jars on a barrel lid | null

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given. Use JSON null, not the string "null".
- Return all 6 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-fear","intendedFeeling":"fear","intendedObjectId":"lantern","objects":[{"id":"lantern","label":"dim lantern","feeling":"fear","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Demo: Love (scene tone: indifference) (`demo-love`)

### A. Generate the image

```text
A crowded 16th-century Netherlandish oil painting on wood panel in the style of Pieter Bruegel the Elder's village scenes: bird's-eye view, dozens of small figures doing everyday activities, medieval European village, visible brushwork, aged earthy palette, soft natural light, wide 16:9 format, no focal point. No text, no letters, no captions.

Setting: a bleak village street in late autumn, where people keep to themselves.
Crowd activity: solitary figures walking apart without greeting each other, a peddler ignored at a shuttered stall, a lone dog scavenging in an empty square.
Overall mood: indifference. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a small bundle of dried wildflowers half-hidden among stacked firewood and sacks piled by a doorway, the same dusty brown as the wood
2. a snapped wooden spoon half-buried in a jumble of broken crates and firewood beside a cart
3. a small lantern hanging among a cluster of tools and coiled rope under a shadowed eave, its flame almost indistinguishable from the dark wood around it
4. a single wilted stem drooping among a crowd of other potted plants crammed on a window ledge, shaded the same dull colour as the sill behind it
5. a spare cart wheel half-hidden among a stack of timber and tools leaning against a wall
6. a short wooden ladder half-hidden among stacked timber and crates leaning against a shed wall

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other tied bundles of dried flowers, spoons, lanterns, potted flowers, loose cart wheels, ladders anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
posy | wildflower posy | a small bundle of dried wildflowers half-hidden among stacked firewood and sacks piled by a doorway, the same dusty brown as the wood | love
spoon | snapped spoon | a snapped wooden spoon half-buried in a jumble of broken crates and firewood beside a cart | anger
lantern | dim lantern | a small lantern hanging among a cluster of tools and coiled rope under a shadowed eave, its flame almost indistinguishable from the dark wood around it | fear
flower | wilted flower | a single wilted stem drooping among a crowd of other potted plants crammed on a window ledge, shaded the same dull colour as the sill behind it | sadness
wheel | cart wheel | a spare cart wheel half-hidden among a stack of timber and tools leaning against a wall | null
ladder | wooden ladder | a short wooden ladder half-hidden among stacked timber and crates leaning against a shed wall | null

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given. Use JSON null, not the string "null".
- Return all 6 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-love","intendedFeeling":"love","intendedObjectId":"posy","objects":[{"id":"posy","label":"wildflower posy","feeling":"love","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Demo: Hope (scene tone: despair) (`demo-hope`)

### A. Generate the image

```text
A crowded 16th-century Netherlandish oil painting on wood panel in the style of Pieter Bruegel the Elder's village scenes: bird's-eye view, dozens of small figures doing everyday activities, medieval European village, visible brushwork, aged earthy palette, soft natural light, wide 16:9 format, no focal point. No text, no letters, no captions.

Setting: a village the season after a failed harvest, fields scorched and bare.
Crowd activity: farmers surveying ruined crops in silence, a collapsed fence left unmended, beggars waiting at a chapel door, an empty market of shuttered stalls.
Overall mood: despair. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a single green shoot barely showing among a heap of fallen leaves and loose stones at the base of a wall
2. a small lantern hanging among a cluster of tools and coiled rope under a shadowed eave, its flame almost indistinguishable from the dark wood around it
3. a snapped wooden spoon half-buried in a jumble of broken crates and firewood beside a cart
4. a small pale, weathered balloon half-buried in a pile of discarded rags on a cart, barely showing above the rim
5. a small wooden bucket half-hidden among a cluster of barrels and crates stacked by a well
6. a coil of rope half-hidden among tools and sacks hanging under an eave

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other seedlings, lanterns, spoons, balloons, buckets, coiled ropes anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
seedling | green shoot | a single green shoot barely showing among a heap of fallen leaves and loose stones at the base of a wall | hope
lantern | dim lantern | a small lantern hanging among a cluster of tools and coiled rope under a shadowed eave, its flame almost indistinguishable from the dark wood around it | fear
spoon | snapped spoon | a snapped wooden spoon half-buried in a jumble of broken crates and firewood beside a cart | anger
balloon | pale balloon | a small pale, weathered balloon half-buried in a pile of discarded rags on a cart, barely showing above the rim | joy
bucket | wooden bucket | a small wooden bucket half-hidden among a cluster of barrels and crates stacked by a well | null
rope | coiled rope | a coil of rope half-hidden among tools and sacks hanging under an eave | null

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given. Use JSON null, not the string "null".
- Return all 6 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-hope","intendedFeeling":"hope","intendedObjectId":"seedling","objects":[{"id":"seedling","label":"green shoot","feeling":"hope","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Demo: Friendship (scene tone: loneliness) (`demo-friendship`)

### A. Generate the image

```text
A crowded 16th-century Netherlandish oil painting on wood panel in the style of Pieter Bruegel the Elder's village scenes: bird's-eye view, dozens of small figures doing everyday activities, medieval European village, visible brushwork, aged earthy palette, soft natural light, wide 16:9 format, no focal point. No text, no letters, no captions.

Setting: a riverside wharf at dusk, most villagers already shut indoors.
Crowd activity: a single rower crossing the river alone, an old woman sitting apart on the bank, boats tied up and unused, a shuttered inn.
Overall mood: loneliness. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. two small clay cups lost among a cluttered stack of pots and jars piled on a low wall
2. a single wilted stem drooping among a crowd of other potted plants crammed on a window ledge, shaded the same dull colour as the sill behind it
3. a small lantern hanging among a cluster of tools and coiled rope under a shadowed eave, its flame almost indistinguishable from the dark wood around it
4. a snapped wooden spoon half-buried in a jumble of broken crates and firewood beside a cart
5. a tied grain sack half-buried among a pile of other sacks and crates by a doorway
6. a small wicker basket half-hidden among a cluster of crates and barrels stacked nearby

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other cups, potted flowers, lanterns, spoons, grain sacks, empty baskets anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
cups | two cups | two small clay cups lost among a cluttered stack of pots and jars piled on a low wall | friendship
flower | wilted flower | a single wilted stem drooping among a crowd of other potted plants crammed on a window ledge, shaded the same dull colour as the sill behind it | sadness
lantern | dim lantern | a small lantern hanging among a cluster of tools and coiled rope under a shadowed eave, its flame almost indistinguishable from the dark wood around it | fear
spoon | snapped spoon | a snapped wooden spoon half-buried in a jumble of broken crates and firewood beside a cart | anger
sack | grain sack | a tied grain sack half-buried among a pile of other sacks and crates by a doorway | null
basket | wicker basket | a small wicker basket half-hidden among a cluster of crates and barrels stacked nearby | null

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given. Use JSON null, not the string "null".
- Return all 6 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-friendship","intendedFeeling":"friendship","intendedObjectId":"cups","objects":[{"id":"cups","label":"two cups","feeling":"friendship","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Level 2: intended feeling Sadness (scene tone: festivity) (`level-2`)

### A. Generate the image

```text
A crowded 16th-century Netherlandish oil painting on wood panel in the style of Pieter Bruegel the Elder's village scenes: bird's-eye view, dozens of small figures doing everyday activities, medieval European village, visible brushwork, aged earthy palette, soft natural light, wide 16:9 format, no focal point. No text, no letters, no captions.

Setting: a lively midwinter fair on a frozen river.
Crowd activity: skaters racing and laughing, merchants selling sweets from stalls, children building snowmen, a fiddler playing beside a bonfire.
Overall mood: festivity. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a tiny wooden toy horse half-buried in a pile of discarded straw and rags under a cart
2. a small wooden bucket half-hidden among a cluster of barrels and crates stacked by a well
3. a straw broom half-hidden among a stack of tools and poles in a cluttered corner by a fence
4. a short wooden ladder half-hidden among stacked timber and crates leaning against a shed wall
5. a tied grain sack half-buried among a pile of other sacks and crates by a doorway
6. a small clay jug half-hidden among a cluster of pots and jars on a barrel lid

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other toy horses, buckets, brooms, ladders, grain sacks, jugs anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
toyhorse | toppled toy horse | a tiny wooden toy horse half-buried in a pile of discarded straw and rags under a cart | sadness
bucket | wooden bucket | a small wooden bucket half-hidden among a cluster of barrels and crates stacked by a well | null
broom | straw broom | a straw broom half-hidden among a stack of tools and poles in a cluttered corner by a fence | null
ladder | wooden ladder | a short wooden ladder half-hidden among stacked timber and crates leaning against a shed wall | null
sack | grain sack | a tied grain sack half-buried among a pile of other sacks and crates by a doorway | null
jug | clay jug | a small clay jug half-hidden among a cluster of pots and jars on a barrel lid | null

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given. Use JSON null, not the string "null".
- Return all 6 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"level-2","intendedFeeling":"sadness","intendedObjectId":"toyhorse","objects":[{"id":"toyhorse","label":"toppled toy horse","feeling":"sadness","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Level 3: intended feeling Friendship (scene tone: isolation) (`level-3`)

### A. Generate the image

```text
A crowded 16th-century Netherlandish oil painting on wood panel in the style of Pieter Bruegel the Elder's village scenes: bird's-eye view, dozens of small figures doing everyday activities, medieval European village, visible brushwork, aged earthy palette, soft natural light, wide 16:9 format, no focal point. No text, no letters, no captions.

Setting: a harvest field at dusk, long after most workers have gone home.
Crowd activity: a few solitary gleaners picking over the stubble alone, an old farmer eating in silence beside his cart, empty haystacks casting long shadows, a dog wandering untended.
Overall mood: isolation. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. two worn walking sticks half-hidden among a stack of tools and poles leaning against a fence
2. a small wooden bucket half-hidden among a cluster of barrels and crates stacked by a well
3. a coil of rope half-hidden among tools and sacks hanging under an eave
4. a spare cart wheel half-hidden among a stack of timber and tools leaning against a wall
5. a small wicker basket half-hidden among a cluster of crates and barrels stacked nearby
6. a small clay jug half-hidden among a cluster of pots and jars on a barrel lid
7. a short wooden ladder half-hidden among stacked timber and crates leaning against a shed wall

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other walking sticks, buckets, coiled ropes, loose cart wheels, empty baskets, jugs, ladders anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
sticks | two walking sticks | two worn walking sticks half-hidden among a stack of tools and poles leaning against a fence | friendship
bucket | wooden bucket | a small wooden bucket half-hidden among a cluster of barrels and crates stacked by a well | null
rope | coiled rope | a coil of rope half-hidden among tools and sacks hanging under an eave | null
wheel | cart wheel | a spare cart wheel half-hidden among a stack of timber and tools leaning against a wall | null
basket | wicker basket | a small wicker basket half-hidden among a cluster of crates and barrels stacked nearby | null
jug | clay jug | a small clay jug half-hidden among a cluster of pots and jars on a barrel lid | null
ladder | wooden ladder | a short wooden ladder half-hidden among stacked timber and crates leaning against a shed wall | null

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given. Use JSON null, not the string "null".
- Return all 7 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"level-3","intendedFeeling":"friendship","intendedObjectId":"sticks","objects":[{"id":"sticks","label":"two walking sticks","feeling":"friendship","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Level 4: intended feeling Hope (scene tone: despair) (`level-4`)

### A. Generate the image

```text
A crowded 16th-century Netherlandish oil painting on wood panel in the style of Pieter Bruegel the Elder's village scenes: bird's-eye view, dozens of small figures doing everyday activities, medieval European village, visible brushwork, aged earthy palette, soft natural light, wide 16:9 format, no focal point. No text, no letters, no captions.

Setting: a farmyard the morning after a failed harvest, mud and wreckage everywhere.
Crowd activity: weary farmhands repairing a collapsed barn, a widow salvaging grain from spoiled sacks, hungry dogs scavenging scraps, villagers queueing at a meagre soup pot.
Overall mood: despair. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a single pale blossom barely visible among a dense stack of firewood and bare branches
2. a small wooden bucket half-hidden among a cluster of barrels and crates stacked by a well
3. a coil of rope half-hidden among tools and sacks hanging under an eave
4. a straw broom half-hidden among a stack of tools and poles in a cluttered corner by a fence
5. a tied grain sack half-buried among a pile of other sacks and crates by a doorway
6. a spare cart wheel half-hidden among a stack of timber and tools leaning against a wall
7. a small wicker basket half-hidden among a cluster of crates and barrels stacked nearby
8. a short wooden ladder half-hidden among stacked timber and crates leaning against a shed wall

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other blossoms, buckets, coiled ropes, brooms, grain sacks, loose cart wheels, empty baskets, ladders anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
blossom | single blossom | a single pale blossom barely visible among a dense stack of firewood and bare branches | hope
bucket | wooden bucket | a small wooden bucket half-hidden among a cluster of barrels and crates stacked by a well | null
rope | coiled rope | a coil of rope half-hidden among tools and sacks hanging under an eave | null
broom | straw broom | a straw broom half-hidden among a stack of tools and poles in a cluttered corner by a fence | null
sack | grain sack | a tied grain sack half-buried among a pile of other sacks and crates by a doorway | null
wheel | cart wheel | a spare cart wheel half-hidden among a stack of timber and tools leaning against a wall | null
basket | wicker basket | a small wicker basket half-hidden among a cluster of crates and barrels stacked nearby | null
ladder | wooden ladder | a short wooden ladder half-hidden among stacked timber and crates leaning against a shed wall | null

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given. Use JSON null, not the string "null".
- Return all 8 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"level-4","intendedFeeling":"hope","intendedObjectId":"blossom","objects":[{"id":"blossom","label":"single blossom","feeling":"hope","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```
