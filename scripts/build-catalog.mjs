import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const home = os.homedir();
const roots = [
  { path: path.join(home, ".agents", "skills"), kind: "k-skill" },
  { path: path.join(home, ".codex", "skills"), kind: "core" },
  { path: path.join(home, ".codex", "plugins", "cache"), kind: "plugin" },
];

const installedPluginIds = new Set([
  "browser",
  "computer-use",
  "documents",
  "github",
  "linear",
  "notion",
  "pdf",
  "presentations",
  "sites",
  "spreadsheets",
  "template-creator",
  "visualize",
]);

const curatedExamples = {
  "$computer-use:computer-use": ["메모장을 열고 회의 메모를 보기 좋게 정리해줘", "현재 열려 있는 앱에서 반복 작업을 자동화해줘"],
  "$browser:control-in-app-browser": ["브라우저에서 이 페이지를 열고 주요 내용을 확인해줘", "웹페이지의 버튼과 입력란을 살펴보고 다음 단계를 안내해줘"],
  "$github:github": ["이 GitHub 저장소의 구조와 최근 변경사항을 요약해줘", "이슈와 PR을 살펴보고 지금 우선 처리할 일을 정리해줘"],
  "$github:gh-address-comments": ["현재 PR의 리뷰 코멘트를 확인하고 반영해줘", "미해결 리뷰 의견을 중요도순으로 정리한 뒤 수정해줘"],
  "$github:gh-fix-ci": ["현재 PR에서 실패한 GitHub Actions 원인을 찾아 고쳐줘", "CI 로그를 확인하고 실패한 테스트를 수정해줘"],
  "$github:yeet": ["현재 변경사항을 검토해 커밋하고 GitHub에 올려줘", "이 작업을 새 브랜치에 커밋하고 초안 PR을 만들어줘"],
  "$linear:linear": ["Linear에서 내게 배정된 진행 중 이슈를 정리해줘", "이 요구사항으로 Linear 이슈를 만들고 프로젝트에 연결해줘"],
  "$notion:notion-knowledge-capture": ["이 대화의 결정사항을 Notion 문서로 정리해줘", "아이디어와 다음 할 일을 Notion 지식 문서로 저장해줘"],
  "$notion:notion-meeting-intelligence": ["Notion 자료를 바탕으로 내일 회의 브리핑을 만들어줘", "지난 회의록에서 미완료 액션 아이템을 찾아줘"],
  "$notion:notion-research-documentation": ["Notion에서 관련 자료를 찾아 비교 보고서로 정리해줘", "여러 Notion 페이지의 내용을 근거와 함께 하나의 문서로 합쳐줘"],
  "$notion:notion-spec-to-implementation": ["이 Notion 기획서를 구현 계획과 작업 목록으로 바꿔줘", "Notion 스펙을 읽고 개발 순서와 완료 조건을 정리해줘"],
  "$sites:sites-building": ["내 서비스 소개용 반응형 랜딩페이지를 만들어줘", "검색과 필터가 있는 제품 카탈로그 웹사이트를 만들어줘"],
  "$sites:sites-hosting": ["완성된 웹사이트를 공개 URL로 배포해줘", "현재 사이트 빌드를 검증하고 호스팅해줘"],
  "$visualize:visualize": ["이 데이터를 한눈에 비교할 수 있는 인터랙티브 차트로 만들어줘", "복잡한 업무 흐름을 이해하기 쉬운 시각화로 보여줘"],
  "$documents:documents": ["첨부한 Word 문서를 읽고 핵심 내용을 정리해 새 문서로 만들어줘", "이 계약서 초안을 수정하고 변경사항을 표시해줘"],
  "$pdf:pdf": ["첨부한 PDF의 표와 핵심 내용을 페이지별로 요약해줘", "이 내용으로 인쇄하기 좋은 PDF 보고서를 만들어줘"],
  "$presentations:Presentations": ["이 자료로 10장짜리 발표용 슬라이드를 만들어줘", "첨부한 발표자료의 디자인과 메시지를 개선해줘"],
  "$spreadsheets:Spreadsheets": ["이 CSV를 분석해 요약표와 차트가 있는 엑셀 파일을 만들어줘", "월별 매출 데이터를 정리하고 주요 지표를 계산해줘"],
  "$spreadsheets:excel-live-control": ["지금 열려 있는 엑셀에서 중복 행을 찾아 정리해줘", "현재 통합문서에 요약 시트와 피벗테이블을 만들어줘"],
  "$template-creator:template-creator": ["반복해서 쓸 수 있는 주간 업무보고 템플릿을 만들어줘", "이 문서 스타일을 재사용 가능한 개인 템플릿으로 만들어줘"],
  "$openai-docs": ["OpenAI Responses API로 도구 호출을 구현하는 최신 방법을 알려줘", "OpenAI API의 구조화 출력 예제 코드를 공식 문서 기준으로 작성해줘"],
  "$imagegen": ["따뜻한 색감의 여행 서비스 메인 이미지를 만들어줘", "첨부한 이미지를 참고해 같은 분위기의 새 이미지를 만들어줘"],
  "$skill-creator": ["이미지 편집 작업을 자동화하는 새 스킬을 만들어줘", "이 반복 업무를 처리할 수 있는 스킬 구조와 사용 예시를 작성해줘"],
  "$plugin-creator": ["Codex용 새 플러그인 구조를 만들어줘", "이 기능을 제공하는 Codex 플러그인을 스캐폴딩해줘"],
  "$skill-installer": ["설치할 수 있는 추천 스킬 목록을 보여줘", "이 GitHub 저장소의 스킬을 Codex에 설치해줘"],
  "$hatch-pet": ["이 Codex 펫 프로젝트를 검사하고 문제가 있으면 고쳐줘", "새 펫을 만들고 패키징 전에 시각적으로 검증해줘"],
  "$k-skill-cleaner": ["설치된 K-스킬의 중복과 트리거 충돌을 점검해줘", "사용하지 않는 스킬 후보를 찾아 정리 계획을 세워줘"],
  "$k-skill-setup": ["설치된 K-스킬을 처음 사용할 수 있도록 설정해줘", "K-스킬 환경과 필요한 자격 증명 상태를 점검해줘"],
  "$catchtable-sniper": ["이번 주 토요일 저녁 캐치테이블 예약 가능한 시간을 찾아줘", "원하는 식당의 취소 자리를 모니터링하도록 도와줘"],
};

