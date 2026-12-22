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
    desc: '인간이 사는 최북단 도시 라호친보다 한참 북쪽에 있는 곳. 레콘은 이곳에서 별철 무기를 받아야 성인으로 인정받습니다. 거대한 얼음 공동 속의 별빛로가 철을 별철로 바꿉니다.'
  },
  {
    id: 'hainsha',
    name: '하인샤',
    aliases: ['하인샤 대사원', '대사원', '어디에도 없는 신', '구출대'],
    category: 'landmark',
    region: '북부 중앙',
    x: 407, y: 313,
    featured: true,
    desc: '파름산에 있는 하인샤 대사원은 어디에도 없는 신을 섬기는 사원의 총본산입니다. 이곳의 승려들이 나가 한 명을 데려올 구출대를 꾸리면서 『눈물을 마시는 새』의 여정이 시작됩니다.'
  },
  {
    id: 'karabora',
    name: '카라보라',
    aliases: ['한계선', '케이건 드라카', '최남단'],
    category: 'landmark',
    region: '중남부',
    x: 671, y: 447,
    featured: true,
    desc: '한계선에 가까운 남쪽 도시로, 길잡이 케이건 드라카의 거주지로 알려져 있습니다. 『피를 마시는 새』에서는 태수관이 있는 곳으로 등장합니다.'
  },
  {
    id: 'lahochin',
    name: '라호친',
    aliases: ['최북단', '북부'],
    category: 'landmark',
    region: '극북',
    x: 483, y: 81,
    featured: true,
    desc: '인간이 거주하는 가장 위도 높은 도시. 여기서 북쪽으로 한참 더 가면 최후의 대장간이 나옵니다. 라호친가히라는 동물의 이름에도 남아 있습니다.'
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
    desc: '대륙 북부 깊숙이 들어온 내해. 가운데에 절망도라고도 불리는 센시엣 섬이 있습니다.'
  },
  {
    id: 'sea-golden',
    name: '황금해',
    aliases: ['바다', '동해', 'Golden Sea'],
    category: 'sea',
    region: '해역',
    x: 707, y: 374,
    featured: true,
    desc: '대륙 동쪽으로 깊게 펼쳐진 바다. 서쪽 연안을 따라 구룬, 아제 같은 고을이 이어지고 에시올 산맥의 동쪽 끝이 닿아 있습니다.'
  },
  {
    id: 'sea-jaengryong',
    name: '쟁룡해',
    aliases: ['바다', '서남해'],
    category: 'sea',
    region: '해역',
    x: 335, y: 500,
    featured: true,
    desc: '대륙 서남쪽의 넓은 바다. 쟁룡열도를 비롯한 크고 작은 섬이 흩어져 있습니다.'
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
    desc: '대륙 중앙을 남북으로 가르는 거대한 산맥. 유료도로당이 통행료를 받는 시구리아트 유료도로가 지나며, 동서를 오가는 여행자에게 중요한 관문입니다.'
  },
  {
    id: 'mt-kijun',
    name: '키준 산맥',
    aliases: ['키준'],
    category: 'mountain',
    region: '북부 중앙',
    x: 493, y: 244,
    featured: true,
    desc: '시구리아트 산맥에서 선조해 남서쪽 방향으로 뻗은 산줄기입니다.'
  },
  {
    id: 'mt-jireoquarter',
    name: '지러쿼터 산맥',
    aliases: ['지러쿼터'],
    category: 'mountain',
    region: '북서부',
    x: 250, y: 270,
    featured: true,
    desc: '대륙 북서부를 비스듬히 가로지르는 험준한 산맥. 주변에 노레조, 밀, 나포츠 같은 고을이 자리합니다.'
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
    desc: '시구리아트 산맥에서 황금해까지 동서로 뻗은 산맥이자 주변 고원 지대. 북쪽의 누리 계열 고을들과 남쪽의 중남부를 나눕니다.'
  },
  {
    id: 'reg-punten',
    name: '푼텐',
    aliases: ['푼텐 사막'],
    category: 'region',
    region: '중남부',
    x: 610, y: 452,
    featured: true,
    desc: '한계선 북쪽에 펼쳐진 사막. 북부에서 가장 남쪽에 있는 마지막 주막이 여기에 있으며, 구출대가 처음 모이는 곳입니다.'
  },
  {
    id: 'reg-engeo',
    name: '엔거 (지역)',
    aliases: ['엔거', '엔거 평원'],
    category: 'region',
    region: '중남부',
    x: 528, y: 470,
    featured: true,
    desc: '시구리아트 산맥 남쪽 끝에 펼쳐진 평원. 『피를 마시는 새』에서는 큰 전투가 벌어지는 무대입니다.'
  },

  // ========================
  // 5. 북서부 도시·마을
  // ========================
  { id: 'seujinsu',   name: '스지우',   aliases: [], category: 'city', region: '북서부', x: 308, y: 128, desc: '북서 해안 끝자락의 고을입니다.' },
  { id: 'derinbore',  name: '데린보트', aliases: [], category: 'city', region: '북서부', x: 305, y: 160, desc: '북서 해안, 스지우 남쪽에 있습니다.' },
  { id: 'jaro',       name: '자로',     aliases: [], category: 'city', region: '북서부', x: 308, y: 170, desc: '데린보트와 케나린 사이의 해안 고을입니다.' },
  { id: 'askang',     name: '아스캄',   aliases: [], category: 'city', region: '북서부', x: 270, y: 170, desc: '북서부 강 동쪽의 고을. 『피를 마시는 새』에서는 공회당이 언급됩니다.' },
  { id: 'kenarin',    name: '케나린',   aliases: [], category: 'city', region: '북서부', x: 309, y: 179, desc: '『피를 마시는 새』에서는 케나린 요새가 있는 곳입니다.' },
  { id: 'gyunriha',   name: '규리하',   aliases: [], category: 'city', region: '북서부', x: 282, y: 204, desc: '북서부의 유서 깊은 영지. 『피를 마시는 새』에서는 규리하 성과 공성전이 중요하게 다뤄지며, 남쪽에는 탈리톤 동굴이 있습니다.' },
  { id: 'gwatel',     name: '과텔',     aliases: [], category: 'city', region: '북서부', x: 264, y: 225, desc: '규리하 남서쪽, 산줄기 북쪽에 있는 고을입니다.' },
  { id: 'ugicheu',    name: '우기츠',   aliases: [], category: 'city', region: '북서부', x: 353, y: 221, desc: '북부 산줄기 남쪽의 고을로 나나본 서쪽에 있습니다.' },
  { id: 'nanabeun',   name: '나나본',   aliases: [], category: 'city', region: '북서부', x: 398, y: 220, desc: '『피를 마시는 새』에서는 태수관과 중앙시장, 유료나루터가 있는 북부의 주요 도시입니다.' },
  { id: 'janhail',    name: '잔하일',   aliases: [], category: 'city', region: '북서부', x: 327, y: 236, desc: '『피를 마시는 새』에서는 자유무역당 사무소와 유료도로 징수소가 있는 교통 거점입니다.' },
  { id: 'sibin',      name: '시빈',     aliases: [], category: 'city', region: '북서부', x: 314, y: 252, desc: '잔하일 남서쪽의 고을입니다.' },
  { id: 'sequerado',  name: '세퀴라도', aliases: [], category: 'city', region: '북서부', x: 327, y: 251, desc: '『피를 마시는 새』에서는 태수관과 자유무역당사가 있는 곳입니다.' },
  { id: 'norejo',     name: '노레조',   aliases: [], category: 'city', region: '북서부', x: 270, y: 267, desc: '지러쿼터 산맥 기슭의 고을입니다.' },
  { id: 'hageulsen',  name: '하글센',   aliases: [], category: 'city', region: '북서부', x: 300, y: 277, desc: '노레조 남동쪽, 강 상류의 고을입니다.' },
  { id: 'pansai',     name: '판사이',   aliases: [], category: 'city', region: '북서부', x: 360, y: 286, desc: '『피를 마시는 새』에서는 호수와 계곡, 육형제 탑으로 알려진 곳입니다.' },
  { id: 'mil',        name: '밀',       aliases: [], category: 'city', region: '북서부', x: 264, y: 289, desc: '지러쿼터 산맥 동쪽 기슭의 고을입니다.' },
  { id: 'jin',        name: '진',       aliases: [], category: 'city', region: '북서부', x: 366, y: 297, desc: '판사이 바로 남쪽의 고을입니다.' },
  { id: 'tuma',       name: '투마',     aliases: [], category: 'city', region: '북서부', x: 294, y: 297, desc: '하글센 남쪽 강가의 고을입니다.' },
  { id: 'napocheu',   name: '나포츠',   aliases: [], category: 'city', region: '북서부', x: 258, y: 326, desc: '지러쿼터 산맥 남쪽의 산간 고을입니다.' },
  { id: 'bunu',       name: '부누',     aliases: [], category: 'city', region: '북서부', x: 239, y: 336, desc: '나포츠 남서쪽 산중의 고을입니다.' },
  { id: 'pinok',      name: '피녹',     aliases: [], category: 'city', region: '북서부', x: 279, y: 331, desc: '나포츠 남동쪽의 고을입니다.' },
  { id: 'chullan',    name: '츨란',     aliases: [], category: 'city', region: '북서부', x: 325, y: 329, desc: '피녹과 카시다 사이에 있는 고을입니다.' },
  { id: 'kasida',    name: '카시다',   aliases: [], category: 'city', region: '북서부', x: 356, y: 339, desc: '서부의 강줄기들이 만나는 길목에 있습니다.' },
  { id: 'kanrak',     name: '칸라크',   aliases: [], category: 'city', region: '북서부', x: 234, y: 349, desc: '부누 남쪽 강 상류의 고을입니다.' },
  { id: 'balrankka',  name: '발란카',   aliases: [], category: 'city', region: '북서부', x: 306, y: 353, desc: '『피를 마시는 새』에서는 발란카 도자기라는 특산품이 언급됩니다.' },
  { id: 'sapen',      name: '사펜',     aliases: [], category: 'city', region: '북서부', x: 313, y: 353, desc: '발란카 바로 곁, 강가의 고을입니다.' },
  { id: 'magiche',    name: '마기체',   aliases: [], category: 'city', region: '서부',   x: 152, y: 360, desc: '서부 해안 가까이의 고을입니다.' },
  { id: 'olen',     name: '올렌',     aliases: [], category: 'city', region: '서부',   x: 231, y: 367, desc: '칸라크 남쪽의 고을입니다.' },

  // ========================
  // 6. 북부 중앙 & 북동부 도시·마을
  // ========================
  { id: 'rawa',       name: '라와',     aliases: [], category: 'city', region: '극북',     x: 489, y: 117, desc: '라호친 남쪽의 극북 고을입니다.' },
  { id: 'am',         name: '암',       aliases: [], category: 'city', region: '북부 중앙', x: 417, y: 132, desc: '북쪽 반도 서편의 고을입니다.' },
  { id: 'kanalti',     name: '카날티',   aliases: [], category: 'city', region: '북부 중앙', x: 463, y: 132, desc: '라와 남서쪽의 북부 고을입니다.' },
  { id: 'aiton',      name: '아이톤',   aliases: [], category: 'city', region: '북부 중앙', x: 414, y: 150, desc: '암 남쪽, 북해안의 고을입니다.' },
  { id: 'dipap',      name: '디팝',     aliases: [], category: 'city', region: '북부 중앙', x: 480, y: 176, desc: '선조해 서쪽 강가의 고을입니다.' },
  { id: 'balkene',    name: '발케네',   aliases: [], category: 'city', region: '북부 중앙', x: 448, y: 179, desc: '산악 지대의 영지. 『피를 마시는 새』에서는 신부절도 풍습과 발케네 군이 중요하게 등장합니다.' },
  { id: 'atjen',      name: '앗젠',     aliases: [], category: 'city', region: '북부 중앙', x: 480, y: 190, desc: '디팝 남쪽, 선조해 서편의 고을입니다.' },
  { id: 'jaiachi',   name: '자이아치', aliases: [], category: 'city', region: '북동부',   x: 682, y: 209, desc: '대륙 북동부 산지의 고을입니다.' },
  { id: 'reokeu',       name: '러크',     aliases: [], category: 'city', region: '북부 중앙', x: 436, y: 237, desc: '산맥 서쪽 기슭의 고을. 호라이체로 가는 길에 용재라는 고개가 있습니다.' },
  { id: 'kajira',     name: '카지라',   aliases: [], category: 'city', region: '북부 중앙', x: 517, y: 240, desc: '선조해 남서안의 고을입니다.' },
  { id: 'sensiet',    name: '센시엣',   aliases: [], category: 'island', region: '북부 중앙', x: 565, y: 253, desc: '선조해의 섬으로 절망도라고도 불립니다. 『피를 마시는 새』에서는 특수수용소가 있습니다.' },
  { id: 'belben',     name: '벨벤',     aliases: [], category: 'city', region: '북부 중앙', x: 462, y: 256, desc: '호라이체 북쪽의 산간 고을입니다.' },
  { id: 'dahodni',    name: '다호드니', aliases: [], category: 'city', region: '북부 중앙', x: 528, y: 252, desc: '선조해 남서쪽 연안의 고을입니다.' },
  { id: 'haga',       name: '하가',     aliases: [], category: 'city', region: '북부 중앙', x: 433, y: 259, desc: '벨벤 남서쪽의 산기슭 고을입니다.' },
  { id: 'horaiche',   name: '호라이체', aliases: [], category: 'city', region: '북부 중앙', x: 460, y: 265, desc: '시구리아트 산맥 북부의 고을. 러크와의 사이 용재에 유료도로당 숙박소가 있습니다.' },
  { id: 'dantam',    name: '단탐',     aliases: [], category: 'city', region: '북부 중앙', x: 494, y: 270, desc: '키준 산맥 남쪽의 고을입니다.' },
  { id: 'ramul',      name: '라물',     aliases: [], category: 'city', region: '북부 중앙', x: 461, y: 278, desc: '호라이체 남쪽 산길의 고을입니다.' },
  { id: 'relsri',     name: '렐스리',   aliases: [], category: 'city', region: '북부 중앙', x: 524, y: 285, desc: '키준 산맥 남동쪽의 고을입니다.' },
  { id: 'narod',      name: '나로드',   aliases: [], category: 'city', region: '북부 중앙', x: 537, y: 285, desc: '렐스리 바로 동쪽의 고을입니다.' },
  { id: 'baralnuri',  name: '바랄누리', aliases: [], category: 'city', region: '북동부',   x: 601, y: 281, desc: '선조해 남쪽의 고을로, 누리 계열 이름을 씁니다.' },
  { id: 'julnuri',    name: '줄누리',   aliases: [], category: 'city', region: '북동부',   x: 608, y: 276, desc: '바랄누리 곁, 선조해 남동쪽의 고을입니다.' },
  { id: 'myujeum',    name: '뮤즘',     aliases: [], category: 'city', region: '북동부',   x: 691, y: 252, desc: '북동부 해안 산지의 고을입니다.' },
  { id: 'munira',     name: '무니라',   aliases: [], category: 'city', region: '북동부',   x: 695, y: 276, desc: '황금해 북쪽 연안의 고을입니다.' },
  { id: 'pramoe',      name: '프라뫼',   aliases: [], category: 'city', region: '북동부',   x: 690, y: 292, desc: '『피를 마시는 새』에서는 해맞이탑이라는 유적이 있는 곳입니다.' },
  { id: 'jambai',    name: '잠바이',   aliases: [], category: 'city', region: '북부 중앙', x: 499, y: 311, desc: '시구리아트 산맥 동쪽 기슭의 고을입니다.' },
  { id: 'mamona',     name: '마모나',   aliases: [], category: 'city', region: '북부 중앙', x: 553, y: 309, desc: '잠바이 동쪽 평지의 고을입니다.' },
  { id: 'jeueunnuri', name: '즈믄누리', aliases: [], category: 'city', region: '북동부',   x: 621, y: 297, desc: '도깨비의 성. 성주가 하인샤 대사원의 서신을 받고 도깨비 비형 스라블을 구출대에 보냅니다.' },
  { id: 'rajip',      name: '라지프',   aliases: [], category: 'city', region: '북동부',   x: 671, y: 311, desc: '황금해 북서안의 고을입니다.' },
  { id: 'binagan',    name: '비나간',   aliases: [], category: 'city', region: '북부 중앙', x: 442, y: 331, desc: '『피를 마시는 새』에서는 후작궁, 문예회관, 홀빈광장이 있는 큰 도시입니다.' },
  { id: 'jugal',      name: '주갈',     aliases: [], category: 'city', region: '북부 중앙', x: 454, y: 331, desc: '비나간 동쪽의 산중 고을입니다.' },
  { id: 'dine',       name: '디네',     aliases: [], category: 'city', region: '북동부',   x: 558, y: 329, desc: '마모나 남쪽, 에시올 산맥 북편의 고을입니다.' },
  { id: 'eunnuri',    name: '은누리',   aliases: [], category: 'city', region: '북동부',   x: 639, y: 336, desc: '에시올 산맥 북동쪽의 고을입니다.' },
  { id: 'gurun',     name: '구룬',     aliases: [], category: 'city', region: '북동부',   x: 671, y: 331, desc: '황금해 서안의 고을입니다.' },
  { id: 'aje',        name: '아제',     aliases: [], category: 'city', region: '북동부',   x: 640, y: 347, desc: '에시올 산맥 동쪽 끝, 황금해에 접한 고을입니다.' },
  { id: 'num',        name: '눔',       aliases: [], category: 'city', region: '북동부',   x: 651, y: 363, desc: '아제 남쪽 해안의 고을입니다.' },

  // ========================
  // 7. 서남부 & 중남부 도시·마을
  // ========================
  { id: 'salbeun',    name: '살본',     aliases: [], category: 'city', region: '서남부', x: 425, y: 367, desc: '『피를 마시는 새』에서는 유료도로당 징수소가 있는 길목입니다.' },
  { id: 'hais',       name: '하이스',   aliases: [], category: 'city', region: '서남부', x: 451, y: 374, desc: '『피를 마시는 새』에서는 대학과 하이스-키탈저 유료도로가 있는 곳입니다.' },
  { id: 'jinjil',     name: '진젤',     aliases: [], category: 'city', region: '서남부', x: 152, y: 394, desc: '서남쪽 해안의 고을입니다.' },
  { id: 'hoekban',    name: '획반',     aliases: [], category: 'city', region: '서남부', x: 179, y: 394, desc: '진젤 동쪽의 고을입니다.' },
  { id: 'dioa',       name: '디오아',   aliases: [], category: 'city', region: '서남부', x: 201, y: 405, desc: '획반 남동쪽의 고을입니다.' },
  { id: 'rwidopa',    name: '뤼도파',   aliases: [], category: 'city', region: '서남부', x: 282, y: 391, desc: '서남부 만 북쪽의 고을입니다.' },
  { id: 'matora',      name: '마토라',   aliases: [], category: 'city', region: '서남부', x: 314, y: 415, desc: '서남부 해안 가까이의 고을입니다.' },
  { id: 'dyuang',     name: '듀앙',     aliases: [], category: 'city', region: '서남부', x: 353, y: 412, desc: '강 하류 가까이의 고을입니다.' },
  { id: 'rimcheu',    name: '림츠',     aliases: [], category: 'city', region: '서남부', x: 389, y: 415, desc: '듀앙 동쪽의 고을입니다.' },
  { id: 'bosna',      name: '보스나',   aliases: [], category: 'city', region: '서남부', x: 145, y: 422, desc: '서남단 해안의 고을입니다.' },
  { id: 'honumi',     name: '호누미',   aliases: [], category: 'city', region: '서남부', x: 277, y: 424, desc: '쟁룡해로 뻗은 곶의 고을입니다.' },
  { id: 'jwidim',    name: '쥐딤',     aliases: [], category: 'city', region: '서남부', x: 309, y: 431, desc: '『피를 마시는 새』에서는 쥐딤대학이 언급되는 곳입니다.' },
  { id: 'kalido',    name: '칼리도',   aliases: [], category: 'city', region: '서남부', x: 360, y: 442, desc: '서남부 해안의 영지. 『피를 마시는 새』에서는 겨울에 불씨를 지키라는 칼리도 백작부인의 말이 전합니다.' },
  { id: 'silrar',     name: '실라르',   aliases: [], category: 'city', region: '서남부', x: 143, y: 442, desc: '대륙 서남단의 해안 고을입니다.' },
  { id: 'monechi',    name: '모네치',   aliases: [], category: 'city', region: '서남부', x: 219, y: 441, desc: '시아질 북쪽의 해안 고을입니다.' },
  { id: 'piwide',     name: '피위데',   aliases: [], category: 'city', region: '서남부', x: 272, y: 440, desc: '호누미 남쪽의 해안 고을입니다.' },
  { id: 'siajil',     name: '시아질',   aliases: [], category: 'city', region: '서남부', x: 214, y: 465, desc: '서남쪽 반도 끝부분의 고을입니다.' },
  { id: 'naroi',       name: '나로이',   aliases: [], category: 'city', region: '서남부', x: 221, y: 474, desc: '시아질 남쪽, 반도 끝의 고을입니다.' },

  { id: 'shurados',   name: '슈라도스', aliases: [], category: 'city', region: '중남부', x: 512, y: 386, desc: '시구리아트 산맥 동쪽 기슭의 고을입니다.' },
  { id: 'roseiz',     name: '로세이즈', aliases: [], category: 'city', region: '중남부', x: 582, y: 384, desc: '『피를 마시는 새』에서는 자흐와 이어지는 유료도로가 언급됩니다.' },
  { id: 'jaho',       name: '자흐',     aliases: [], category: 'city', region: '중남부', x: 620, y: 382, desc: '『피를 마시는 새』에서는 로세이즈와 이어지는 유료도로가 언급됩니다.' },
  { id: 'mehem',      name: '메헴',     aliases: [], category: 'city', region: '중남부', x: 530, y: 399, desc: '『피를 마시는 새』에서는 태수관이 있는 곳입니다.' },
  { id: 'jaboro',     name: '자보로',   aliases: [], category: 'city', region: '중남부', x: 518, y: 404, desc: '메헴 남서쪽 강 상류의 고을입니다.' },
  { id: 'chwipori',   name: '휘포리',   aliases: [], category: 'city', region: '중남부', x: 643, y: 398, desc: '『피를 마시는 새』에서는 향수가 특산품으로 언급됩니다.' },
  { id: 'pechiren',     name: '페치렌',   aliases: [], category: 'city', region: '중남부', x: 504, y: 410, desc: '시구리아트 산맥 남부 동쪽의 고을입니다.' },
  { id: 'seombeo',    name: '섬버',     aliases: [], category: 'city', region: '중남부', x: 642, y: 412, desc: '휘포리 남쪽, 황금해 서안의 고을입니다.' },
  { id: 'kitaljeo',   name: '키탈저',   aliases: [], category: 'city', region: '중남부', x: 456, y: 430, desc: '키탈저 사냥꾼의 이름이 남은 땅. 『피를 마시는 새』에서는 하이스로 이어지는 유료도로와 나스팔 성이 언급됩니다.' },
  { id: 'engeo-city', name: '엔거',     aliases: [], category: 'city', region: '중남부', x: 492, y: 439, desc: '시구리아트 산맥 남쪽 끝, 엔거 평원의 고을입니다.' },

  // ========================
  // 8. 남부 키보렌 (그라쥬 / 나가 도시)
  // ========================
  { id: 'biz-graju',   name: '비스그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 669, y: 466, desc: '한계선 바로 남쪽의 나가 도시. 『피를 마시는 새』에서는 황금이 특산으로 언급됩니다.' },
  { id: 'jika-graju',  name: '지카그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 768, y: 488, desc: '키보렌 북동부의 나가 도시입니다.' },
  { id: 'tani-graju',  name: '타니그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 860, y: 493, desc: '키보렌 북동쪽 해안 가까이의 나가 도시입니다.' },
  { id: 'wiju-graju',  name: '위주그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 414, y: 519, desc: '키보렌 서북단 반도의 나가 도시입니다.' },
  { id: 'mui-graju',    name: '무이그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 496, y: 511, desc: '위주그라쥬 동쪽의 나가 도시입니다.' },
  { id: 'pero-graju',  name: '페로그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 598, y: 512, desc: '큰 강줄기 가까이의 나가 도시입니다.' },
  { id: 'gering-graju',name: '게링그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 686, y: 515, desc: '강줄기에 둘러싸인 나가 도시입니다.' },
  { id: 'sori-graju',  name: '소리그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 739, y: 535, desc: '키보렌 중동부, 강이 만나는 곳의 나가 도시입니다.' },
  { id: 'mira-graju',  name: '미라그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 817, y: 527, desc: '키보렌 동부의 나가 도시입니다.' },
  { id: 'jupi-graju',name: '주피그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 910, y: 528, desc: '키보렌 동쪽 끝의 나가 도시입니다.' },
  { id: 'akta-graju',  name: '악타그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 623, y: 540, desc: '『피를 마시는 새』에서는 시모그라쥬까지 키보렌 유료도로가 이어지고 마스킨성이 있는 곳입니다.' },
  { id: 'simo-graju',  name: '시모그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 651, y: 546, desc: '『피를 마시는 새』에서는 남부 주둔군이 모여 북진을 시작하는 중심지입니다.' },
  { id: 'dabi-graju',  name: '다비그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 868, y: 545, desc: '미라그라쥬 남동쪽의 나가 도시입니다.' },
  { id: 'kyuno-graju', name: '큐노그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 479, y: 553, desc: '키보렌 서부의 나가 도시입니다.' },
  { id: 'naks-graju',  name: '낙스그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 538, y: 553, desc: '큐노그라쥬 동쪽의 나가 도시입니다.' },
  { id: 'haten-graju', name: '하텐그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 722, y: 563, desc: '키보렌을 대표하는 나가 도시이며 륜 페이와 사모 페이 남매의 고향입니다.' },
  { id: 'jido-graju',  name: '지도그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 820, y: 562, desc: '키보렌 동부 산지의 나가 도시입니다.' },
  { id: 'balta-graju', name: '발타그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 449, y: 613, desc: '키보렌 서남부의 나가 도시입니다.' },
  { id: 'kachu-graju', name: '카추그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 517, y: 595, desc: '발타그라쥬 북동쪽의 나가 도시입니다.' },
  { id: 'ope-graju',   name: '오페그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 575, y: 590, desc: '키보렌 중남부의 나가 도시입니다.' },
  { id: 'beojen-graju',name: '버젠그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 674, y: 590, desc: '하텐그라쥬 남서쪽의 나가 도시입니다.' },
  { id: 'chie-graju',  name: '치에그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 765, y: 595, desc: '키보렌 남동부의 나가 도시입니다.' },
  { id: 'bai-graju',   name: '바이그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 608, y: 606, desc: '오페그라쥬 남동쪽의 나가 도시입니다.' },
  { id: 'rida-graju',  name: '리다그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 569, y: 623, desc: '바이그라쥬 남서쪽의 나가 도시입니다.' },
  { id: 'seju-graju',  name: '세주그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 487, y: 636, desc: '대륙 남서쪽 끝자락의 나가 도시입니다.' },
  { id: 'heto-graju',  name: '헤토그라쥬', aliases: ['그라쥬', '나가', '키보렌'], category: 'graju', region: '남부 (키보렌)', x: 711, y: 630, desc: '키보렌 남단의 나가 도시입니다.' }
];
