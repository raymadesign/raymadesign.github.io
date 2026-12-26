export const works = [
  {
    id: 'linea', name: 'Linea', typology: 'Lamp', year: 2026,
    text: 'Table lamp, 3D-printed in one piece.', made: 'PLA, 157 × 157 × 247 mm',
    cover: 'linea-hand', place: 'side', keep: [0, .8],
    media: [['linea-hand.jpg', 'linea-desk.jpg'], ['linea.mp4', 'linea-close.mp4', 'linea-print.mp4']],
  },
  {
    id: 'blue-blood-luster', name: 'Blue Blood Luster', typology: 'Bracelet', year: 2026,
    text: 'A bracelet that bites the wrist.\n\nReference: Blood Luster, from Hedi Slimane’s menswear for Saint Laurent.', made: 'PLA, 3D-printed',
    cover: 'blood-luster-cover', video: true, place: 'side', keep: [0, .95], tone: [.05, .085, .27],
    media: [['blood-luster.mp4', 'blood-luster-print.jpg'], ['blood-luster-concept.jpg']],
  },
  {
    id: 'phase', name: 'Phase', typology: 'Music player', year: 2026,
    text: 'A Spotify player for the desktop, built like a rack of analog gear. The panel is printed in the colors of the cover that is playing.', made: 'Windows app\nC#, JavaScript, WebGL',
    cover: 'phase-cover', video: true, place: 'side', keep: [.8, 0],
    media: [
      ['phase-studio.mp4'], ['phase-change.mp4'], ['phase-turn.mp4', 'phase-night.mp4'], ['phase-rack.mp4'],
      ['phase-pictures.mp4'], ['phase-words.mp4', 'phase-karaoke.mp4'],
      'Modules',
      [['phase-disc.mp4', 'Disc'], ['phase-keys.mp4', 'Transport'], ['phase-level.mp4', 'Level']],
      [['phase-master.mp4', 'Master'], ['phase-volume.mp4', 'Volume'], ['phase-output.mp4', 'Output']],
      [['phase-matrix.mp4', 'Mod matrix'], ['phase-lfo.mp4', 'LFO'], ['phase-eq.mp4', 'EQ']],
      [['phase-picture.mp4', 'Picture'], ['phase-switch.mp4', 'Switch'], ['phase-sound.mp4', 'Sound']],
    ],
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
    id: 'shadow', name: 'Shadow', typology: 'Projection game', year: '2025–26',
    text: 'A projection game you play with your shadow.\n\nNYU capstone, made by a team of seven.', made: 'Unity, TouchDesigner, camera, projector\nMy role: game designer / tech art',
    cover: 'shadow-cover', video: true, place: 'full',
    media: [['shadow.mp4'], ['shadow-swim.mp4', 'shadow-reach.mp4']],
  },
  {
    id: 'moon', name: 'Moon', typology: 'Audio-reactive', year: 2026,
    text: 'Light rises from behind a moon made of grain.', made: 'TouchDesigner\nGod Rays by SARV',
    cover: 'moon-cover', video: true, place: 'side',
    media: [['moon.mp4']],
  },
  {
    id: 'key', name: 'Key', typology: 'VJ visuals', year: 2026,
    text: 'Audio-reactive visuals for Key, an electronic club.', made: 'Resolume Arena',
    cover: 'key-burst', video: true, place: 'full',
    media: [['key-burst.mp4'], ['key-orbit.mp4', 'key-rain.mp4'], ['key-cubes.mp4'], ['key-tunnel.mp4', 'key-lines.mp4']],
  },
  {
    id: 'paint', name: 'Paint', typology: 'Painting tool', year: 2026,
    text: 'Paint straight onto a 3D form. Here, stone breaks into ash wherever you paint.\n\nInspired by Soft Sculpture, and extended from it.', made: 'Custom TouchDesigner plugin\nRendered with Soleil by SARV',
    cover: 'paint-ash-cover', video: true, place: 'side',
    media: [['paint-ash.mp4'], 'Other effects', [['planet.jpg', 'Planet'], ['planet-fur.jpg', 'Fur'], ['planet-relief.jpg', 'Relief']]],
  },
  {
    id: 'optical-illusion', name: 'Optical Illusion', typology: 'Interactive sketch', year: 2026,
    text: 'A cube that seems to sit behind the screen. The camera follows your head and the view shifts as you move.', made: 'p5.js, ml5.js, webcam',
    cover: 'optical-illusion', video: true, place: 'side',
    media: [['optical-illusion.mp4']],
    live: { file: 'optical-illusion.mp4', page: 'optical-illusion/', label: 'Open with camera' }, // the real sketch, on its own page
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

export const resume = {
  name: 'Resume',
  text: 'Ray (Hongyi) Ma\nNew York, NY',
  links: [['hello@raymadesign.com', 'mailto:hello@raymadesign.com'], ['Download PDF', 'Ray-Ma-Resume.pdf']],
  media: [],
  sections: [
    ['Education', [
      { title: 'Parsons School of Design, The New School', when: '2026 – 2028 (expected)', lines: ['MFA, Design and Technology'] },
      { title: 'New York University, Tisch School of the Arts', when: '2023 – 2026', lines: ['BFA, Game Design. Minor in Interactive Media Arts'] },
    ]],
    ['Experience', [
      { title: 'TouchDesigner and Exhibition Intern', rest: 'Bowu Space, Beijing', when: 'Summer 2026', lines: ['Made interactive work in TouchDesigner for “Maize, Gold, Jaguar: A Grand Exhibition of Ancient Maya and Andean Civilizations”, in collaboration with the Capital Museum, Beijing.'] },
      { title: 'Freelance VJ', id: 'key', rest: 'Key (electronic club)', when: '2026', lines: ['Made audio-reactive visuals in Resolume Arena.'] },
      { title: 'Game Designer Intern', rest: 'Perfect World, Beijing', when: 'Summer 2025', lines: ['Reworked and maintained existing designs for an MMORPG.'] },
      { title: 'Game Publishing Intern', rest: 'Tencent Games, Shanghai', when: 'Summer 2024', lines: ['Designed events and did research for a mobile soccer game.'] },
    ]],
    ['TouchDesigner plugins', [
      { title: 'Knot', id: 'knot', rest: 'motion tool', when: '2026', lines: ['Designed and built a tool for instancing and complex motion visuals.'] },
      { title: 'Dust', id: 'dust', rest: 'particle tool', when: '2026', lines: ['Built a tool that turns any point cloud or POP into dust and works with other POPs.'] },
      { title: 'Paint', id: 'paint', rest: 'painting tool', when: '2026', lines: ['Built a tool for painting directly onto 3D forms. In its Ash effect, stone breaks apart wherever the user paints.'] },
      { title: 'Datamosh', id: 'datamosh', rest: 'video tool', when: '2026', lines: ['Built a tool that datamoshes any video inside TouchDesigner.'] },
    ]],
    ['Skills', [
      { lines: ['Interactive: TouchDesigner, Resolume Arena, Isadora, Unity, C#, p5.js, MediaPipe', 'Fabrication: 3D printing, laser cutting', 'Design: Illustrator, Photoshop, InDesign', 'Languages: English, Mandarin'] },
    ]],
  ],
};

export const manifesto = {
  name: 'Manifesto',
  text: 'Laser-cut woodblocks. I printed one copy by hand.', made: 'Laser-cut wood, ink',
  cover: 'manifesto-read',
  media: [[['manifesto-cut.jpg', 'As cut'], ['manifesto-read.jpg', 'Mirrored', "Design is for everyone. Accessibility is a starting point for creativity, not an afterthought. I design for different bodies, abilities, and backgrounds. Interaction should spark curiosity. A small gesture can lead to a surprise. I want people to explore, experiment, and discover. Feeling matters more than perfection. I want people to feel joy, nostalgia, discomfort, tenderness, or curiosity. Even a small emotional response makes an experience meaningful. My personal stories are part of my practice. Identity, masculinity, East Asian culture, body image, memory, and emotion shape how I see the world. Play is a way of understanding. Through play, people question rules and find perspectives that words can’t carry. The audience is part of the artwork. Their choices, movements, and interpretations complete the work. I leave room for agency and the unexpected. Technology is a material, not the goal. I use technology for what it lets people feel, imagine, and share. The tool shapes the experience, but the feeling is what stays. Use technology poetically. Sensors, code, and screens can be gentle, strange, and expressive, not only efficient. Design with awareness and intention. Every image, symbol, and interaction carries history and cultural meaning. Intention matters, but so does interpretation. Be brave to shape your voice, but be precise when presenting it. Take risks while finding my voice. When I share it, be clear about what I’m saying and why. Beauty is worth pursuing. Beauty brings me joy and keeps me making. I won’t make something ugly just to be provocative."]], ['manifesto-animals.jpg']],
};
