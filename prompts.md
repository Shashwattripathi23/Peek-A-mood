# Peek-a-mood image prompts

10 images: 7 demo images (one per positive feeling) and 3 level images.

Idea: every hidden object stands for a positive feeling, while the crowd, setting and mood of each scene are negative. Each object appears in only one image, and the first object listed in each image is the main one to find.

For each image:
1. Run prompt A in an image generator.
2. Attach the resulting image to a vision model and run prompt B.
3. Save the image and JSON under the scene id (for example, `demo-joy.png` and `demo-joy.json`).

## Demo: Joy (scene tone: grief) (`demo-joy`)

### A. Generate the image

```text
IMAGE QUALITY (these rules take priority over any size or visibility wording below): Render the image in the highest resolution available, with razor-sharp focus across the entire canvas, crisp edges, fine clean detail and no blur, no soft focus, no depth-of-field effect, no smudging, no motion blur and no melted or distorted shapes. Each listed hidden object must be a complete, recognisable item with a clear, distinct silhouette: fully visible, side-on or three-quarter view, never cut off, never overlapped or covered by anything, never merged into its surroundings. Make each one about 1 to 2% of the image area (small, but clearly readable when zoomed in), painted with sharp edges and a slightly lighter or darker tone than its immediate neighbours so the shape stands out on close inspection. It must still look like part of the painting (same palette and brushwork, no glow, no outline, no bright colours). Draw the hidden objects and the faces of nearby figures with the same fine detail as the rest of the scene.

A crowded 16th-century Netherlandish oil painting on oak panel in the manner of Pieter Bruegel the Elder and his followers: a wide panoramic medieval European village view from a raised vantage point with a high horizon, framed by timber-framed and thatched buildings on both sides where the setting allows, with a winding path or waterway leading back to distant rooftops and a church tower. Dozens of small, finely painted figures in period peasant dress (white linen headscarves, russet, blue and teal clothing) doing everyday activities, each with a clear face, posture and gesture, spread across the whole scene with no focal point. Thin glazed layers of oil paint, visible fine brushwork, warm ochre, umber and olive palette with small touches of muted red and blue, soft natural light, an aged varnished surface with fine craquelure, sharp detail across the whole image, wide 16:9 format. Not a cartoon, not a digital illustration: no flat colours, no heavy outlines, no glossy modern look. No text, no letters, no captions.

Setting: a village the morning after a funeral, under a heavy grey sky.
Crowd activity: mourners in black filing toward a chapel, a widow being comforted at a doorway, candles being carried, a cart bearing a plain coffin.
Overall mood: grief. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a small pale, weathered balloon half-buried in a pile of discarded rags on a cart, barely showing above the rim
2. a small wooden flute half-hidden among a bundle of reeds and wicker baskets stacked beside a doorway
3. a small wooden spinning top lying half-buried in a pile of straw and rags under a cart

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other balloons, flutes, spinning tops anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
balloon | pale balloon | a small pale, weathered balloon half-buried in a pile of discarded rags on a cart, barely showing above the rim | joy
flute | wooden flute | a small wooden flute half-hidden among a bundle of reeds and wicker baskets stacked beside a doorway | joy
top | spinning top | a small wooden spinning top lying half-buried in a pile of straw and rags under a cart | playfulness

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given.
- Return all 3 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-joy","intendedFeeling":"joy","intendedObjectId":"balloon","objects":[{"id":"balloon","label":"pale balloon","feeling":"joy","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Demo: Love (scene tone: indifference) (`demo-love`)

### A. Generate the image

```text
IMAGE QUALITY (these rules take priority over any size or visibility wording below): Render the image in the highest resolution available, with razor-sharp focus across the entire canvas, crisp edges, fine clean detail and no blur, no soft focus, no depth-of-field effect, no smudging, no motion blur and no melted or distorted shapes. Each listed hidden object must be a complete, recognisable item with a clear, distinct silhouette: fully visible, side-on or three-quarter view, never cut off, never overlapped or covered by anything, never merged into its surroundings. Make each one about 1 to 2% of the image area (small, but clearly readable when zoomed in), painted with sharp edges and a slightly lighter or darker tone than its immediate neighbours so the shape stands out on close inspection. It must still look like part of the painting (same palette and brushwork, no glow, no outline, no bright colours). Draw the hidden objects and the faces of nearby figures with the same fine detail as the rest of the scene.