const descriptionTranslations = {
  "$computer-use:computer-use": "Windows 앱을 직접 조작해 화면 확인, 입력, 클릭 같은 작업을 수행합니다.",
  "$browser:control-in-app-browser": "앱 내 브라우저에서 페이지를 열고 이동하며, 화면 상태 확인·클릭·입력·스크린샷·로컬 웹 테스트를 수행합니다.",
  "$github:gh-address-comments": "GitHub PR의 미해결 리뷰와 변경 요청을 확인하고, 선택한 피드백을 코드에 반영합니다.",
  "$github:gh-fix-ci": "GitHub Actions에서 실패한 PR 검사를 분석하고 로그를 바탕으로 문제를 수정합니다.",
  "$github:github": "GitHub 저장소·PR·이슈의 맥락을 파악하고 현황 요약이나 작업 우선순위 정리를 돕습니다.",
  "$imagegen": "사진·일러스트·텍스처·목업처럼 비트맵 형태의 새 이미지를 만들거나 기존 이미지를 편집합니다.",
  "$joseon-sillok-search": "조선왕조실록 공식 사이트에서 키워드로 기록을 찾고 왕과 연도를 기준으로 범위를 좁혀 검색합니다.",
  "$k-skill-cleaner": "설치된 K-스킬의 사용 현황과 트리거 수를 점검해 정리할 스킬을 추천합니다.",
  "$k-skill-setup": "K-스킬 전체 묶음을 설치한 뒤 공통 환경을 설정·검증하고 선택적으로 업데이트 확인을 연결합니다.",
  "$library-book-search": "국내 공공도서관의 도서 정보와 소장 여부를 검색합니다.",
  "$notion:notion-knowledge-capture": "대화와 결정사항을 위키·사용법·FAQ 같은 구조화된 Notion 문서로 정리합니다.",
  "$notion:notion-meeting-intelligence": "Notion 자료와 추가 조사를 바탕으로 회의 안건, 사전 자료, 참석자별 브리핑을 준비합니다.",
  "$notion:notion-spec-to-implementation": "Notion의 기획서나 기능 명세를 구현 계획, 작업 목록, 진행상황 관리 체계로 변환합니다.",
  "$notion:notion-research-documentation": "여러 Notion 자료를 조사해 근거가 포함된 브리핑, 비교표, 보고서로 통합합니다.",
  "$real-estate-search": "국토교통부 공공데이터를 바탕으로 국내 아파트·오피스텔·빌라·단독주택의 실거래가와 전월세를 조회합니다.",
  "$sites:sites-building": "랜딩페이지, 포트폴리오, 대시보드, 포털, 업무 도구 등 완성도 높은 웹사이트를 만듭니다.",
  "$sites:sites-hosting": "완성된 웹사이트를 배포하고 공개 주소와 호스팅 상태를 관리합니다.",
  "$skill-creator": "전문 지식이나 반복 작업을 Codex에서 활용할 수 있도록 새 스킬을 설계하거나 기존 스킬을 개선합니다.",
  "$skill-installer": "추천 목록이나 GitHub 저장소에서 Codex 스킬을 찾아 설치합니다.",
  "$github:yeet": "로컬 변경사항의 범위를 확인한 뒤 의도적으로 커밋하고 GitHub에 푸시해 초안 PR까지 만듭니다.",
  "$zipcode-search": "알고 있는 국내 주소로 공식 우편번호와 영문 주소를 조회합니다.",
  "$catchtable-sniper": "로그인된 Chrome 세션을 이용해 캐치테이블 예약 가능 시간을 확인하고 예약 시도를 돕습니다.",
  "$ktx-booking": "KTX·코레일 열차를 검색하고 좌석 확인, 예약, 변경, 취소를 돕습니다.",
  "$linear:linear": "Linear의 이슈·프로젝트·팀 업무 흐름을 조회하고 생성하거나 수정합니다.",
  "$lotto-results": "로또 당첨번호, 등수별 당첨금, 보유 번호의 당첨 여부를 확인합니다.",
  "$plugin-creator": "Codex 플러그인 폴더와 필수 설정 파일을 만들고 개발·재설치 흐름까지 구성합니다.",
  "$seoul-subway-arrival": "서울시 공식 실시간 데이터를 이용해 지하철 도착 예정 열차를 조회합니다.",
  "$srt-booking": "SRT 열차의 좌석을 검색하고 예약·취소·매진 시 재시도 계획을 돕습니다.",
  "$korean-stock-search": "개인 API 키 없이 국내 상장 종목 검색, KRX 기본정보, 일별 거래 현황을 조회합니다.",
  "$korean-character-count": "자기소개서와 입력 제한에 맞춰 한글 글자·줄·바이트 수를 정확하게 계산합니다.",
  "$korean-middle-korean": "현대 한국어 문장을 옛 조사·어미·한자 힌트를 사용한 중세국어풍 문장으로 바꿉니다.",
  "$visualize:visualize": "지도·차트·그래프·비교 도구·시뮬레이터처럼 직접 조작할 수 있는 시각화를 만듭니다.",
  "$gongsijiga-search": "국토교통부가 공시하는 필지별 개별공시지가를 지번 기준으로 조회합니다.",
  "$kakaotalk-mac": "Apple Silicon Mac에서 로컬 카카오톡 보관 자료를 검색합니다.",
  "$naver-blog-research": "별도 API 키 없이 네이버 블로그를 검색하고 본문을 읽거나 이미지를 내려받습니다.",
  "$spreadsheets:excel-live-control": "현재 열려 있는 Microsoft Excel 통합문서를 연결된 세션에서 직접 조작합니다.",
  "$hwp": "HWP·HWPX 문서를 읽고 구조화된 데이터 추출, 버전 비교, 양식 필드 추출, Markdown 변환을 수행합니다.",
  "$korean-slang-writing": "최근 한국어 유행어 후보를 참고해 재치 있으면서도 과하지 않은 문장을 작성합니다.",
  "$korean-spell-check": "한국어 맞춤법 검사 결과를 보수적으로 검토해 변경 중심의 교정안을 제공합니다.",
  "$pdf:pdf": "PDF를 읽고 만들며, 페이지 렌더링을 통해 표와 시각적 배치까지 검증합니다.",
  "$presentations:Presentations": "파워포인트 또는 구글 슬라이드 발표자료를 새로 만들거나 편집합니다.",
  "$rhwp-advanced": "HWP 문서 구조와 레이아웃을 분석하고 버전 비교, 썸네일 추출, 읽기 전용 해제를 수행합니다.",
  "$rhwp-edit": "HWP 문서의 글자 삽입·삭제·일괄 교체, 표 생성, 셀 내용 수정을 수행합니다.",
  "$spreadsheets:Spreadsheets": "Excel·CSV·TSV 등 독립형 스프레드시트 파일을 만들고 편집·분석·검증합니다.",
  "$template-creator:template-creator": "Word·PowerPoint·Excel 파일을 바탕으로 반복 사용 가능한 개인용 문서 템플릿 스킬을 만듭니다.",
  "$documents:documents": "Word 문서를 만들고 편집하며, 변경사항 표시와 페이지 렌더링을 통해 최종 배치까지 검증합니다.",
  "$hatch-pet": "캐릭터 이미지를 바탕으로 Codex 호환 애니메이션 펫을 만들고 검사·수정·패키징합니다.",
  "$korean-law-search": "국내 법령·조문·판례·해석례·자치법규를 검색합니다.",
  "$korean-patent-search": "KIPRIS Plus 공식 API로 국내 특허와 실용신안 공보를 키워드 또는 출원번호로 조회합니다.",
  "$daiso-product-search": "다이소 공식 검색·재고 화면을 이용해 매장과 상품을 찾고 특정 매장의 재고를 확인합니다.",
  "$openai-docs": "OpenAI 제품과 API, Codex 사용법, 최신 모델 선택을 공식 문서와 근거를 바탕으로 안내합니다.",
  "$kbo-results": "특정 날짜의 KBO 경기 일정과 결과, 점수를 조회합니다.",
  "$k-schoollunch-menu": "교육청과 학교 이름으로 국내 학교의 급식 식단을 조회합니다.",
  "$kakao-map": "카카오 장소 검색·주소 좌표 변환·자동차 길찾기를 개인 API 키 없이 이용합니다.",
  "$emergency-room-beds": "현재 위치 주변의 국내 응급실과 가용 병상 현황을 조회합니다.",
  "$express-bus-booking": "공식 경로를 통해 고속버스 시간표·좌석을 조회하고 예매 절차를 돕습니다.",
  "$foresttrip-vacancy": "숲나들e에서 자연휴양림 숙소와 야영장의 빈 객실·빈자리를 조회합니다.",
  "$intercity-bus-booking": "공식 경로를 통해 시외버스 시간표·요금·좌석을 조회하고 예매 절차를 돕습니다.",
  "$korean-transit-route": "주소 사이의 지하철·버스·도보 환승 경로와 예상 소요시간을 안내합니다.",
  "$subway-lost-property": "역명이나 물품명을 바탕으로 LOST112와 서울교통공사의 지하철 분실물 확인 절차를 안내합니다.",
  "$cheap-gas-nearby": "현재 위치를 기준으로 한국석유공사 유가정보를 활용해 가까운 저렴한 주유소를 찾습니다.",
  "$delivery-tracking": "운송장 번호로 CJ대한통운과 우체국 택배의 배송 현황을 조회합니다.",
  "$household-waste-info": "시·군·구별 생활쓰레기 배출 요일, 시간, 장소를 공식 공공데이터로 안내합니다.",
  "$parking-lot-search": "현재 위치 주변의 공영·공공 주차장을 공식 공공데이터로 검색합니다.",
  "$public-restroom-nearby": "현재 위치 주변의 공중화장실과 개방화장실을 전국 표준데이터로 검색합니다.",
  "$donation-place-search": "국내 지역과 분야를 기준으로 기부처 후보를 찾고 공식 확인 링크와 함께 추천합니다.",
  "$geeknews-search": "GeekNews 공개 피드에서 게시물을 조회하고 키워드로 검색합니다.",
  "$kakao-bar-nearby": "현재 위치 주변에서 영업 중인 술집을 찾아 메뉴·좌석·전화번호 정보를 확인합니다.",
  "$korean-scholarship-search": "한국장학재단·대학·재단·기업·공공기관의 장학금 공고를 찾고 금액과 지원 조건별로 분류합니다.",
  "$kosis-stats": "국가통계포털 KOSIS에서 인구·가구·물가·고용 등 국내 공식 통계표와 수치를 조회합니다.",
  "$court-auction-notice-search": "대법원경매정보에서 법원·매각기일·사건번호·지역·용도·가격 조건으로 부동산 경매 물건을 조회합니다.",
  "$lh-notice-search": "LH 청약센터의 임대·분양주택 공고를 유형과 대상 조건에 맞춰 검색합니다.",
  "$lck-analytics": "LCK 경기 결과·순위·밴픽 조합·패치 메타·팀 전력을 공식 경기 데이터로 분석합니다.",
};

