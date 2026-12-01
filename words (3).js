/* words.js - dữ liệu game "Tìm đồ vật và đọc to" (Pp /p/ · Kk /k/ · Ss /s/ · Rr /r/)
   Mỗi đồ vật: w = từ tiếng Anh, e/icon = hình emoji, x,y,s = vị trí và cỡ trên tranh (khung 960x540),
   alt = các cách máy có thể "nghe nhầm" nhưng vẫn tính đúng, area = vùng bấm cho đồ vật lớn
   (r:[x,y,rộng,cao] hoặc arc:[tâmX,tâmY,bánKínhTrong,bánKínhNgoài,yMax]), ring = [x,y,rx,ry] vòng khoanh. */
const GAME_DATA = {
  sounds: [
    { k: 'p', label: 'Pp /p/' }, { k: 'k', label: 'Kk /k/' },
    { k: 's', label: 'Ss /s/' }, { k: 'r', label: 'Rr /r/' }
  ],
  scenes: [
    { id: 'p', name: 'Bữa tiệc', icon: '🍕', snd: 'Pp /p/', bg: 'party', items: [
      { w: 'pizza', e: '🍕', x: 250, y: 348, s: 58, alt: ['pitza', 'pizzas', 'peetza'] },
      { w: 'popcorn', e: '🍿', x: 480, y: 346, s: 56, alt: ['pop corn', 'popcorns'] },
      { w: 'pie', e: '🥧', x: 165, y: 206, s: 50, alt: ['pi', 'pies'] },
      { w: 'pasta', e: '🍝', x: 650, y: 224, s: 54, alt: ['pastas'] },
      { w: 'pear', e: '🍐', x: 850, y: 224, s: 46, alt: ['pair', 'pare', 'pears', 'pairs'] } ] },
    { id: 'k', name: 'Công viên', icon: '🪁', snd: 'Kk /k/', bg: 'park', items: [
      { w: 'kite', e: '🪁', x: 760, y: 130, s: 64, alt: ['kyte', 'kites', 'kait'] },
      { w: 'bike', e: '🚲', x: 430, y: 458, s: 72, alt: ['bikes', 'byke'], ph: 'có âm /k/ ở cuối từ', endSound: true },
      { w: 'kitten', e: '🐱', x: 480, y: 395, s: 48, alt: ['kittens', 'kitty', 'kiten'] },
      { w: 'key', e: '🔑', x: 130, y: 488, s: 36, alt: ['keys', 'kee', 'ki'] },
      { w: 'king', e: '🤴', x: 860, y: 405, s: 66, alt: ['kings'] } ] },
    { id: 's', name: 'Bãi biển', icon: '🏖️', snd: 'Ss /s/', bg: 'beach', items: [
      { w: 'sail', e: '⛵', x: 620, y: 258, s: 66, alt: ['sale', 'sails'] },
      { w: 'seal', e: '🦭', x: 800, y: 425, s: 72, alt: ['seals'] },
      { w: 'socks', e: '🧦', x: 300, y: 475, s: 40, alt: ['sox', 'sock'] },
      { w: 'sea', icon: '🌊', alt: ['see', 'c'], big: 1, area: { r: [0, 195, 960, 143] }, ring: [480, 265, 470, 72] },
      { w: 'sand', icon: '🏖️', alt: ['sands'], big: 1, area: { r: [0, 346, 960, 146] }, ring: [480, 425, 468, 78] } ] },
    { id: 'r', name: 'Miền quê', icon: '🌈', snd: 'Rr /r/', bg: 'country', items: [
      { w: 'rabbit', e: '🐰', x: 160, y: 292, s: 56, alt: ['rabbits', 'rabit'] },
      { w: 'rose', e: '🌹', x: 610, y: 418, s: 44, alt: ['rows', 'roses'] },
      { w: 'robot', e: '🤖', x: 830, y: 412, s: 66, alt: ['robots', 'row bot', 'ro bot'] },
      { w: 'rainbow', icon: '🌈', alt: ['rainbows', 'rain bow'], big: 1, area: { arc: [480, 310, 150, 258, 312] }, ring: [480, 185, 272, 150] },
      { w: 'river', icon: '🏞️', alt: ['rivers'], big: 1, area: { r: [0, 322, 960, 56] }, ring: [480, 350, 470, 44] },
      { w: 'road', icon: '🛣️', alt: ['rode', 'roads'], big: 1, area: { r: [0, 448, 960, 68] }, ring: [480, 482, 470, 46] } ] }
  ]
};