A crowded 16th-century Netherlandish oil painting on oak panel in the manner of Pieter Bruegel the Elder and his followers: a wide panoramic medieval European village view from a raised vantage point with a high horizon, framed by timber-framed and thatched buildings on both sides where the setting allows, with a winding path or waterway leading back to distant rooftops and a church tower. Dozens of small, finely painted figures in period peasant dress (white linen headscarves, russet, blue and teal clothing) doing everyday activities, each with a clear face, posture and gesture, spread across the whole scene with no focal point. Thin glazed layers of oil paint, visible fine brushwork, warm ochre, umber and olive palette with small touches of muted red and blue, soft natural light, an aged varnished surface with fine craquelure, sharp detail across the whole image, wide 16:9 format. Not a cartoon, not a digital illustration: no flat colours, no heavy outlines, no glossy modern look. No text, no letters, no captions.

Setting: a bleak village street in late autumn, where people keep to themselves.
Crowd activity: solitary figures walking apart without greeting each other, a peddler ignored at a shuttered stall, a lone dog scavenging in an empty square.
Overall mood: indifference. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a small bundle of dried wildflowers half-hidden among stacked firewood and sacks piled by a doorway, the same dusty brown as the wood
2. a small carved wooden heart half-buried among wood shavings and chisels on a cluttered workbench
3. two small knitted mittens lying side by side among folded cloth and bundled rags on a shuttered stall

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other tied bundles of dried flowers, carved hearts, knitted mittens anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
posy | wildflower posy | a small bundle of dried wildflowers half-hidden among stacked firewood and sacks piled by a doorway, the same dusty brown as the wood | love
heart | carved heart | a small carved wooden heart half-buried among wood shavings and chisels on a cluttered workbench | love
mittens | paired mittens | two small knitted mittens lying side by side among folded cloth and bundled rags on a shuttered stall | tenderness

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given.
- Return all 3 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-love","intendedFeeling":"love","intendedObjectId":"posy","objects":[{"id":"posy","label":"wildflower posy","feeling":"love","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Demo: Hope (scene tone: despair) (`demo-hope`)

### A. Generate the image

