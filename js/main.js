/* ============================================
   NAVER Shopping Clone - Main JavaScript
   ============================================ */

// ---- Data: Korean Product Names, Stores, Categories ----

const STORES = [
  '무신사 스토어', '올리브영', '쿠팡', 'SSG.COM', '마켓컬리',
  '네이버 브랜드스토어', '11번가', 'GS SHOP', 'CJ온스타일', '롯데ON',
  '카카오메이커스', '삼성스토어', 'LG전자', '다이소', '이케아 코리아',
  '아모레퍼시픽', 'W컨셉', '오늘의집', '29CM', '배달의민족',
  '브랜디', '에이블리', '지그재그', '스타일난다', '젠틀몬스터'
];

const PRODUCT_DATA = {
  fashion: [
    '2026 S/S 오버핏 코튼 셔츠', '프리미엄 캐시미어 니트 가디건',
    '슬림핏 스트레치 데님 팬츠', '리넨 블렌드 와이드 팬츠',
    '클래식 트렌치코트 베이지', '울 블렌드 더블 코트',
    '플리츠 미디 스커트', '하이웨이스트 와이드 슬랙스',
    '오가닉 코튼 기본 티셔츠 3팩', '빈티지 워싱 데님 자켓',
    '실크 새틴 블라우스', '스트라이프 오버사이즈 셔츠',
    '테일러드 더블 브레스티드 블레이저', '코듀로이 와이드 팬츠',
    '메리노 울 터틀넥 스웨터', '플리스 집업 자켓'
  ],
  beauty: [
    '수분 진정 히알루론산 토너 300ml', '비타민C 브라이트닝 세럼 30ml',
    '레티놀 안티에이징 아이크림', 'AHA/BHA 필링 젤 120ml',
    '선크림 SPF50+ PA++++ 50ml', '클렌징 오일 200ml',
    '시카 수분 크림 60ml', '콜라겐 부스터 앰플 50ml',
    '립 글로우 오일 틴트 #코럴', '쿠션 파운데이션 리필 세트',
    '트러블 케어 스팟 패치 24매', '세라마이드 수분 장벽 크림',
    '제주 화산송이 클레이 마스크', '녹차 씨드 아이크림 30ml',
    '프로바이오틱스 더마 앰플', '마데카소사이드 시카 세럼'
  ],
  digital: [
    '갤럭시 S26 울트라 256GB', '아이패드 프로 M4 11인치',
    '에어팟 맥스 2세대 실버', '갤럭시 워치 7 클래식',
    '소니 WH-1000XM6 헤드폰', 'LG 그램 17 2026 모델',
    '삼성 뷰피니티 32인치 4K 모니터', '다이슨 V15 디텍트 무선청소기',
    '로보락 S9 맥스V 울트라', '삼성 비스포크 냉장고 4도어',
    'LG 스타일러 슬림 오브제컬렉션', '에어프라이어 오븐 25L',
    '브레빌 바리스타 커피머신', '필립스 소닉케어 전동칫솔',
    '삼성 더 프레임 55인치 TV', '닌텐도 스위치 2 스타터 팩'
  ],
  food: [
    '제주 감귤 5kg 선물세트', '한우 1++ 등심 구이세트 600g',
    '유기농 아보카도 6개입', '프리미엄 전복장 500g',
    '국내산 벌꿀 2.4kg', '임금님표 이천쌀 10kg',
    '제주 흑돼지 삼겹살 1kg', '완도 전복 1kg (10미)',
    '유기농 블루베리 500g', '프로틴 그래놀라 1kg',
    '수제 과일청 세트 3종', '프리미엄 올리브오일 1L',
    '냉동 왕교자 만두 1.4kg', '해남 꿀고구마 5kg',
    '제주 녹차 말차 파우더 200g', '프로바이오틱스 유산균 30포'
  ],
  living: [
    '메모리폼 경추 베개', '호텔식 프리미엄 이불솜 퀸',
    '공기청정기 25평형', '무선 핸디 스팀다리미',
    '월넛 원목 6인 식탁세트', '패브릭 3인 소파 그레이',
    '자연가습기 아로마 디퓨저', 'LED 간접조명 스탠드',
    '접이식 빨래건조대 특대형', '스테인리스 양념통 세트 12종',
    '무소음 벽시계 30cm', '실리콘 주방매트',
    '프리미엄 호텔 수건 6매 세트', '항균 도마 3종 세트',
    '리클라이너 1인 소파', '플러피 러그 카펫 200x300'
  ],
  sports: [
    '나이키 에어맥스 2026 러닝화', '아디다스 울트라부스트 신모델',
    '요가매트 8mm NBR 논슬립', '접이식 덤벨 세트 24kg',
    '스마트 줄넘기 칼로리 측정', '고어텍스 방수 등산자켓',
    '일체형 풀업바 문틀 철봉', '캠핑 원터치 텐트 4인용',
    'UV 차단 쿨링 아이스 타월', '전동 폼롤러 마사지기'
  ]
};

