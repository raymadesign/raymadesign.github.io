export const works = [
  {
    id: 'linea', name: 'Linea', typology: 'Lamp', year: 2026,
    text: 'Table lamp, 3D-printed in one piece.', made: 'PLA, 157 × 157 × 247 mm',
    cover: 'linea-hand', place: 'side', keep: [0, .8],
    media: [['linea-hand.jpg', 'linea-desk.jpg'], ['linea.mp4', 'linea-close.mp4', 'linea-print.mp4']],
  },
  {
    id: 'knot', name: 'Knot', typology: 'Motion tool', year: 2026,
    text: 'I wanted a TouchDesigner motion tool for instancing and complex visuals that is easy to use and beautiful to look at. It is where math and geometry meet aesthetics.', made: 'Custom TouchDesigner plugin\nRendered with Soleil by SARV',
    cover: 'knot', video: true, place: 'side', keep: [.5, 0],
    media: [['knot.mp4'], ['knot-ruby.mp4', 'knot-porcelain.mp4'], ['knot-neon.mp4']],
  },
  {
    id: 'dust', name: 'Dust', typology: 'Particle tool', year: 2026,
    text: 'Turns any point cloud / POP into dust. Compatible with other POPs.\n\nThe motion in these four comes from Knot.', made: 'Custom TouchDesigner plugin\nRendered with Soleil by SARV',
    cover: 'dust', video: true, place: 'side', keep: [.5, 0],
    media: [['dust.mp4'], ['dust-ember.mp4', 'dust-sulfur.mp4'], ['dust-porcelain.mp4']],
  },
  {
    id: 'chime', name: 'Chime', typology: 'Instrument', year: 2026,
    text: 'A modular chime. People swap the parts to make different sounds, and leave their sound for the next stranger.', made: 'Laser-cut acrylic, found objects\nUnion Square, New York',
    cover: 'chime-tree', place: 'side', sound: 'chime-film.mp4',
    media: [['chime-tree.jpg', 'chime-hooks.jpg'], ['chime-film.mp4'], ['chime-park.jpg', 'chime-hand.jpg'], ['chime-knife.jpg', 'chime-rack.jpg', 'chime-amethyst.jpg']],
  },
  {
    id: 'moon', name: 'Moon', typology: 'Audio-reactive', year: 2026,
    text: 'Light rises from behind a moon made of grain.', made: 'TouchDesigner\nGod Rays by SARV',
    cover: 'moon-cover', video: true, place: 'side',
    media: [['moon.mp4']],
  },
  {
    id: 'paint', name: 'Paint', typology: 'Painting tool', year: 2026,
    text: 'Paint straight onto a 3D form. Here, stone breaks into ash wherever you paint.\n\nInspired by Soft Sculpture, and extended from it.', made: 'Custom TouchDesigner plugin\nRendered with Soleil by SARV',
    cover: 'paint-ash-cover', video: true, place: 'side',
    media: [['paint-ash.mp4'], 'Other effects', [['planet.jpg', 'Planet'], ['planet-fur.jpg', 'Fur'], ['planet-relief.jpg', 'Relief']]],
  },
  {
    id: 'fireworkish', name: 'Fireworkish', typology: 'Generative art', year: 2026,
    text: '', made: 'TouchDesigner',
    cover: 'fireworkish-cover', video: true, place: 'full',
    media: [['fireworkish.mp4']],
  },
  {
    id: 'soft-sculpture', name: 'Soft Sculpture', typology: 'Digital sculpture', year: 2026,
    text: 'A sculpture you paint: white grain turns pink and moves like cloth.', made: 'TouchDesigner, POPX',
    cover: 'pink-block-cover', video: true, place: 'side',
    media: [['pink-block.mp4']],
  },
  {
    id: '1004-audio', name: '1004 Audio', typology: 'Instrument', year: 2026,
    text: 'Each MIDI note plays a sample and changes the picture.\n\nSelected from my daily TouchDesigner sketches.', made: 'TouchDesigner, MIDI\nGod Rays by SARV',
    cover: '1004-audio-cover', video: true, place: 'full', sound: '1004-audio.mp4',
    media: [['1004-audio.mp4']],
  },
  {
    id: 'datamosh', name: 'Datamosh', typology: 'Video tool', year: 2026,
    text: 'Datamosh any video in TouchDesigner.', made: 'Custom TouchDesigner plugin',
    cover: 'datamosh-cover', video: true, place: 'side', sound: 'datamosh.mp4',
    media: [['datamosh.mp4']],
  },
  {
    id: 'leopard', name: 'Leopard', typology: 'Generative video', year: 2026,
    text: '', made: 'TouchDesigner',
    cover: 'leopard', video: true, place: 'full',
    media: [['leopard.mp4', 'leopard-whole.mp4']],
  },
  {
    id: 'vulnerable-armor', name: 'Vulnerable Armor', typology: 'Installation', year: 2026,
    text: 'Glass armor that cracks as you lift.', made: 'TouchDesigner, MediaPipe',
    cover: 'vulnerable-armor', video: true, place: 'full',
    media: [['vulnerable-armor.mp4'], ['armor-intact.jpg', 'armor-cracks.jpg'], ['armor-macro.jpg'], ['armor-set.jpg', 'armor-shatter.jpg'], ['armor-body.jpg', 'armor-scars.jpg']],
  },
];