function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  const results = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) results.push(...walk(fullPath));
    if (entry.isFile() && entry.name === "SKILL.md") results.push(fullPath);
  }
  return results;
}

function cleanYamlValue(value = "") {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([a-zA-Z_-]+):\s*(.*)$/);
    if (field) data[field[1]] = cleanYamlValue(field[2]);
  }
  return data;
}

function pluginPrefix(filePath) {
  const marker = `${path.sep}plugins${path.sep}cache${path.sep}`;
  const relative = filePath.split(marker)[1] ?? "";
  const segments = relative.split(path.sep);
  return segments[1] || "plugin";
}

function sourceFor(root, filePath) {
  if (root.kind === "k-skill") return { id: "k-skill", label: "K-스킬" };
  if (root.kind === "plugin") {
    const plugin = pluginPrefix(filePath);
    return { id: "plugin", label: `${plugin} 플러그인` };
  }
  if (filePath.includes(`${path.sep}.system${path.sep}`)) {
    return { id: "core", label: "Codex 기본" };
  }
  return { id: "personal", label: "개인 스킬" };
}

function categoryFor(name, description) {
  const text = `${name} ${description}`.toLowerCase();
  const groups = [
    ["날씨·생활", /weather|날씨|미세먼지|수위|쓰레기|화장실|주차장|따릉이|혼잡도|우편번호|러브버그/],
    ["쇼핑·제품", /shopping|product|상품|쇼핑|쿠팡|다이소|올리브영|마켓컬리|오늘의집|다나와|중고|번개장터|당근/],
    ["교통·여행", /flight|ticket|booking|transit|subway|bus|ktx|srt|항공|숙소|여행|버스|지하철|열차|교통|렌터카/],
    ["금융·기업", /stock|securities|dart|기업|사업자|증권|주식|연금|세금|광고|재무|공시|법인/],
    ["법률·행정", /law|court|legal|registry|patent|assembly|election|법률|법원|등기|특허|국회|선거|청약|조달|입찰|공시지가/],
    ["건강·안전", /health|drug|food safety|emergency|hospital|clinic|의약품|건강|병원|응급|식품|안전|장기요양/],
    ["문서·콘텐츠", /document|pdf|presentation|spreadsheet|excel|hwp|writing|spell|humanizer|문서|한글|맞춤법|글쓰기|슬라이드|스프레드시트|이미지/],
    ["개발·협업", /github|linear|notion|plugin|skill|browser|computer|openai|site|code|개발|플러그인|브라우저|자동화/],
    ["스포츠·문화", /sports|kbo|kbl|kleague|lck|cinema|performance|marathon|lotto|문화|공연|영화|마라톤|농구|야구|축구|로또|사주|이름/],
    ["리서치·데이터", /search|research|stats|report|news|blog|library|scholarship|조회|검색|통계|뉴스|리포트|도서|장학/],
  ];
  return groups.find(([, pattern]) => pattern.test(text))?.[0] ?? "기타";
}