const BRAND_DATA = [
  { name: '나이키', category: '스포츠/패션', coupon: '10% 할인쿠폰' },
  { name: '삼성전자', category: '디지털/가전', coupon: '최대 20만원 할인' },
  { name: '아모레퍼시픽', category: '뷰티/화장품', coupon: '1+1 이벤트' },
  { name: '이케아', category: '가구/인테리어', coupon: '무료배송' },
  { name: '다이슨', category: '가전/생활', coupon: '정품등록 사은품' },
  { name: '설화수', category: '럭셔리 뷰티', coupon: '기프트 세트 증정' },
  { name: '뉴발란스', category: '스포츠/패션', coupon: '신규 가입 15%' },
  { name: '애플', category: '디지털/가전', coupon: '에어팟 증정' },
  { name: 'CJ제일제당', category: '식품/건강', coupon: '2만원 이상 무배' },
  { name: '무인양품', category: '리빙/잡화', coupon: '시즌 세일 30%' },
  { name: 'LG생활건강', category: '뷰티/생활', coupon: '샘플 키트 증정' },
  { name: '코스트코', category: '식품/생활', coupon: '온라인 특가' }
];

const LIVE_DATA = [
  { title: '[단독 최저가] 봄 신상 원피스 & 블라우스 특가전', store: '스타일난다', discount: '최대 70%' },
  { title: '피부과 전문의가 추천하는 안티에이징 루틴', store: '올리브영', discount: '50% 할인' },
  { title: '프리미엄 한우 등심 산지직송 라이브', store: '마켓컬리', discount: '35% 할인' },
  { title: '갤럭시 S26 울트라 개봉기 & 액세서리 추천', store: '삼성스토어', discount: '사은품 증정' },
  { title: '봄맞이 인테리어 소품 100선 라이브', store: '오늘의집', discount: '최대 60%' },
  { title: '나이키 신상 런닝화 언박싱 & 리뷰', store: '무신사 스토어', discount: '한정 수량' },
  { title: '유기농 제주 감귤 & 과일 직거래', store: '네이버 브랜드스토어', discount: '40% 할인' },
  { title: '다이슨 에어랩 & 드라이어 비교 리뷰', store: 'GS SHOP', discount: '카드 추가 10%' }
];

const THEME_DATA = [
  { label: '봄 맞이 특집', title: '2026 S/S 패션 트렌드 아이템', count: '128개 상품' },
  { label: '리빙 큐레이션', title: '미니멀 인테리어 필수템 모음', count: '96개 상품' },
  { label: '뷰티 PICK', title: '피부 타입별 스킨케어 루틴', count: '84개 상품' },
  { label: '푸드 기획전', title: '건강한 한 끼, 간편식 BEST', count: '72개 상품' },
  { label: '디지털 위크', title: '2026 신제품 가전 얼리버드 특가', count: '56개 상품' },
  { label: '스포츠 페스타', title: '봄 아웃도어 캠핑 준비 리스트', count: '64개 상품' }
];

// ---- Utility Functions ----

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function formatPrice(price) {
  return price.toLocaleString('ko-KR');
}

function generateStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

