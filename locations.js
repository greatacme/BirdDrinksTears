// 눈물을 마시는 새 (The Bird That Drinks Tears) 전자지도 지명 데이터
// 기준 이미지 해상도: 1024 x 742 px

window.MAP_CONFIG = {
  width: 1024,
  height: 742,
  nativeWidth: 4096,
  nativeHeight: 2968,
  imageSrc: 'map_4k_v2.webp',
  title: '눈물을 마시는 새 전자지도',
  subtitle: 'The Bird That Drinks Tears — 4K Interactive Atlas'
};

window.MAP_CATEGORIES = {
  all:      { label: '전체',        color: '#8c6239' },
  landmark: { label: '주요 명소',    color: '#a8201a' },
  city:     { label: '북부 도시',    color: '#2b5876' },
  graju:    { label: '남부 그라쥬',  color: '#3a7d44' },
  mountain: { label: '산맥',        color: '#6b4c35' },
  region:   { label: '지역',        color: '#8e5a2b' },
  sea:      { label: '바다',        color: '#1f6f8b' },
  island:   { label: '섬',          color: '#2a7b6f' }
};

window.MAP_LOCATIONS = [
  // ========================
  // 1. 주요 명소 / 랜드마크
  // ========================
  {
    id: 'last-forge',
    name: '최후의 대장간',
    aliases: ['레콘', '별철', '대장간', 'The Last Forge', 'The Final Forge'],
    category: 'landmark',
    region: '극북',
    x: 488, y: 67,
    featured: true,
    desc: '라호친 너머 극북 얼음 섬에 자리한 레콘의 성지. 최후의 대장장이가 별빛로에서 별철 무기를 벼려내는 곳입니다.'
  },
  {
    id: 'hainsha',
    name: '하인샤',
    aliases: ['하인샤 대사원', '대사원', '어디에도 없는 신', '구출대'],
    category: 'landmark',
    region: '북부 중앙',
    x: 407, y: 313,
    featured: true,
    desc: '어디에도 없는 신을 모시는 하인샤 대사원이 있는 곳. 나가 구출대가 소집된 이야기의 출발점입니다.'
  },
  {
    id: 'karabora',
    name: '카라보라',
    aliases: ['한계선', '케이건 드라카', '최남단'],
    category: 'landmark',
    region: '중남부',
    x: 671, y: 447,
    featured: true,
    desc: '남부 키보렌과의 경계인 한계선에 인접한 최남단 인간 도시. 케이건 드라카의 오두막이 있던 곳입니다.'
  },
  {
    id: 'lahochin',
    name: '라호친',
    aliases: ['최북단', '북부'],
    category: 'landmark',
    region: '극북',
    x: 483, y: 81,
    featured: true,
    desc: '인간이 거주하는 가장 북쪽의 도시. 최후의 대장간으로 향하는 관문 역할을 합니다.'
  },

  // ========================
  // 2. 바다 (Sea)
  // ========================
  {
    id: 'sea-seonjo',
    name: '선조해',
    aliases: ['바다', '북동해'],
    category: 'sea',
    region: '해역',
    x: 562, y: 227,
    featured: true,
    desc: '대륙 북부 깊숙이 들어온 내해. 남쪽 해상에 센시엣 섬이 위치해 있습니다.'
  },
  {
    id: 'sea-golden',
    name: '황금해',
    aliases: ['바다', '동해', 'Golden Sea'],
    category: 'sea',
    region: '해역',
    x: 707, y: 374,
    featured: true,
    desc: '대륙 동쪽에 넓게 펼쳐진 바다. 에시올과 푼텐 동쪽 해안과 맞닿아 있습니다.'
  },
  {
    id: 'sea-jaengryong',
    name: '쟁룡해',
    aliases: ['바다', '서남해'],
    category: 'sea',
    region: '해역',
    x: 335, y: 500,
    featured: true,
    desc: '대륙 서남쪽에 펼쳐진 거대한 바다. 수많은 섬들이 점재해 있습니다.'
  },

  // ========================
  // 3. 산맥 (Mountain)
  // ========================
  {
    id: 'mt-siguriat',
    name: '시구리아트 산맥',
    aliases: ['시구리아트', '유료도로', '시구리아트 유료도로', '유료도로당'],
    category: 'mountain',
    region: '북부 중앙',
    x: 472, y: 346,
    featured: true,
    desc: '대륙의 등뼈에 해당하는 거대한 산맥으로, 유료도로당이 관리하는 시구리아트 유료도로가 관통합니다.'
  },
  {
    id: 'mt-kijun',
    name: '키준 산맥',
    aliases: ['키준'],
    category: 'mountain',
    region: '북부 중앙',
    x: 493, y: 244,
    featured: true,
    desc: '선조해 서쪽, 북부 중앙을 가로지르는 산맥 지대입니다.'
  },
  {
    id: 'mt-jireoquarter',
    name: '지러쿼터 산맥',
    aliases: ['지러쿼터'],
    category: 'mountain',
    region: '북서부',
    x: 250, y: 270,
    featured: true,
    desc: '대륙 북서부에 길게 뻗어 있는 험준한 산맥입니다.'
  },

  // ========================
  // 4. 지역 (Region)
  // ========================
  {
    id: 'reg-esiol',
    name: '에시올',
    aliases: ['에시올 산맥', '에시올 고원'],
    category: 'mountain',
    region: '북동부',
    x: 594, y: 345,
    featured: true,
    desc: '황금해 서쪽에 위치한 고원 및 산악 지대. 여러 인간 부족들이 살아가는 지역입니다.'
  },
  {
    id: 'reg-punten',
    name: '푼텐',
    aliases: ['푼텐 사막'],
    category: 'region',
    region: '중남부',
    x: 610, y: 452,
    featured: true,
    desc: '에시올 남쪽, 한계선 북쪽에 위치한 사막 지역입니다.'
  },
  {
    id: 'reg-engeo',
    name: '엔거 (지역)',
    aliases: ['엔거', '엔거 평원'],
    category: 'region',
    region: '중남부',
    x: 528, y: 470,
    featured: true,
    desc: '시구리아트 산맥 남쪽, 한계선 북서쪽에 자리한 엔거 지역입니다.'
  },

  // ========================
  // 5. 북서부 도시·마을
  // ========================
  { id: 'seujinsu',   name: '스지우',   aliases: [], category: 'city', region: '북서부', x: 308, y: 128 },
  { id: 'derinbore',  name: '데린보트', aliases: [], category: 'city', region: '북서부', x: 305, y: 160 },
  { id: 'jaro',       name: '자로',     aliases: [], category: 'city', region: '북서부', x: 308, y: 170 },
  { id: 'askang',     name: '아스캄',   aliases: [], category: 'city', region: '북서부', x: 270, y: 170 },
  { id: 'kenarin',    name: '케나린',   aliases: [], category: 'city', region: '북서부', x: 309, y: 179 },
  { id: 'gyunriha',   name: '규리하',   aliases: [], category: 'city', region: '북서부', x: 282, y: 204 },
  { id: 'gwatel',     name: '과텔',     aliases: [], category: 'city', region: '북서부', x: 264, y: 225 },
  { id: 'ugicheu',    name: '우기츠',   aliases: [], category: 'city', region: '북서부', x: 353, y: 221 },
  { id: 'nanabeun',   name: '나나본',   aliases: [], category: 'city', region: '북서부', x: 398, y: 220 },
  { id: 'janhail',    name: '잔하일',   aliases: [], category: 'city', region: '북서부', x: 327, y: 236 },
  { id: 'sibin',      name: '시빈',     aliases: [], category: 'city', region: '북서부', x: 314, y: 252 },
  { id: 'sequerado',  name: '세퀴라도', aliases: [], category: 'city', region: '북서부', x: 327, y: 251 },
  { id: 'norejo',     name: '노레조',   aliases: [], category: 'city', region: '북서부', x: 270, y: 267 },
  { id: 'hageulsen',  name: '하글센',   aliases: [], category: 'city', region: '북서부', x: 300, y: 277 },
  { id: 'pansai',     name: '판사이',   aliases: [], category: 'city', region: '북서부', x: 360, y: 286 },
  { id: 'mil',        name: '밀',       aliases: [], category: 'city', region: '북서부', x: 264, y: 289 },
  { id: 'jin',        name: '진',       aliases: [], category: 'city', region: '북서부', x: 366, y: 297 },
  { id: 'tuma',       name: '투마',     aliases: [], category: 'city', region: '북서부', x: 294, y: 297 },
  { id: 'napocheu',   name: '나포츠',   aliases: [], category: 'city', region: '북서부', x: 258, y: 326 },
  { id: 'bunu',       name: '부누',     aliases: [], category: 'city', region: '북서부', x: 239, y: 336 },
  { id: 'pinok',      name: '피녹',     aliases: [], category: 'city', region: '북서부', x: 279, y: 331 },
  { id: 'chullan',    name: '츨란',     aliases: [], category: 'city', region: '북서부', x: 325, y: 329 },
  { id: 'kasida',    name: '카시다',   aliases: [], category: 'city', region: '북서부', x: 356, y: 339 },
  { id: 'kanrak',     name: '칸라크',   aliases: [], category: 'city', region: '북서부', x: 234, y: 349 },
  { id: 'balrankka',  name: '발란카',   aliases: [], category: 'city', region: '북서부', x: 306, y: 353 },
  { id: 'sapen',      name: '사펜',     aliases: [], category: 'city', region: '북서부', x: 313, y: 353 },
  { id: 'magiche',    name: '마기체',   aliases: [], category: 'city', region: '서부',   x: 152, y: 360 },
  { id: 'olen',     name: '올렌',     aliases: [], category: 'city', region: '서부',   x: 231, y: 367 },

  // ========================
  // 6. 북부 중앙 & 북동부 도시·마을
  // ========================
  { id: 'rawa',       name: '라와',     aliases: [], category: 'city', region: '극북',     x: 489, y: 117 },
  { id: 'am',         name: '암',       aliases: [], category: 'city', region: '북부 중앙', x: 417, y: 132 },
  { id: 'kanalti',     name: '카날티',   aliases: [], category: 'city', region: '북부 중앙', x: 459, y: 132 },
  { id: 'aiton',      name: '아이톤',   aliases: [], category: 'city', region: '북부 중앙', x: 414, y: 150 },
  { id: 'dipap',      name: '디팝',     aliases: [], category: 'city', region: '북부 중앙', x: 480, y: 176 },
  { id: 'balkene',    name: '발케네',   aliases: [], category: 'city', region: '북부 중앙', x: 448, y: 179 },
  { id: 'atjen',      name: '앗젠',     aliases: [], category: 'city', region: '북부 중앙', x: 480, y: 190 },
  { id: 'jaiachi',   name: '자이아치', aliases: [], category: 'city', region: '북동부',   x: 682, y: 209 },
  { id: 'reokeu',       name: '러크',     aliases: [], category: 'city', region: '북부 중앙', x: 436, y: 237 },
  { id: 'kajira',     name: '카지라',   aliases: [], category: 'city', region: '북부 중앙', x: 517, y: 240 },
  { id: 'sensiet',    name: '센시엣',   aliases: [], category: 'island', region: '북부 중앙', x: 565, y: 253 },
  { id: 'belben',     name: '벨벤',     aliases: [], category: 'city', region: '북부 중앙', x: 462, y: 256 },
  { id: 'dahodni',    name: '다호드니', aliases: [], category: 'city', region: '북부 중앙', x: 528, y: 252 },
  { id: 'haga',       name: '하가',     aliases: [], category: 'city', region: '북부 중앙', x: 433, y: 259 },
  { id: 'horaiche',   name: '호라이체', aliases: [], category: 'city', region: '북부 중앙', x: 460, y: 265 },
  { id: 'dantam',    name: '단탐',     aliases: [], category: 'city', region: '북부 중앙', x: 494, y: 270 },
  { id: 'ramul',      name: '라물',     aliases: [], category: 'city', region: '북부 중앙', x: 461, y: 278 },
  { id: 'relsri',     name: '렐스리',   aliases: [], category: 'city', region: '북부 중앙', x: 524, y: 285 },
  { id: 'narod',      name: '나로드',   aliases: [], category: 'city', region: '북부 중앙', x: 537, y: 285 },
  { id: 'baralnuri',  name: '바랄누리', aliases: [], category: 'city', region: '북동부',   x: 601, y: 281 },
  { id: 'julnuri',    name: '줄누리',   aliases: [], category: 'city', region: '북동부',   x: 608, y: 276 },
  { id: 'myujeum',    name: '뮤즘',     aliases: [], category: 'city', region: '북동부',   x: 691, y: 252 },
  { id: 'munira',     name: '무니라',   aliases: [], category: 'city', region: '북동부',   x: 695, y: 276 },
  { id: 'pramoe',      name: '프라뫼',   aliases: [], category: 'city', region: '북동부',   x: 690, y: 292 },
  { id: 'jambai',    name: '잠바이',   aliases: [], category: 'city', region: '북부 중앙', x: 499, y: 311 },
  { id: 'mamona',     name: '마모나',   aliases: [], category: 'city', region: '북부 중앙', x: 553, y: 309 },
  { id: 'jeueunnuri', name: '즈믄누리', aliases: [], category: 'city', region: '북동부',   x: 616, y: 297 },
  { id: 'rajip',      name: '라지프',   aliases: [], category: 'city', region: '북동부',   x: 671, y: 311 },
  { id: 'binagan',    name: '비나간',   aliases: [], category: 'city', region: '북부 중앙', x: 432, y: 333 },
  { id: 'jugal',      name: '주갈',     aliases: [], category: 'city', region: '북부 중앙', x: 454, y: 331 },
  { id: 'dine',       name: '디네',     aliases: [], category: 'city', region: '북동부',   x: 558, y: 329 },
  { id: 'eunnuri',    name: '은누리',   aliases: [], category: 'city', region: '북동부',   x: 639, y: 336 },
  { id: 'gurun',     name: '구룬',     aliases: [], category: 'city', region: '북동부',   x: 671, y: 331 },
  { id: 'aje',        name: '아제',     aliases: [], category: 'city', region: '북동부',   x: 640, y: 347 },
  { id: 'num',        name: '눔',       aliases: [], category: 'city', region: '북동부',   x: 651, y: 363 },

  // ========================
  // 7. 서남부 & 중남부 도시·마을
  // ========================
  { id: 'salbeun',    name: '살본',     aliases: [], category: 'city', region: '서남부', x: 425, y: 367 },
  { id: 'hais',       name: '하이스',   aliases: [], category: 'city', region: '서남부', x: 451, y: 374 },
  { id: 'jinjil',     name: '진젤',     aliases: [], category: 'city', region: '서남부', x: 152, y: 394 },
  { id: 'hoekban',    name: '획반',     aliases: [], category: 'city', region: '서남부', x: 179, y: 394 },
  { id: 'dioa',       name: '디오아',   aliases: [], category: 'city', region: '서남부', x: 201, y: 405 },
  { id: 'rwidopa',    name: '뤼도파',   aliases: [], category: 'city', region: '서남부', x: 282, y: 391 },
  { id: 'matora',      name: '마토라',   aliases: [], category: 'city', region: '서남부', x: 314, y: 415 },
  { id: 'dyuang',     name: '듀앙',     aliases: [], category: 'city', region: '서남부', x: 353, y: 412 },
  { id: 'rimcheu',    name: '림츠',     aliases: [], category: 'city', region: '서남부', x: 389, y: 415 },
  { id: 'bosna',      name: '보스나',   aliases: [], category: 'city', region: '서남부', x: 145, y: 422 },
  { id: 'honumi',     name: '호누미',   aliases: [], category: 'city', region: '서남부', x: 277, y: 424 },
  { id: 'jwidim',    name: '쥐딤',     aliases: [], category: 'city', region: '서남부', x: 309, y: 431 },
  { id: 'kalido',    name: '칼리도',   aliases: ['칼리도'], category: 'city', region: '서남부', x: 360, y: 442 },
  { id: 'silrar',     name: '실라르',   aliases: [], category: 'city', region: '서남부', x: 143, y: 442 },
  { id: 'monechi',    name: '모네치',   aliases: [], category: 'city', region: '서남부', x: 219, y: 441 },
  { id: 'piwide',     name: '피위데',   aliases: [], category: 'city', region: '서남부', x: 272, y: 440 },
  { id: 'siajil',     name: '시아질',   aliases: [], category: 'city', region: '서남부', x: 214, y: 465 },
  { id: 'naroi',       name: '나로이',   aliases: [], category: 'city', region: '서남부', x: 221, y: 474 },

  { id: 'shurados',   name: '슈라도스', aliases: [], category: 'city', region: '중남부', x: 512, y: 386 },
  { id: 'roseiz',     name: '로세이즈', aliases: [], category: 'city', region: '중남부', x: 582, y: 384 },
  { id: 'jaho',       name: '자흐',     aliases: [], category: 'city', region: '중남부', x: 620, y: 382 },
  { id: 'mehem',      name: '메헴',     aliases: [], category: 'city', region: '중남부', x: 530, y: 399 },
  { id: 'jaboro',     name: '자보로',   aliases: [], category: 'city', region: '중남부', x: 518, y: 404 },
  { id: 'chwipori',   name: '휘포리',   aliases: [], category: 'city', region: '중남부', x: 643, y: 398 },
  { id: 'pechiren',     name: '페치렌',   aliases: [], category: 'city', region: '중남부', x: 504, y: 410 },
  { id: 'seombeo',    name: '섬버',     aliases: [], category: 'city', region: '중남부', x: 642, y: 412 },
  { id: 'kitaljeo',   name: '키탈저',   aliases: [], category: 'city', region: '중남부', x: 456, y: 430 },
  { id: 'engeo-city', name: '엔거',     aliases: [], category: 'city', region: '중남부', x: 492, y: 439 },

  // ========================
  // 8. 남부 키보렌 (그라쥬 / 나가 도시)
  // ========================
  { id: 'biz-graju',   name: '비스그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 669, y: 466 },
  { id: 'jika-graju',  name: '지카그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 768, y: 488 },
  { id: 'tani-graju',  name: '타니그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 860, y: 493 },
  { id: 'wiju-graju',  name: '위주그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 414, y: 519 },
  { id: 'mui-graju',    name: '무이그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 496, y: 511 },
  { id: 'pero-graju',  name: '페로그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 598, y: 512 },
  { id: 'gering-graju',name: '게링그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 686, y: 515 },
  { id: 'sori-graju',  name: '소리그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 739, y: 535 },
  { id: 'mira-graju',  name: '미라그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 817, y: 527 },
  { id: 'jupi-graju',name: '주피그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 910, y: 528 },
  { id: 'akta-graju',  name: '악타그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 623, y: 540 },
  { id: 'simo-graju',  name: '시모그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 651, y: 546 },
  { id: 'dabi-graju',  name: '다비그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 868, y: 545 },
  { id: 'kyuno-graju', name: '큐노그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 479, y: 553 },
  { id: 'naks-graju',  name: '낙스그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 538, y: 553 },
  { id: 'haten-graju', name: '하텐그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 722, y: 563 },
  { id: 'jido-graju',  name: '지도그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 820, y: 562 },
  { id: 'balta-graju', name: '발타그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 449, y: 613 },
  { id: 'kachu-graju', name: '카추그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 517, y: 595 },
  { id: 'ope-graju',   name: '오페그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 575, y: 590 },
  { id: 'beojen-graju',name: '버젠그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 674, y: 590 },
  { id: 'chie-graju',  name: '치에그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 765, y: 595 },
  { id: 'bai-graju',   name: '바이그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 608, y: 606 },
  { id: 'rida-graju',  name: '리다그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 569, y: 623 },
  { id: 'seju-graju',  name: '세주그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 487, y: 636 },
  { id: 'heto-graju',  name: '헤토그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 711, y: 630 }
];
