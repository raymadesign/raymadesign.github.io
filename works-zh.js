// The Chinese words of the site (/zh/). Pictures, order and years come from works.js.
// A project without an entry here is shown in English. Project names stay as they are.
const projects = {
  'linea': { typology: '台灯', text: '一体打印的台灯。', made: 'PLA，157 × 157 × 247 mm' },
  'blue-blood-luster': { typology: '手镯', text: '一只咬住手腕的手镯。\n\n参考：Blood Luster，出自 Hedi Slimane 时期的 Saint Laurent 男装。', made: 'PLA，3D 打印' },
  'phase': { typology: '音乐播放器', text: '桌面上的 Spotify 播放器，做得像一整架模拟音频设备。面板的颜色来自正在播放的封面。', made: 'Windows 应用\nC#、JavaScript、WebGL' },
  'knot': { typology: '动态工具', text: '我想要一个 TouchDesigner 的动态工具，用来做 instancing 和复杂的视觉，方便用，也足够美。它是数学、几何和美学的结合。', made: '自制 TouchDesigner 插件\n用 SARV 的 Soleil 渲染' },
  'dust': { typology: '粒子工具', text: '把任何点云 / POP 变成尘埃，也能和其他 POP 一起用。\n\n这四段的动态来自 Knot。', made: '自制 TouchDesigner 插件\n用 SARV 的 Soleil 渲染' },
  'chime': { typology: '乐器', text: '一件模块化的风铃。路人更换零件，做出不同的声音，再把自己的声音留给下一个陌生人。', made: '激光切割亚克力、现成物\n纽约联合广场' },
  'shadow': { typology: '投影游戏', text: '用自己的影子玩的投影游戏。\n\nNYU 毕业作品，七人团队。', made: 'Unity、TouchDesigner、摄像头、投影仪\n我的角色：游戏设计 / 技术美术' },
  'moon': { typology: '音频互动', text: '光从一颗由颗粒组成的月亮背后升起。', made: 'TouchDesigner\nGod Rays 来自 SARV' },
  'key': { typology: 'VJ 视觉', text: '为电子俱乐部 Key 做的音频互动视觉。', made: 'Resolume Arena' },
  'paint': { typology: '绘画工具', text: '直接在三维形体上画。画到哪里，石头就在哪里碎成灰。\n\n灵感来自 Soft Sculpture，并在它的基础上扩展。', made: '自制 TouchDesigner 插件\n用 SARV 的 Soleil 渲染' },
  'optical-illusion': { typology: '互动小品', text: '一个像是放在屏幕后面的方块。摄像头跟着你的头，你一动，视角就跟着变。', made: 'p5.js、ml5.js、摄像头' },
  'fireworkish': { typology: '生成艺术' },
  'soft-sculpture': { typology: '数字雕塑', text: '一件可以画的雕塑：白色颗粒变成粉色，像布一样动。', made: 'TouchDesigner、POPX' },
  '1004-audio': { typology: '乐器', text: '每个 MIDI 音符都会播放一段采样，同时改变画面。\n\n选自我每天做的 TouchDesigner 练习。', made: 'TouchDesigner、MIDI\nGod Rays 来自 SARV' },
  'datamosh': { typology: '视频工具', text: '在 TouchDesigner 里给任何视频做 datamosh。', made: '自制 TouchDesigner 插件' },
  'leopard': { typology: '生成影像' },
  'vulnerable-armor': { typology: '装置', text: '一副玻璃盔甲，你一用力举，它就开裂。', made: 'TouchDesigner、MediaPipe' },
};

// names under pictures, small headings, buttons, page names
export const words = {
  'Work': '作品', 'About Me': '关于我', 'Play sound': '播放声音', 'Mute': '静音', 'Open with camera': '打开摄像头体验',
  'Other effects': '其他效果', 'Planet': '星球', 'Fur': '毛发', 'Relief': '浮雕', 'As cut': '原版', 'Mirrored': '镜像',
  'Modules': '模块', 'Disc': '唱盘', 'Transport': '播放控制', 'Level': '电平', 'Master': '主控', 'Volume': '音量', 'Output': '输出',
  'Mod matrix': '调制矩阵', 'EQ': '均衡器', 'Picture': '画面', 'Switch': '开关', 'Sound': '声音',
};

// The same facts as the English resume in works.js: change both together.
const resume = {
  name: '简历',
  text: 'Ray (Hongyi) Ma\n纽约',
  links: [['hello@raymadesign.com', 'mailto:hello@raymadesign.com'], ['下载 PDF（英文）', 'Ray-Ma-Resume.pdf']],
  sections: [
    ['教育', [
      { title: '帕森斯设计学院，The New School', when: '2026 – 2028（预计）', lines: ['设计与科技，MFA'] },
      { title: '纽约大学 Tisch 艺术学院', when: '2023 – 2026', lines: ['游戏设计，BFA。辅修互动媒体艺术'] },
    ]],
    ['经历', [
      { title: 'TouchDesigner 与展览实习生', rest: '博悟空间，北京', when: '2026 年夏', lines: ['用 TouchDesigner 为“玉米·黄金·美洲豹——玛雅与安第斯古代文明大展”制作互动内容，与首都博物馆合作。'] },
      { title: '自由 VJ', id: 'key', rest: 'Key（电子俱乐部）', when: '2026', lines: ['用 Resolume Arena 制作音频互动视觉。'] },
      { title: '游戏设计实习生', rest: '完美世界，北京', when: '2025 年夏', lines: ['重构和维护一款 MMORPG 的现有设计。'] },
      { title: '游戏发行实习生', rest: '腾讯游戏，上海', when: '2024 年夏', lines: ['为一款足球手游做活动设计和调研。'] },
    ]],
    ['TouchDesigner 插件', [
      { title: 'Knot', id: 'knot', rest: '动态工具', when: '2026', lines: ['设计并制作了一个用于 instancing 和复杂动态视觉的工具。'] },
      { title: 'Dust', id: 'dust', rest: '粒子工具', when: '2026', lines: ['制作了一个把任何点云或 POP 变成尘埃的工具，可以和其他 POP 一起用。'] },
      { title: 'Paint', id: 'paint', rest: '绘画工具', when: '2026', lines: ['制作了一个直接在三维形体上绘画的工具。在 Ash 效果里，画到哪里，石头就碎到哪里。'] },
      { title: 'Datamosh', id: 'datamosh', rest: '视频工具', when: '2026', lines: ['制作了一个在 TouchDesigner 里给任何视频做 datamosh 的工具。'] },
    ]],
    ['技能', [
      { lines: ['互动：TouchDesigner、Resolume Arena、Isadora、Unity、C#、p5.js、MediaPipe', '制作：3D 打印、激光切割', '设计：Illustrator、Photoshop、InDesign', '语言：英语、普通话'] },
    ]],
  ],
};
const manifesto = { name: '宣言', text: '激光切割的木刻版。我手工印过一份。', made: '激光切割木板、油墨' };

const say = t => words[t] ?? t;
const rows = media => media.map(row => typeof row === 'string' ? say(row) : row.map(i => Array.isArray(i) ? [i[0], say(i[1]), ...i.slice(2)] : i));
// puts the Chinese words into what works.js exports
export function translate(site) {
  for (const w of site.works) {
    Object.assign(w, projects[w.id]);
    if (w.media) w.media = rows(w.media);
    if (w.live) w.live = { ...w.live, label: say(w.live.label) };
  }
  Object.assign(site.resume, resume);
  Object.assign(site.manifesto, manifesto, { media: rows(site.manifesto.media) });
}