function getImageUrl(seed, width = 400, height = 400) {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

// ---- Product Card Generator ----

function createProductCard(index, category) {
  const categories = Object.keys(PRODUCT_DATA);
  const cat = category || randomChoice(categories);
  const products = PRODUCT_DATA[cat];
  const name = randomChoice(products);
  const store = randomChoice(STORES);
  const originalPrice = randomInt(15, 300) * 1000;
  const discountRate = randomChoice([10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60]);
  const price = Math.round(originalPrice * (1 - discountRate / 100) / 100) * 100;
  const rating = (3.5 + Math.random() * 1.5).toFixed(1);
  const reviews = randomInt(10, 9999);
  const seed = `product-${cat}-${index}-${Date.now() % 1000}`;

  const badges = [];
  if (discountRate >= 40) badges.push('<span class="badge badge-deal">특가</span>');
  if (Math.random() > 0.5) badges.push('<span class="badge badge-free-shipping">무료배송</span>');
  if (Math.random() > 0.7) badges.push('<span class="badge badge-naver-plus">멤버십</span>');

  const hasFreeShipping = Math.random() > 0.4;

  return `
    <div class="product-card">
      <div class="card-image">
        <img src="${getImageUrl(seed)}" alt="${name}" loading="lazy">
        ${badges.length ? `<div class="badge-overlay">${badges.join('')}</div>` : ''}
      </div>
      <div class="card-info">
        <div class="store-name">${store}</div>
        <div class="product-name">${name}</div>
        <div class="price-area">
          <span class="discount-rate">${discountRate}%</span>
          <span class="price">${formatPrice(price)}원</span>
        </div>
        <div class="price-area">
          <span class="original-price">${formatPrice(originalPrice)}원</span>
        </div>
        <div class="review-area">
          <span class="stars">${generateStars(parseFloat(rating))}</span>
          <span>${rating}</span>
          <span>(${formatPrice(reviews)})</span>
        </div>
        ${hasFreeShipping ? '<div class="delivery-info">네이버페이 무료배송</div>' : ''}
      </div>
    </div>
  `;
}

// ---- Carousel ----

function initCarousel() {
  const track = document.getElementById('carouselTrack');
  const dotsContainer = document.getElementById('carouselDots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (!track) return;

  const slides = track.querySelectorAll('.carousel-slide');
  const totalSlides = slides.length;
  let currentSlide = 0;
  let autoPlayInterval;

  // Create dots
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }

  function goToSlide(index) {
    currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    updateDots();
    resetAutoPlay();
  }

  function updateDots() {
    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 4000);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
  }

  prevBtn.addEventListener('click', prevSlide);
  nextBtn.addEventListener('click', nextSlide);

  // Pause on hover
  const container = document.getElementById('heroCarousel');
  container.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
  container.addEventListener('mouseleave', startAutoPlay);

  // Touch support
  let touchStartX = 0;
  container.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    clearInterval(autoPlayInterval);
  }, { passive: true });
  container.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
    }
    startAutoPlay();
  }, { passive: true });

  startAutoPlay();
}

// ---- Deals Timer ----