function normalizeExample(line) {
  return line
    .replace(/^\s*[-*]\s+/, "")
    .replace(/^\d+[.)]\s+/, "")
    .replace(/^\*\*(.*?)\**:?\s*/, "$1 ")
    .replace(/^`|`$/g, "")
    .replace(/^["'“‘]|["'”’]$/g, "")
    .trim();
}

function extractExamples(markdown) {
  const sectionPattern = /^##+\s+(When to use|Examples?|Example requests?|사용 예시|예시|언제 사용|트리거)[^\n]*\r?\n([\s\S]*?)(?=^##+\s|\z)/gim;
  const candidates = [];
  for (const match of markdown.matchAll(sectionPattern)) {
    for (const line of match[2].split(/\r?\n/)) {
      if (!/^\s*(?:[-*]|\d+[.)])\s+/.test(line)) continue;
      const value = normalizeExample(line);
      if (value.length >= 7 && value.length <= 180 && !value.includes("http")) {
        candidates.push(value);
      }
    }
  }

  if (!candidates.length) {
    for (const match of markdown.matchAll(/^[ \t]*[-*][ \t]+["“]([^"”\r\n]{7,180})["”][ \t]*$/gm)) {
      candidates.push(match[1].trim());
    }
  }

  return [...new Set(candidates)].slice(0, 2);
}

function fallbackExamples(trigger, description) {
  const korean = /[가-힣]/.test(description);
  if (korean) {
    return [
      `${trigger} ${description.replace(/[.。]$/, "")} 필요한 조건이 있으면 먼저 물어봐줘.`,
      `${trigger} 이 스킬로 내가 원하는 결과를 얻을 수 있게 단계별로 도와줘.`,
    ];
  }
  return [
    `${trigger} Help me with this task: ${description.replace(/[.]$/, "")}. Ask for any missing details first.`,
    `${trigger} Use this skill and guide me through the task step by step.`,
  ];
}

function promptify(trigger, example) {
  const trimmed = example.trim();
  return trimmed.startsWith("$") ? trimmed : `${trigger} ${trimmed}`;
}

const byTrigger = new Map();

for (const root of roots) {
  const files = walk(root.path).sort();
  for (const filePath of files) {
    const markdown = fs.readFileSync(filePath, "utf8");
    const frontmatter = parseFrontmatter(markdown);
    if (!frontmatter.name || !frontmatter.description) continue;

    const pluginId = root.kind === "plugin" ? pluginPrefix(filePath) : null;
    if (pluginId && !installedPluginIds.has(pluginId)) continue;
    const prefix = pluginId ? `${pluginId}:` : "";
    const trigger = `$${prefix}${frontmatter.name}`;
    const source = sourceFor(root, filePath);
    const description = descriptionTranslations[trigger] || frontmatter.description;
    const extracted = [...(curatedExamples[trigger] || []), ...extractExamples(markdown)]
      .map((item) => promptify(trigger, item));
    const examples = [...extracted, ...fallbackExamples(trigger, description)]
      .filter((value, index, all) => all.indexOf(value) === index)
      .slice(0, 2);

    byTrigger.set(trigger.toLowerCase(), {
      name: frontmatter.name,
      trigger,
      description,
      category: categoryFor(frontmatter.name, description),
      source: source.id,
      sourceLabel: source.label,
      examples,
    });
  }
}

const skills = [...byTrigger.values()].sort((a, b) =>
  a.category.localeCompare(b.category, "ko") || a.name.localeCompare(b.name, "en"),
);

const generatedAt = new Date().toISOString();
const payload = { generatedAt, count: skills.length, skills };
const outputPath = path.resolve("skills.js");
fs.writeFileSync(outputPath, `window.SKILL_CATALOG = ${JSON.stringify(payload, null, 2)};\n`, "utf8");
console.log(`Wrote ${skills.length} skills to ${outputPath}`);