```text
IMAGE QUALITY (these rules take priority over any size or visibility wording below): Render the image in the highest resolution available, with razor-sharp focus across the entire canvas, crisp edges, fine clean detail and no blur, no soft focus, no depth-of-field effect, no smudging, no motion blur and no melted or distorted shapes. Each listed hidden object must be a complete, recognisable item with a clear, distinct silhouette: fully visible, side-on or three-quarter view, never cut off, never overlapped or covered by anything, never merged into its surroundings. Make each one about 1 to 2% of the image area (small, but clearly readable when zoomed in), painted with sharp edges and a slightly lighter or darker tone than its immediate neighbours so the shape stands out on close inspection. It must still look like part of the painting (same palette and brushwork, no glow, no outline, no bright colours). Draw the hidden objects and the faces of nearby figures with the same fine detail as the rest of the scene.

A crowded 16th-century Netherlandish oil painting on oak panel in the manner of Pieter Bruegel the Elder and his followers: a wide panoramic medieval European village view from a raised vantage point with a high horizon, framed by timber-framed and thatched buildings on both sides where the setting allows, with a winding path or waterway leading back to distant rooftops and a church tower. Dozens of small, finely painted figures in period peasant dress (white linen headscarves, russet, blue and teal clothing) doing everyday activities, each with a clear face, posture and gesture, spread across the whole scene with no focal point. Thin glazed layers of oil paint, visible fine brushwork, warm ochre, umber and olive palette with small touches of muted red and blue, soft natural light, an aged varnished surface with fine craquelure, sharp detail across the whole image, wide 16:9 format. Not a cartoon, not a digital illustration: no flat colours, no heavy outlines, no glossy modern look. No text, no letters, no captions.

Setting: a village the season after a failed harvest, fields scorched and bare.
Crowd activity: farmers surveying ruined crops in silence, a collapsed fence left unmended, beggars waiting at a chapel door, an empty market of shuttered stalls.
Overall mood: despair. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a single green shoot barely showing among a heap of fallen leaves and loose stones at the base of a wall
2. a small bird's nest holding a few pale eggs tucked among bare twigs and thatch under a ragged eave
3. a single ripe ear of wheat standing among a tangle of dry stalks and weeds along a broken fence

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other seedlings, bird's nests, loose ears of wheat anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
seedling | green shoot | a single green shoot barely showing among a heap of fallen leaves and loose stones at the base of a wall | hope
nest | bird's nest | a small bird's nest holding a few pale eggs tucked among bare twigs and thatch under a ragged eave | hope
wheat | ear of wheat | a single ripe ear of wheat standing among a tangle of dry stalks and weeds along a broken fence | hope

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given.
- Return all 3 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-hope","intendedFeeling":"hope","intendedObjectId":"seedling","objects":[{"id":"seedling","label":"green shoot","feeling":"hope","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Demo: Friendship (scene tone: loneliness) (`demo-friendship`)

### A. Generate the image

```text
IMAGE QUALITY (these rules take priority over any size or visibility wording below): Render the image in the highest resolution available, with razor-sharp focus across the entire canvas, crisp edges, fine clean detail and no blur, no soft focus, no depth-of-field effect, no smudging, no motion blur and no melted or distorted shapes. Each listed hidden object must be a complete, recognisable item with a clear, distinct silhouette: fully visible, side-on or three-quarter view, never cut off, never overlapped or covered by anything, never merged into its surroundings. Make each one about 1 to 2% of the image area (small, but clearly readable when zoomed in), painted with sharp edges and a slightly lighter or darker tone than its immediate neighbours so the shape stands out on close inspection. It must still look like part of the painting (same palette and brushwork, no glow, no outline, no bright colours). Draw the hidden objects and the faces of nearby figures with the same fine detail as the rest of the scene.

A crowded 16th-century Netherlandish oil painting on oak panel in the manner of Pieter Bruegel the Elder and his followers: a wide panoramic medieval European village view from a raised vantage point with a high horizon, framed by timber-framed and thatched buildings on both sides where the setting allows, with a winding path or waterway leading back to distant rooftops and a church tower. Dozens of small, finely painted figures in period peasant dress (white linen headscarves, russet, blue and teal clothing) doing everyday activities, each with a clear face, posture and gesture, spread across the whole scene with no focal point. Thin glazed layers of oil paint, visible fine brushwork, warm ochre, umber and olive palette with small touches of muted red and blue, soft natural light, an aged varnished surface with fine craquelure, sharp detail across the whole image, wide 16:9 format. Not a cartoon, not a digital illustration: no flat colours, no heavy outlines, no glossy modern look. No text, no letters, no captions.

Setting: a riverside wharf at dusk, most villagers already shut indoors.
Crowd activity: a single rower crossing the river alone, an old woman sitting apart on the bank, boats tied up and unused, a shuttered inn.
Overall mood: loneliness. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. two small clay cups lost among a cluttered stack of pots and jars piled on a low wall
2. a small wooden game board with a few carved pieces set out for two players, half-hidden among stacked crates and coiled rope by an inn wall
3. two fishing poles leaning together against a boat hull among tangled nets and oars

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other cups, game boards, fishing poles anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
cups | two cups | two small clay cups lost among a cluttered stack of pots and jars piled on a low wall | friendship
gameboard | game board | a small wooden game board with a few carved pieces set out for two players, half-hidden among stacked crates and coiled rope by an inn wall | companionship
poles | two fishing poles | two fishing poles leaning together against a boat hull among tangled nets and oars | togetherness

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given.
- Return all 3 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-friendship","intendedFeeling":"friendship","intendedObjectId":"cups","objects":[{"id":"cups","label":"two cups","feeling":"friendship","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Demo: Calm (scene tone: panic) (`demo-calm`)