function initDealTimer() {
  const timerEl = document.getElementById('dealTimer');
  if (!timerEl) return;

  // Set a random end time (8-12 hours from now)
  let totalSeconds = randomInt(28800, 43200);

  function updateTimer() {
    if (totalSeconds <= 0) {
      timerEl.textContent = '00:00:00';
      return;
    }
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    timerEl.textContent =
      `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    totalSeconds--;
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// ---- Populate Deals Grid ----

function populateDeals() {
  const grid = document.getElementById('dealsGrid');
  if (!grid) return;

  let html = '';
  for (let i = 0; i < 8; i++) {
    html += createProductCard(i + 100);
  }
  grid.innerHTML = html;
}

// ---- Populate Live Grid ----

function populateLive() {
  const grid = document.getElementById('liveGrid');
  if (!grid) return;

  let html = '';
  LIVE_DATA.slice(0, 4).forEach((live, i) => {
    const viewers = formatPrice(randomInt(500, 15000));
    const seed = `live-${i}-${Date.now() % 100}`;
    const isLive = i < 3; // first 3 are live, last is upcoming

    html += `
      <div class="live-card">
        <div class="live-thumbnail">
          <img src="${getImageUrl(seed, 400, 520)}" alt="${live.title}" loading="lazy">
          ${isLive
            ? `<div class="live-badge"><span class="pulse-dot"></span> LIVE</div>`
            : `<div class="live-badge" style="background: rgba(0,0,0,0.6);">예정</div>`
          }
          <div class="viewer-count">👀 ${viewers}명 시청중</div>
        </div>
        <div class="live-info">
          <div class="live-title">${live.title}</div>
          <div class="live-store">${live.store}</div>
          <div class="live-price">${live.discount}</div>
        </div>
      </div>
    `;
  });

  grid.innerHTML = html;
}

// ---- Populate Ranking ----

function populateRanking(category) {
  const list = document.getElementById('rankingList');
  if (!list) return;

  const categoryMap = {
    all: null,
    fashion: 'fashion',
    beauty: 'beauty',
    digital: 'digital',
    food: 'food',
    living: 'living'
  };

  const cat = categoryMap[category] || null;
  let html = '';

  for (let i = 0; i < 10; i++) {
    const categories = cat ? [cat] : Object.keys(PRODUCT_DATA);
    const selectedCat = randomChoice(categories);
    const products = PRODUCT_DATA[selectedCat];
    const name = randomChoice(products);
    const price = randomInt(10, 300) * 1000;
    const discountRate = randomChoice([0, 10, 15, 20, 25, 30, 35, 40]);
    const finalPrice = discountRate ? Math.round(price * (1 - discountRate / 100) / 100) * 100 : price;
    const seed = `rank-${category}-${i}`;

    html += `
      <div class="ranking-item">
        <span class="rank-number ${i < 3 ? 'top3' : ''}">${i + 1}</span>
        <div class="rank-image">
          <img src="${getImageUrl(seed, 144, 144)}" alt="${name}" loading="lazy">
        </div>
        <div class="rank-info">
          <div class="rank-name">${name}</div>
          <div class="rank-price">
            ${discountRate ? `<span class="rank-discount">${discountRate}%</span>` : ''}
            ${formatPrice(finalPrice)}원
          </div>
        </div>
      </div>
    `;
  }

  list.innerHTML = html;
}

function initRankingTabs() {
  const tabs = document.querySelectorAll('.ranking-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      populateRanking(tab.dataset.tab);
    });
  });
}

// ---- Populate Brands ----

function populateBrands() {
  const grid = document.getElementById('brandGrid');
  if (!grid) return;

  let html = '';
  BRAND_DATA.slice(0, 6).forEach((brand, i) => {
    const seed = `brand-${i}`;
    html += `
      <div class="brand-card">
        <div class="brand-logo">
          <img src="${getImageUrl(seed, 144, 144)}" alt="${brand.name}" loading="lazy">
        </div>
        <div class="brand-name">${brand.name}</div>
        <div class="brand-category">${brand.category}</div>
        <div class="brand-coupon">${brand.coupon}</div>
      </div>
    `;
  });

  grid.innerHTML = html;
}

// ---- Populate Recommendations ----

let recommendPage = 0;

function populateRecommendations(append) {
  const grid = document.getElementById('recommendGrid');
  if (!grid) return;

  let html = append ? grid.innerHTML : '';
  const start = recommendPage * 8;

  for (let i = 0; i < 8; i++) {
    html += createProductCard(start + i + 200);
  }

  grid.innerHTML = html;
  recommendPage++;
}

function initLoadMore() {
  const btn = document.getElementById('loadMoreBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    populateRecommendations(true);
    if (recommendPage >= 4) {
      btn.textContent = '모든 상품을 불러왔습니다';
      btn.disabled = true;
      btn.style.opacity = '0.5';
    }
  });
}

// ---- Populate Themes ----

function populateThemes() {
  const grid = document.getElementById('themeGrid');
  if (!grid) return;

  let html = '';
  THEME_DATA.slice(0, 3).forEach((theme, i) => {
    const seed = `theme-${i}`;
    html += `
      <div class="theme-card">
        <div class="theme-image">
          <img src="${getImageUrl(seed, 600, 400)}" alt="${theme.title}" loading="lazy">
        </div>
        <div class="theme-overlay">
          <div class="theme-label">${theme.label}</div>
          <div class="theme-title">${theme.title}</div>
          <div class="theme-count">${theme.count}</div>
        </div>
      </div>
    `;
  });

  grid.innerHTML = html;
}

// ---- Populate Recent Items ----

function populateRecent() {
  const scroll = document.getElementById('recentScroll');
  if (!scroll) return;

  let html = '';
  const allProducts = Object.values(PRODUCT_DATA).flat();

  for (let i = 0; i < 10; i++) {
    const name = randomChoice(allProducts);
    const price = randomInt(8, 200) * 1000;
    const seed = `recent-${i}`;

    html += `
      <div class="recent-item">
        <div class="recent-image">
          <img src="${getImageUrl(seed, 280, 280)}" alt="${name}" loading="lazy">
        </div>
        <div class="recent-name">${name}</div>
        <div class="recent-price">${formatPrice(price)}원</div>
      </div>
    `;
  }

  scroll.innerHTML = html;
}

// ---- Back to Top ----

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---- Sticky Nav Active State ----

function initNavActiveState() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');
    });
  });
}

// ---- Search Functionality (Demo) ----

function initSearch() {
  const input = document.getElementById('searchInput');
  const searchBtn = document.querySelector('.search-btn');
  if (!input || !searchBtn) return;

  function performSearch() {
    const query = input.value.trim();
    if (query) {
      alert(`"${query}" 검색 결과를 불러오는 중입니다...\n(데모 버전에서는 실제 검색이 지원되지 않습니다)`);
    }
  }

  searchBtn.addEventListener('click', performSearch);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') performSearch();
  });
}

// ---- Sticky Nav Shadow on Scroll ----

function initScrollEffects() {
  const header = document.querySelector('.header');
  const nav = document.querySelector('.main-nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
      if (nav) nav.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
    } else {
      header.style.boxShadow = 'none';
      if (nav) nav.style.boxShadow = 'none';
    }
  });
}

// ---- Initialize Everything ----

document.addEventListener('DOMContentLoaded', () => {
  initCarousel();
  initDealTimer();
  populateDeals();
  populateLive();
  populateRanking('all');
  initRankingTabs();
  populateBrands();
  populateRecommendations(false);
  initLoadMore();
  populateThemes();
  populateRecent();
  initBackToTop();
  initNavActiveState();
  initSearch();
  initScrollEffects();
});