### A. Generate the image

```text
IMAGE QUALITY (these rules take priority over any size or visibility wording below): Render the image in the highest resolution available, with razor-sharp focus across the entire canvas, crisp edges, fine clean detail and no blur, no soft focus, no depth-of-field effect, no smudging, no motion blur and no melted or distorted shapes. Each listed hidden object must be a complete, recognisable item with a clear, distinct silhouette: fully visible, side-on or three-quarter view, never cut off, never overlapped or covered by anything, never merged into its surroundings. Make each one about 1 to 2% of the image area (small, but clearly readable when zoomed in), painted with sharp edges and a slightly lighter or darker tone than its immediate neighbours so the shape stands out on close inspection. It must still look like part of the painting (same palette and brushwork, no glow, no outline, no bright colours). Draw the hidden objects and the faces of nearby figures with the same fine detail as the rest of the scene.

A crowded 16th-century Netherlandish oil painting on oak panel in the manner of Pieter Bruegel the Elder and his followers: a wide panoramic medieval European village view from a raised vantage point with a high horizon, framed by timber-framed and thatched buildings on both sides where the setting allows, with a winding path or waterway leading back to distant rooftops and a church tower. Dozens of small, finely painted figures in period peasant dress (white linen headscarves, russet, blue and teal clothing) doing everyday activities, each with a clear face, posture and gesture, spread across the whole scene with no focal point. Thin glazed layers of oil paint, visible fine brushwork, warm ochre, umber and olive palette with small touches of muted red and blue, soft natural light, an aged varnished surface with fine craquelure, sharp detail across the whole image, wide 16:9 format. Not a cartoon, not a digital illustration: no flat colours, no heavy outlines, no glossy modern look. No text, no letters, no captions.

Setting: a village market in uproar after a cry of fire, bells clanging and smoke rising beyond the rooftops.
Crowd activity: people fleeing with bundles on their backs, an overturned cart spilling goods, merchants shouting and grabbing their wares, children crying in the crush.
Overall mood: panic. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a small cat asleep on a ledge among a crowd of baskets and pots, the same dull brown as the stone around it
2. a small straw beehive sitting at the foot of a wall among baskets, hoes and bundled straw
3. a ball of yarn with two knitting needles resting on a stool among a cluster of baskets and folded cloth

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other cats, beehives, balls of yarn anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
cat | sleeping cat | a small cat asleep on a ledge among a crowd of baskets and pots, the same dull brown as the stone around it | calm
skep | straw beehive | a small straw beehive sitting at the foot of a wall among baskets, hoes and bundled straw | contentment
knitting | ball of yarn | a ball of yarn with two knitting needles resting on a stool among a cluster of baskets and folded cloth | peace

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given.
- Return all 3 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-calm","intendedFeeling":"calm","intendedObjectId":"cat","objects":[{"id":"cat","label":"sleeping cat","feeling":"calm","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Demo: Kindness (scene tone: greed) (`demo-kindness`)

### A. Generate the image

```text
IMAGE QUALITY (these rules take priority over any size or visibility wording below): Render the image in the highest resolution available, with razor-sharp focus across the entire canvas, crisp edges, fine clean detail and no blur, no soft focus, no depth-of-field effect, no smudging, no motion blur and no melted or distorted shapes. Each listed hidden object must be a complete, recognisable item with a clear, distinct silhouette: fully visible, side-on or three-quarter view, never cut off, never overlapped or covered by anything, never merged into its surroundings. Make each one about 1 to 2% of the image area (small, but clearly readable when zoomed in), painted with sharp edges and a slightly lighter or darker tone than its immediate neighbours so the shape stands out on close inspection. It must still look like part of the painting (same palette and brushwork, no glow, no outline, no bright colours). Draw the hidden objects and the faces of nearby figures with the same fine detail as the rest of the scene.

A crowded 16th-century Netherlandish oil painting on oak panel in the manner of Pieter Bruegel the Elder and his followers: a wide panoramic medieval European village view from a raised vantage point with a high horizon, framed by timber-framed and thatched buildings on both sides where the setting allows, with a winding path or waterway leading back to distant rooftops and a church tower. Dozens of small, finely painted figures in period peasant dress (white linen headscarves, russet, blue and teal clothing) doing everyday activities, each with a clear face, posture and gesture, spread across the whole scene with no focal point. Thin glazed layers of oil paint, visible fine brushwork, warm ochre, umber and olive palette with small touches of muted red and blue, soft natural light, an aged varnished surface with fine craquelure, sharp detail across the whole image, wide 16:9 format. Not a cartoon, not a digital illustration: no flat colours, no heavy outlines, no glossy modern look. No text, no letters, no captions.

Setting: a village in a hungry winter, where neighbours guard what little they have.
Crowd activity: a miser counting coins behind a barred door, two women snatching a sack of grain from each other, a shopkeeper turning a beggar away from his stall, a man fencing off the village well.
Overall mood: greed. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a loaf of bread broken into two halves lying side by side on a cloth, half-hidden among empty crates and sacks stacked by a wall
2. a folded woollen cloak half-hidden among stacked firewood and sacks beside a doorway, as if left out for a stranger
3. a small bowl of milk set on a doorstep among a cluster of pots, baskets and a broken pail, as if put out for a stray

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other loaves of bread, folded cloaks, bowls of milk anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
bread | broken loaf | a loaf of bread broken into two halves lying side by side on a cloth, half-hidden among empty crates and sacks stacked by a wall | kindness
cloak | folded cloak | a folded woollen cloak half-hidden among stacked firewood and sacks beside a doorway, as if left out for a stranger | kindness
milk | bowl of milk | a small bowl of milk set on a doorstep among a cluster of pots, baskets and a broken pail, as if put out for a stray | compassion

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given.
- Return all 3 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-kindness","intendedFeeling":"kindness","intendedObjectId":"bread","objects":[{"id":"bread","label":"broken loaf","feeling":"kindness","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Demo: Gratitude (scene tone: resentment) (`demo-gratitude`)

### A. Generate the image

```text
IMAGE QUALITY (these rules take priority over any size or visibility wording below): Render the image in the highest resolution available, with razor-sharp focus across the entire canvas, crisp edges, fine clean detail and no blur, no soft focus, no depth-of-field effect, no smudging, no motion blur and no melted or distorted shapes. Each listed hidden object must be a complete, recognisable item with a clear, distinct silhouette: fully visible, side-on or three-quarter view, never cut off, never overlapped or covered by anything, never merged into its surroundings. Make each one about 1 to 2% of the image area (small, but clearly readable when zoomed in), painted with sharp edges and a slightly lighter or darker tone than its immediate neighbours so the shape stands out on close inspection. It must still look like part of the painting (same palette and brushwork, no glow, no outline, no bright colours). Draw the hidden objects and the faces of nearby figures with the same fine detail as the rest of the scene.

A crowded 16th-century Netherlandish oil painting on oak panel in the manner of Pieter Bruegel the Elder and his followers: a wide panoramic medieval European village view from a raised vantage point with a high horizon, framed by timber-framed and thatched buildings on both sides where the setting allows, with a winding path or waterway leading back to distant rooftops and a church tower. Dozens of small, finely painted figures in period peasant dress (white linen headscarves, russet, blue and teal clothing) doing everyday activities, each with a clear face, posture and gesture, spread across the whole scene with no focal point. Thin glazed layers of oil paint, visible fine brushwork, warm ochre, umber and olive palette with small touches of muted red and blue, soft natural light, an aged varnished surface with fine craquelure, sharp detail across the whole image, wide 16:9 format. Not a cartoon, not a digital illustration: no flat colours, no heavy outlines, no glossy modern look. No text, no letters, no captions.

Setting: a village on tax day under a low grey sky.
Crowd activity: grumbling farmers slamming sacks onto a steward's scales, a steward counting coins with a sneer, neighbours muttering behind each other's backs, a child tugging at a parent's sleeve and being ignored.
Overall mood: resentment. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a small plaited straw figure hung on a post among sacks, sickles and tools in a barn corner
2. a small cloth parcel tied with twine, half-hidden among sacks and crates on a doorstep
3. a small wooden bowl of apples set at the foot of a wayside cross among stones, weeds and fallen branches

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other plaited straw figures, tied parcels, bowls of apples anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
dolly | straw figure | a small plaited straw figure hung on a post among sacks, sickles and tools in a barn corner | gratitude
parcel | tied parcel | a small cloth parcel tied with twine, half-hidden among sacks and crates on a doorstep | gratitude
apples | bowl of apples | a small wooden bowl of apples set at the foot of a wayside cross among stones, weeds and fallen branches | gratitude

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given.
- Return all 3 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"demo-gratitude","intendedFeeling":"gratitude","intendedObjectId":"dolly","objects":[{"id":"dolly","label":"straw figure","feeling":"gratitude","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Level 2: intended feeling Courage (scene tone: fear) (`level-2`)

### A. Generate the image

```text
IMAGE QUALITY (these rules take priority over any size or visibility wording below): Render the image in the highest resolution available, with razor-sharp focus across the entire canvas, crisp edges, fine clean detail and no blur, no soft focus, no depth-of-field effect, no smudging, no motion blur and no melted or distorted shapes. Each listed hidden object must be a complete, recognisable item with a clear, distinct silhouette: fully visible, side-on or three-quarter view, never cut off, never overlapped or covered by anything, never merged into its surroundings. Make each one about 1 to 2% of the image area (small, but clearly readable when zoomed in), painted with sharp edges and a slightly lighter or darker tone than its immediate neighbours so the shape stands out on close inspection. It must still look like part of the painting (same palette and brushwork, no glow, no outline, no bright colours). Draw the hidden objects and the faces of nearby figures with the same fine detail as the rest of the scene.

A crowded 16th-century Netherlandish oil painting on oak panel in the manner of Pieter Bruegel the Elder and his followers: a wide panoramic medieval European village view from a raised vantage point with a high horizon, framed by timber-framed and thatched buildings on both sides where the setting allows, with a winding path or waterway leading back to distant rooftops and a church tower. Dozens of small, finely painted figures in period peasant dress (white linen headscarves, russet, blue and teal clothing) doing everyday activities, each with a clear face, posture and gesture, spread across the whole scene with no focal point. Thin glazed layers of oil paint, visible fine brushwork, warm ochre, umber and olive palette with small touches of muted red and blue, soft natural light, an aged varnished surface with fine craquelure, sharp detail across the whole image, wide 16:9 format. Not a cartoon, not a digital illustration: no flat colours, no heavy outlines, no glossy modern look. No text, no letters, no captions.

Setting: a village at dusk on the eve of a feared raid.
Crowd activity: villagers barring doors and shuttering windows, a watchman trembling at his post, mothers hushing frightened children, torches flickering over anxious faces.
Overall mood: fear. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a child's small wooden sword half-buried in straw and rags under a cart
2. a small round wooden shield leaning among a stack of poles and tools against a fence
3. a small carved wooden lion standing among a cluster of pots and jars on a barrel lid
4. a small cloth pennant tied to a pole among a stack of poles and tools by a wall

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other toy swords, shields, carved lions, pennants anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
sword | wooden sword | a child's small wooden sword half-buried in straw and rags under a cart | courage
shield | small shield | a small round wooden shield leaning among a stack of poles and tools against a fence | courage
lion | carved lion | a small carved wooden lion standing among a cluster of pots and jars on a barrel lid | courage
pennant | cloth pennant | a small cloth pennant tied to a pole among a stack of poles and tools by a wall | pride

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given.
- Return all 4 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"level-2","intendedFeeling":"courage","intendedObjectId":"sword","objects":[{"id":"sword","label":"wooden sword","feeling":"courage","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Level 3: intended feeling Friendship (scene tone: isolation) (`level-3`)

### A. Generate the image

```text
IMAGE QUALITY (these rules take priority over any size or visibility wording below): Render the image in the highest resolution available, with razor-sharp focus across the entire canvas, crisp edges, fine clean detail and no blur, no soft focus, no depth-of-field effect, no smudging, no motion blur and no melted or distorted shapes. Each listed hidden object must be a complete, recognisable item with a clear, distinct silhouette: fully visible, side-on or three-quarter view, never cut off, never overlapped or covered by anything, never merged into its surroundings. Make each one about 1 to 2% of the image area (small, but clearly readable when zoomed in), painted with sharp edges and a slightly lighter or darker tone than its immediate neighbours so the shape stands out on close inspection. It must still look like part of the painting (same palette and brushwork, no glow, no outline, no bright colours). Draw the hidden objects and the faces of nearby figures with the same fine detail as the rest of the scene.

A crowded 16th-century Netherlandish oil painting on oak panel in the manner of Pieter Bruegel the Elder and his followers: a wide panoramic medieval European village view from a raised vantage point with a high horizon, framed by timber-framed and thatched buildings on both sides where the setting allows, with a winding path or waterway leading back to distant rooftops and a church tower. Dozens of small, finely painted figures in period peasant dress (white linen headscarves, russet, blue and teal clothing) doing everyday activities, each with a clear face, posture and gesture, spread across the whole scene with no focal point. Thin glazed layers of oil paint, visible fine brushwork, warm ochre, umber and olive palette with small touches of muted red and blue, soft natural light, an aged varnished surface with fine craquelure, sharp detail across the whole image, wide 16:9 format. Not a cartoon, not a digital illustration: no flat colours, no heavy outlines, no glossy modern look. No text, no letters, no captions.

Setting: a harvest field at dusk, long after most workers have gone home.
Crowd activity: a few solitary gleaners picking over the stubble alone, an old farmer eating in silence beside his cart, empty haystacks casting long shadows, a dog wandering untended.
Overall mood: isolation. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. two worn walking sticks half-hidden among a stack of tools and poles leaning against a fence
2. two wooden bowls nested side by side, half-hidden among sacks and baskets at the foot of a haystack
3. a large two-handled basket made for two carriers, half-hidden among hay bales and tools
4. a short length of braided ribbon tied in a knot around two fence rails among a stack of tools and poles

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other walking sticks, wooden bowls, two-handled baskets, knotted ribbons anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
sticks | two walking sticks | two worn walking sticks half-hidden among a stack of tools and poles leaning against a fence | friendship
bowls | two wooden bowls | two wooden bowls nested side by side, half-hidden among sacks and baskets at the foot of a haystack | sharing
basket2 | two-handled basket | a large two-handled basket made for two carriers, half-hidden among hay bales and tools | togetherness
ribbon | knotted ribbon | a short length of braided ribbon tied in a knot around two fence rails among a stack of tools and poles | friendship

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given.
- Return all 4 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"level-3","intendedFeeling":"friendship","intendedObjectId":"sticks","objects":[{"id":"sticks","label":"two walking sticks","feeling":"friendship","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```

## Level 4: intended feeling Hope (scene tone: despair) (`level-4`)

### A. Generate the image

```text
IMAGE QUALITY (these rules take priority over any size or visibility wording below): Render the image in the highest resolution available, with razor-sharp focus across the entire canvas, crisp edges, fine clean detail and no blur, no soft focus, no depth-of-field effect, no smudging, no motion blur and no melted or distorted shapes. Each listed hidden object must be a complete, recognisable item with a clear, distinct silhouette: fully visible, side-on or three-quarter view, never cut off, never overlapped or covered by anything, never merged into its surroundings. Make each one about 1 to 2% of the image area (small, but clearly readable when zoomed in), painted with sharp edges and a slightly lighter or darker tone than its immediate neighbours so the shape stands out on close inspection. It must still look like part of the painting (same palette and brushwork, no glow, no outline, no bright colours). Draw the hidden objects and the faces of nearby figures with the same fine detail as the rest of the scene.

A crowded 16th-century Netherlandish oil painting on oak panel in the manner of Pieter Bruegel the Elder and his followers: a wide panoramic medieval European village view from a raised vantage point with a high horizon, framed by timber-framed and thatched buildings on both sides where the setting allows, with a winding path or waterway leading back to distant rooftops and a church tower. Dozens of small, finely painted figures in period peasant dress (white linen headscarves, russet, blue and teal clothing) doing everyday activities, each with a clear face, posture and gesture, spread across the whole scene with no focal point. Thin glazed layers of oil paint, visible fine brushwork, warm ochre, umber and olive palette with small touches of muted red and blue, soft natural light, an aged varnished surface with fine craquelure, sharp detail across the whole image, wide 16:9 format. Not a cartoon, not a digital illustration: no flat colours, no heavy outlines, no glossy modern look. No text, no letters, no captions.

Setting: a farmyard the morning after a failed harvest, mud and wreckage everywhere.
Crowd activity: weary farmhands repairing a collapsed barn, a widow salvaging grain from spoiled sacks, hungry dogs scavenging scraps, villagers queueing at a meagre soup pot.
Overall mood: despair. Faces, postures, weather and light should all carry this mood clearly across the whole scene. The listed objects below are quiet exceptions and must not change the overall mood.

Include each of these objects exactly once:
1. a single pale blossom barely visible among a dense stack of firewood and bare branches
2. a small songbird perched on a broken fence rail among stacked firewood and bare branches
3. a cracked clay pot with a tiny green sprout, half-hidden among broken pots and tools stacked by a wall
4. a newborn lamb curled in a heap of straw behind a stack of crates and hurdles

Every listed object must be tiny, under about 1% of the total image area, and embedded inside existing clutter — a pile of tools, a stack of crates, a cluster of pots, a heap of straw or firewood — never standing alone in open space. Paint each one in the exact same aged earthy palette, brushwork and shading as whatever surrounds it, sitting in soft shadow, with no glow, no bright or saturated color, no outline, and no empty space setting it apart from its neighbours. Each one should still be sharp enough to make out on close inspection, but invisible at a glance. No two listed objects share the same patch of clutter, and no figure stands in front of one. Spread them across different parts of the image, away from the centre and the foreground.

Do not draw any other blossoms, songbirds, sprouting pots, lambs anywhere in the image. Do not highlight, circle or label the listed objects. No frames or modern objects.
```

### B. Get the JSON

```text
You are annotating the attached image for a hidden-object game. Find each object listed below.

id | label | description | feeling
blossom | single blossom | a single pale blossom barely visible among a dense stack of firewood and bare branches | hope
songbird | small songbird | a small songbird perched on a broken fence rail among stacked firewood and bare branches | hope
sproutpot | sprouting pot | a cracked clay pot with a tiny green sprout, half-hidden among broken pots and tools stacked by a wall | renewal
lamb | newborn lamb | a newborn lamb curled in a heap of straw behind a stack of crates and hurdles | renewal

Rules:
- Look very closely. Each object occupies under 1% of the image, is embedded in surrounding clutter, and is painted in the same muted colors and shading as whatever surrounds it, so it will not stand out at a glance.
- Base every answer only on what is visible in this image. Do not guess where an object should be.
- Set "found" to true only if the object is clearly visible and matches the description. Otherwise set "found" to false and "box_2d" to null.
- "box_2d" is a tight box in the order [ymin, xmin, ymax, xmax], with integers from 0 to 1000 relative to the image size.
- "matches" is the number of places in the image that fit the description.
- "location" is a short phrase saying where the object is.
- Copy "sceneId", "intendedFeeling", "intendedObjectId", "id", "label" and "feeling" exactly as given.
- Return all 4 objects, as valid JSON only, with no markdown or commentary.

Use exactly this structure, with one entry in "objects" for each listed object. The entry below shows the first one. Replace the text in angle brackets with what you see in the image.
{"sceneId":"level-4","intendedFeeling":"hope","intendedObjectId":"blossom","objects":[{"id":"blossom","label":"single blossom","feeling":"hope","found":<true or false>,"matches":<count>,"location":"<short phrase>","box_2d":[<ymin>,<xmin>,<ymax>,<xmax>]}]}
```
