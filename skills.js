window.SKILL_CATALOG = {
  "generatedAt": "2026-07-15T23:08:11.537Z",
  "count": 139,
  "skills": [
    {
      "name": "computer-use",
      "trigger": "$computer-use:computer-use",
      "description": "Windows 앱을 직접 조작해 화면 확인, 입력, 클릭 같은 작업을 수행합니다.",
      "category": "개발·협업",
      "source": "plugin",
      "sourceLabel": "computer-use 플러그인",
      "examples": [
        "$computer-use:computer-use 메모장을 열고 회의 메모를 보기 좋게 정리해줘",
        "$computer-use:computer-use 현재 열려 있는 앱에서 반복 작업을 자동화해줘"
      ]
    },
    {
      "name": "control-in-app-browser",
      "trigger": "$browser:control-in-app-browser",
      "description": "앱 내 브라우저에서 페이지를 열고 이동하며, 화면 상태 확인·클릭·입력·스크린샷·로컬 웹 테스트를 수행합니다.",
      "category": "개발·협업",
      "source": "plugin",
      "sourceLabel": "browser 플러그인",
      "examples": [
        "$browser:control-in-app-browser 브라우저에서 이 페이지를 열고 주요 내용을 확인해줘",
        "$browser:control-in-app-browser 웹페이지의 버튼과 입력란을 살펴보고 다음 단계를 안내해줘"
      ]
    },
    {
      "name": "gh-address-comments",
      "trigger": "$github:gh-address-comments",
      "description": "GitHub PR의 미해결 리뷰와 변경 요청을 확인하고, 선택한 피드백을 코드에 반영합니다.",
      "category": "개발·협업",
      "source": "plugin",
      "sourceLabel": "github 플러그인",
      "examples": [
        "$github:gh-address-comments 현재 PR의 리뷰 코멘트를 확인하고 반영해줘",
        "$github:gh-address-comments 미해결 리뷰 의견을 중요도순으로 정리한 뒤 수정해줘"
      ]
    },
    {
      "name": "gh-fix-ci",
      "trigger": "$github:gh-fix-ci",
      "description": "GitHub Actions에서 실패한 PR 검사를 분석하고 로그를 바탕으로 문제를 수정합니다.",
      "category": "개발·협업",
      "source": "plugin",
      "sourceLabel": "github 플러그인",
      "examples": [
        "$github:gh-fix-ci 현재 PR에서 실패한 GitHub Actions 원인을 찾아 고쳐줘",
        "$github:gh-fix-ci CI 로그를 확인하고 실패한 테스트를 수정해줘"
      ]
    },
    {
      "name": "github",
      "trigger": "$github:github",
      "description": "GitHub 저장소·PR·이슈의 맥락을 파악하고 현황 요약이나 작업 우선순위 정리를 돕습니다.",
      "category": "개발·협업",
      "source": "plugin",
      "sourceLabel": "github 플러그인",
      "examples": [
        "$github:github 이 GitHub 저장소의 구조와 최근 변경사항을 요약해줘",
        "$github:github 이슈와 PR을 살펴보고 지금 우선 처리할 일을 정리해줘"
      ]
    },
    {
      "name": "k-skill-cleaner",
      "trigger": "$k-skill-cleaner",
      "description": "설치된 K-스킬의 사용 현황과 트리거 수를 점검해 정리할 스킬을 추천합니다.",
      "category": "개발·협업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$k-skill-cleaner 설치된 K-스킬의 중복과 트리거 충돌을 점검해줘",
        "$k-skill-cleaner 사용하지 않는 스킬 후보를 찾아 정리 계획을 세워줘"
      ]
    },
    {
      "name": "k-skill-setup",
      "trigger": "$k-skill-setup",
      "description": "K-스킬 전체 묶음을 설치한 뒤 공통 환경을 설정·검증하고 선택적으로 업데이트 확인을 연결합니다.",
      "category": "개발·협업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$k-skill-setup 설치된 K-스킬을 처음 사용할 수 있도록 설정해줘",
        "$k-skill-setup K-스킬 환경과 필요한 자격 증명 상태를 점검해줘"
      ]
    },
    {
      "name": "kopis-performance-search",
      "trigger": "$kopis-performance-search",
      "description": "KOPIS 공연예술통합전산망 Open API를 k-skill-proxy 경유로 조회해 공연 목록·상세와 공연시설 정보를 찾는다. 조회 전용.",
      "category": "개발·협업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$kopis-performance-search 이번 달 서울 공연 KOPIS에서 찾아줘",
        "$kopis-performance-search 공연 ID PF132236 상세 보여줘"
      ]
    },
    {
      "name": "korean-holiday-calendar",
      "trigger": "$korean-holiday-calendar",
      "description": "한국천문연구원 특일 정보 API를 k-skill-proxy 경유로 호출해 공휴일·국경일·기념일·24절기·잡절을 조회한다. 조회 전용.",
      "category": "개발·협업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-holiday-calendar 2026년 8월 공휴일 알려줘",
        "$korean-holiday-calendar 오늘이 공휴일인지 확인해줘"
      ]
    },
    {
      "name": "kr-whois-lookup",
      "trigger": "$kr-whois-lookup",
      "description": "공공데이터포털 WHOIS 도메인/IP 정보 API를 k-skill-proxy 경유로 호출해 .kr/.한국 도메인, IP 주소, AS 번호의 공개 등록정보를 조회한다. 조회 전용.",
      "category": "개발·협업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$kr-whois-lookup .kr 도메인 WHOIS 조회해줘",
        "$kr-whois-lookup kisa.or.kr 등록기관과 만료일 확인해줘"
      ]
    },
    {
      "name": "kstartup-search",
      "trigger": "$kstartup-search",
      "description": "공공데이터포털 창업진흥원 K-Startup Open API(15125364)로 통합 공고 사업 정보·지원사업 공고·창업 콘텐츠·통계보고서를 k-skill-proxy 경유로 조회한다. 검색 전용.",
      "category": "개발·협업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$kstartup-search 이번 달 마감 예정인 청년 창업지원 공고 찾아줘",
        "$kstartup-search 서울 소재 모집 진행 중인 1인 창조기업 지원사업 알려줘"
      ]
    },
    {
      "name": "linear",
      "trigger": "$linear:linear",
      "description": "Linear의 이슈·프로젝트·팀 업무 흐름을 조회하고 생성하거나 수정합니다.",
      "category": "개발·협업",
      "source": "plugin",
      "sourceLabel": "linear 플러그인",
      "examples": [
        "$linear:linear Linear에서 내게 배정된 진행 중 이슈를 정리해줘",
        "$linear:linear 이 요구사항으로 Linear 이슈를 만들고 프로젝트에 연결해줘"
      ]
    },
    {
      "name": "naver-news-search",
      "trigger": "$naver-news-search",
      "description": "네이버 검색 Open API 뉴스 검색(news.json)을 k-skill-proxy 경유로 조회해 최신 뉴스 기사 제목·발행시각·링크·요약을 보수적으로 정리한다. 사용자는 별도 API 키 발급 없이 호출한다.",
      "category": "개발·협업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$naver-news-search 오늘 삼성전자 관련 뉴스 찾아줘",
        "$naver-news-search 최근 AI 규제 관련 기사 최신순으로 5개만"
      ]
    },
    {
      "name": "notion-meeting-intelligence",
      "trigger": "$notion:notion-meeting-intelligence",
      "description": "Notion 자료와 추가 조사를 바탕으로 회의 안건, 사전 자료, 참석자별 브리핑을 준비합니다.",
      "category": "개발·협업",
      "source": "plugin",
      "sourceLabel": "notion 플러그인",
      "examples": [
        "$notion:notion-meeting-intelligence Notion 자료를 바탕으로 내일 회의 브리핑을 만들어줘",
        "$notion:notion-meeting-intelligence 지난 회의록에서 미완료 액션 아이템을 찾아줘"
      ]
    },
    {
      "name": "notion-spec-to-implementation",
      "trigger": "$notion:notion-spec-to-implementation",
      "description": "Notion의 기획서나 기능 명세를 구현 계획, 작업 목록, 진행상황 관리 체계로 변환합니다.",
      "category": "개발·협업",
      "source": "plugin",
      "sourceLabel": "notion 플러그인",
      "examples": [
        "$notion:notion-spec-to-implementation 이 Notion 기획서를 구현 계획과 작업 목록으로 바꿔줘",
        "$notion:notion-spec-to-implementation Notion 스펙을 읽고 개발 순서와 완료 조건을 정리해줘"
      ]
    },
    {
      "name": "plugin-creator",
      "trigger": "$plugin-creator",
      "description": "Codex 플러그인 폴더와 필수 설정 파일을 만들고 개발·재설치 흐름까지 구성합니다.",
      "category": "개발·협업",
      "source": "core",
      "sourceLabel": "Codex 기본",
      "examples": [
        "$plugin-creator Codex용 새 플러그인 구조를 만들어줘",
        "$plugin-creator 이 기능을 제공하는 Codex 플러그인을 스캐폴딩해줘"
      ]
    },
    {
      "name": "s2b-notice-search",
      "trigger": "$s2b-notice-search",
      "description": "S2B 학교장터 공개 고객 공고/견적요청 목록을 브라우저 우선으로 조회하고 fixture HTML을 파싱해 공고 메타데이터를 정리한다.",
      "category": "개발·협업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$s2b-notice-search S2B 학교장터 공개 고객 공고/견적요청 목록을 브라우저 우선으로 조회하고 fixture HTML을 파싱해 공고 메타데이터를 정리한다 필요한 조건이 있으면 먼저 물어봐줘.",
        "$s2b-notice-search 이 스킬로 내가 원하는 결과를 얻을 수 있게 단계별로 도와줘."
      ]
    },
    {
      "name": "sites-building",
      "trigger": "$sites:sites-building",
      "description": "랜딩페이지, 포트폴리오, 대시보드, 포털, 업무 도구 등 완성도 높은 웹사이트를 만듭니다.",
      "category": "개발·협업",
      "source": "plugin",
      "sourceLabel": "sites 플러그인",
      "examples": [
        "$sites:sites-building 내 서비스 소개용 반응형 랜딩페이지를 만들어줘",
        "$sites:sites-building 검색과 필터가 있는 제품 카탈로그 웹사이트를 만들어줘"
      ]
    },
    {
      "name": "sites-hosting",
      "trigger": "$sites:sites-hosting",
      "description": "완성된 웹사이트를 배포하고 공개 주소와 호스팅 상태를 관리합니다.",
      "category": "개발·협업",
      "source": "plugin",
      "sourceLabel": "sites 플러그인",
      "examples": [
        "$sites:sites-hosting 완성된 웹사이트를 공개 URL로 배포해줘",
        "$sites:sites-hosting 현재 사이트 빌드를 검증하고 호스팅해줘"
      ]
    },
    {
      "name": "skill-creator",
      "trigger": "$skill-creator",
      "description": "전문 지식이나 반복 작업을 Codex에서 활용할 수 있도록 새 스킬을 설계하거나 기존 스킬을 개선합니다.",
      "category": "개발·협업",
      "source": "core",
      "sourceLabel": "Codex 기본",
      "examples": [
        "$skill-creator 이미지 편집 작업을 자동화하는 새 스킬을 만들어줘",
        "$skill-creator 이 반복 업무를 처리할 수 있는 스킬 구조와 사용 예시를 작성해줘"
      ]
    },
    {
      "name": "skill-installer",
      "trigger": "$skill-installer",
      "description": "추천 목록이나 GitHub 저장소에서 Codex 스킬을 찾아 설치합니다.",
      "category": "개발·협업",
      "source": "core",
      "sourceLabel": "Codex 기본",
      "examples": [
        "$skill-installer 설치할 수 있는 추천 스킬 목록을 보여줘",
        "$skill-installer 이 GitHub 저장소의 스킬을 Codex에 설치해줘"
      ]
    },
    {
      "name": "yebigun-training",
      "trigger": "$yebigun-training",
      "description": "사용자가 직접 로그인한 예비군 홈페이지(yebigun1.mil.kr) Chrome 세션을 재사용해 이번 훈련 일정/장소를 조회하고, 작년 이전 기록과 비교해 무엇이 달라졌는지 알려준다. 조회 전용이며 로그인이나 연기·보류 신청은 절대 자동화하지 않는다.",
      "category": "개발·협업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$yebigun-training 사용자가 직접 로그인한 예비군 홈페이지(yebigun1.mil.kr) Chrome 세션을 재사용해 이번 훈련 일정/장소를 조회하고, 작년 이전 기록과 비교해 무엇이 달라졌는지 알려준다. 조회 전용이며 로그인이나 연기·보류 신청은 절대 자동화하지 않는다 필요한 조건이 있으면 먼저 물어봐줘.",
        "$yebigun-training 이 스킬로 내가 원하는 결과를 얻을 수 있게 단계별로 도와줘."
      ]
    },
    {
      "name": "yeet",
      "trigger": "$github:yeet",
      "description": "로컬 변경사항의 범위를 확인한 뒤 의도적으로 커밋하고 GitHub에 푸시해 초안 PR까지 만듭니다.",
      "category": "개발·협업",
      "source": "plugin",
      "sourceLabel": "github 플러그인",
      "examples": [
        "$github:yeet 현재 변경사항을 검토해 커밋하고 GitHub에 올려줘",
        "$github:yeet 이 작업을 새 브랜치에 커밋하고 초안 PR을 만들어줘"
      ]
    },
    {
      "name": "emergency-room-beds",
      "trigger": "$emergency-room-beds",
      "description": "현재 위치 주변의 국내 응급실과 가용 병상 현황을 조회합니다.",
      "category": "건강·안전",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$emergency-room-beds 근처 응급실 찾아줘",
        "$emergency-room-beds 응급실 병상 상태 확인해줘"
      ]
    },
    {
      "name": "gangnamunni-clinic-search",
      "trigger": "$gangnamunni-clinic-search",
      "description": "강남언니 공개 검색 페이지에서 성형외과·피부과 병원 후보, 평점, 리뷰 수, 지원 언어, 공개 병원 링크를 조회한다.",
      "category": "건강·안전",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$gangnamunni-clinic-search 강남언니에서 강남 성형외과 찾아줘",
        "$gangnamunni-clinic-search 강남언니 병원 평점이랑 리뷰 수 봐줘"
      ]
    },
    {
      "name": "mfds-drug-safety",
      "trigger": "$mfds-drug-safety",
      "description": "식약처 공공 OpenAPI를 k-skill-proxy 경유로 조회하기 전에 증상·복용상황을 반드시 되묻는 인터뷰형 의약품 안전 체크 스킬.",
      "category": "건강·안전",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$mfds-drug-safety 이 약이랑 이 약 같이 먹어도 되니?",
        "$mfds-drug-safety 타이레놀 먹는 중인데 판콜 같이 먹어도 돼?"
      ]
    },
    {
      "name": "mfds-food-safety",
      "trigger": "$mfds-food-safety",
      "description": "식약처/식품안전나라 공개 표면을 k-skill-proxy 경유로 조회하기 전에 증상·섭취상황을 반드시 되묻는 인터뷰형 식품 안전 체크 스킬.",
      "category": "건강·안전",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$mfds-food-safety 이 음식 먹어도 괜찮니?\" → 건강기능식품 원료 인정현황 + 검사부적합 조회",
        "$mfds-food-safety 차전자피를 먹어도 되나?\" → 기능성 원료 인정현황에서 1일 섭취량·주의사항 확인"
      ]
    },
    {
      "name": "nhis-care-checkup-search",
      "trigger": "$nhis-care-checkup-search",
      "description": "국민건강보험공단 장기요양기관과 건강검진기관 검색 API를 k-skill-proxy 경유로 조회한다. 조회 전용.",
      "category": "건강·안전",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$nhis-care-checkup-search 서울 강남 장기요양기관 찾아줘",
        "$nhis-care-checkup-search 요양원 후보와 주소/전화번호 확인해줘"
      ]
    },
    {
      "name": "saju-fortune",
      "trigger": "$saju-fortune",
      "description": "사주팔자 정보를 인터뷰로 확인한 뒤 saju-fortune npm package를 사용해 연애운, 재물운, 직업운, 건강운, 한해 운세, 궁합을 대화형으로 풀이한다.",
      "category": "건강·안전",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$saju-fortune 올해 운세 어때?",
        "$saju-fortune 연애운/재물운/직업운/건강운 봐줘"
      ]
    },
    {
      "name": "express-bus-booking",
      "trigger": "$express-bus-booking",
      "description": "공식 경로를 통해 고속버스 시간표·좌석을 조회하고 예매 절차를 돕습니다.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$express-bus-booking The user asks for `고속버스 예매`, `고속버스 시간표`, `고속버스 예약`, `프리미엄 고속버스`, or `우등 고속버스`.",
        "$express-bus-booking The route is clearly a KOBUS 고속버스 route or the user names KOBUS/코버스/고속버스통합예매."
      ]
    },
    {
      "name": "flight-ticket-search",
      "trigger": "$flight-ticket-search",
      "description": "Google Flights 공개 검색 표면을 무료로 조회해 항공권 후보, 예약 검색 링크, 날짜/월/연도별 최저가·평균가 비교를 보수적으로 제공한다.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$flight-ticket-search 항공권 조회해줘",
        "$flight-ticket-search 인천에서 나리타 다음 달 최저가"
      ]
    },
    {
      "name": "foresttrip-vacancy",
      "trigger": "$foresttrip-vacancy",
      "description": "숲나들e에서 자연휴양림 숙소와 야영장의 빈 객실·빈자리를 조회합니다.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$foresttrip-vacancy 이번 주말 자연휴양림 빈 객실 있어?",
        "$foresttrip-vacancy 숲나들e 2026년 5월 4일 예약 가능한 곳 조회해줘"
      ]
    },
    {
      "name": "gongsijiga-search",
      "trigger": "$gongsijiga-search",
      "description": "국토교통부가 공시하는 필지별 개별공시지가를 지번 기준으로 조회합니다.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$gongsijiga-search 서울 강남구 역삼동 736 공시지가 알려줘",
        "$gongsijiga-search 전라남도 무안군 청계면 청천리 100번지 개별공시지가"
      ]
    },
    {
      "name": "intercity-bus-booking",
      "trigger": "$intercity-bus-booking",
      "description": "공식 경로를 통해 시외버스 시간표·요금·좌석을 조회하고 예매 절차를 돕습니다.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$intercity-bus-booking The user asks for `시외버스 예매`, `시외버스 시간표`, `시외버스 예약`, or a known 시외버스 route.",
        "$intercity-bus-booking The user names 티머니/Tmoney/시외버스 통합예매."
      ]
    },
    {
      "name": "korean-transit-route",
      "trigger": "$korean-transit-route",
      "description": "주소 사이의 지하철·버스·도보 환승 경로와 예상 소요시간을 안내합니다.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-transit-route 강남에서 잠실 지하철로 어떻게 가?",
        "$korean-transit-route 서울역 → 인천공항 대중교통 경로"
      ]
    },
    {
      "name": "ktx-booking",
      "trigger": "$ktx-booking",
      "description": "KTX·코레일 열차를 검색하고 좌석 확인, 예약, 변경, 취소를 돕습니다.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$ktx-booking 서울에서 부산 가는 KTX 찾아줘",
        "$ktx-booking 코레일 예약 확인해줘"
      ]
    },
    {
      "name": "localdata-business-status",
      "trigger": "$localdata-business-status",
      "description": "지방행정 인허가데이터(LOCALDATA)로 동네 사업장(식당·카페·숙박·약국·미용실·학원 등 인허가 업종 208종)의 영업/휴업/폐업 상태, 인허가일자(업력), 폐업일자, 업태, 주소를 조회한다. 상호+시군구로 검색하며 인증키 불필요.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$localdata-business-status 제주시 ○○호텔 지금 영업 중이야? 오래된 곳이야?\" — 사업자번호를 몰라도 상호+시군구로 조회",
        "$localdata-business-status 이 동네 가게 폐업했어?\", \"이 식당 인허가가 언제야(업력)?"
      ]
    },
    {
      "name": "myrealtrip-search",
      "trigger": "$myrealtrip-search",
      "description": "마이리얼트립 공식 Streamable HTTP MCP 서버로 항공권, 숙소, 투어/티켓/액티비티를 검색하고 상세·가격·예약 링크를 확인한다.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$myrealtrip-search 마이리얼트립에서 제주 항공권 찾아줘",
        "$myrealtrip-search 다음 주 오사카 가는 최저가 항공권 봐줘"
      ]
    },
    {
      "name": "nts-business-registration",
      "trigger": "$nts-business-registration",
      "description": "국세청 사업자등록정보 진위확인 및 사업자등록 상태조회를 공공데이터포털 API(k-skill-proxy 경유)로 수행한다.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$nts-business-registration 이 사업자등록번호가 계속사업자인지 확인해줘",
        "$nts-business-registration 사업자등록번호 상태조회해줘"
      ]
    },
    {
      "name": "real-estate-search",
      "trigger": "$real-estate-search",
      "description": "국토교통부 공공데이터를 바탕으로 국내 아파트·오피스텔·빌라·단독주택의 실거래가와 전월세를 조회합니다.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$real-estate-search 잠실 리센츠 2024년 매매 실거래가 찾아줘",
        "$real-estate-search 마포구 아파트 전세 실거래가 보여줘"
      ]
    },
    {
      "name": "seoul-subway-arrival",
      "trigger": "$seoul-subway-arrival",
      "description": "서울시 공식 실시간 데이터를 이용해 지하철 도착 예정 열차를 조회합니다.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$seoul-subway-arrival 강남역 지금 몇 분 뒤 도착해?",
        "$seoul-subway-arrival 서울역 1호선 도착 정보 보여줘"
      ]
    },
    {
      "name": "srt-booking",
      "trigger": "$srt-booking",
      "description": "SRT 열차의 좌석을 검색하고 예약·취소·매진 시 재시도 계획을 돕습니다.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$srt-booking 수서에서 부산 가는 SRT 찾아줘",
        "$srt-booking 내일 오전 SRT 빈자리 있으면 잡아줘"
      ]
    },
    {
      "name": "subway-lost-property",
      "trigger": "$subway-lost-property",
      "description": "역명이나 물품명을 바탕으로 LOST112와 서울교통공사의 지하철 분실물 확인 절차를 안내합니다.",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$subway-lost-property 강남역에서 지갑 잃어버렸는데 어디서 찾아?",
        "$subway-lost-property 2호선 지하철 분실물 조회 방법 알려줘"
      ]
    },
    {
      "name": "ticket-availability",
      "trigger": "$ticket-availability",
      "description": "YES24 / 인터파크 공연의 공개 일정 + 등급별 잔여석을 단일 HTTP 호출로 조회 (조회 전용, 예매·결제 없음).",
      "category": "교통·여행",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$ticket-availability 오늘 인터파크 ○○ 공연 잔여석 있어?",
        "$ticket-availability YES24 콘서트 ID 58026 일정 알려줘"
      ]
    },
    {
      "name": "biz-health-check",
      "trigger": "$biz-health-check",
      "description": "사업자등록번호 하나로 \"이 사업자, 실제 문제 없나\"를 확인한다 — 국세청 사업자등록 상태·국민연금 가입 사업장·국세 체납 명단·금융위 법인개요·조달청 부정당제재·지방행정 인허가 영업상태를 무료 공공 데이터로 교차 조회해 사실만 병렬하는 실사 리포트(점수·등급·위험 판정 없음).",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$biz-health-check 이 사업자(거래처/의뢰인) 실제 문제 없는지 한 번에 확인해줘",
        "$biz-health-check ○○○-○○-○○○○○ 살아있는 회사야? 직원은 좀 있고, 체납·입찰 제재 이력은 없어?"
      ]
    },
    {
      "name": "corporate-registration-consulting",
      "trigger": "$corporate-registration-consulting",
      "description": "법인등기소/인터넷등기소 상업등기 신청을 처음 하는 사용자를 위해 일반 영리 주식회사 발기설립 절차, 정관·첨부서류 실제 HWP 양식 작성, 등록면허세·과밀억제권역 중과 체크, rhwp 기반 순차 검토 흐름을 참고용으로 안내한다.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$corporate-registration-consulting 주식회사 법인 설립등기 처음 하는데 전체 절차 알려줘",
        "$corporate-registration-consulting 법인명, 이사, 주소를 넣어 정관과 첨부서류 초안을 만들어줘"
      ]
    },
    {
      "name": "daishin-report-search",
      "trigger": "$daishin-report-search",
      "description": "대신증권 리포트 GitHub Pages 미러에서 최신 HTML 리포트 목록과 원문/설명 페이지를 조회한다.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$daishin-report-search 대신증권 최신 리포트 보여줘",
        "$daishin-report-search 대신증권 반도체 리포트 찾아줘"
      ]
    },
    {
      "name": "fsc-corporate-info",
      "trigger": "$fsc-corporate-info",
      "description": "금융위원회 기업기본정보(법인 개요)를 공공데이터포털 API(k-skill-proxy 경유)로 조회한다. 법인명으로 대표자·설립일·업종 등 법인 개요를 확인하고, 응답에 사업자번호가 있으면 입력 번호와 교차검증한다.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$fsc-corporate-info 이 법인 대표자·설립일·업종 개요 확인해줘",
        "$fsc-corporate-info 법인명으로 기업 기본정보 조회해줘"
      ]
    },
    {
      "name": "g2b-sanctioned-supplier",
      "trigger": "$g2b-sanctioned-supplier",
      "description": "조달청 나라장터 부정당제재업체정보를 공공데이터포털 API(k-skill-proxy 경유)로 조회한다. 사업자등록번호 정확 일치로 조회시점 현재 유효한 입찰참가자격 제한(부정당제재)의 기간·제재기관·근거법률을 확인한다.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$g2b-sanctioned-supplier 이 회사 입찰 제재(부정당제재) 이력 있어?",
        "$g2b-sanctioned-supplier 거래/계약 전에 부정당업자 제재 여부 확인해줘"
      ]
    },
    {
      "name": "iros-registry-automation",
      "trigger": "$iros-registry-automation",
      "description": "인터넷등기소(IROS)에서 법인/부동산 등기부등본(등기사항증명서) 발급을 준비하고, 사용자가 직접 로그인·결제한 브라우저 흐름 안에서 장바구니·열람·저장을 안전하게 보조한다.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$iros-registry-automation 인터넷등기소(IROS)에서 법인/부동산 등기부등본(등기사항증명서) 발급을 준비하고, 사용자가 직접 로그인·결제한 브라우저 흐름 안에서 장바구니·열람·저장을 안전하게 보조한다 필요한 조건이 있으면 먼저 물어봐줘.",
        "$iros-registry-automation 이 스킬로 내가 원하는 결과를 얻을 수 있게 단계별로 도와줘."
      ]
    },
    {
      "name": "jobkorea-talent-search",
      "trigger": "$jobkorea-talent-search",
      "description": "잡코리아 기업회원 로그인 세션으로 유료 열람 전 마스킹된 인재 이력서를 검색·비교해 채용 검토용 shortlist를 만듭니다.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$jobkorea-talent-search 잡코리아 기업회원 로그인 세션으로 유료 열람 전 마스킹된 인재 이력서를 검색·비교해 채용 검토용 shortlist를 만듭니다 필요한 조건이 있으면 먼저 물어봐줘.",
        "$jobkorea-talent-search 이 스킬로 내가 원하는 결과를 얻을 수 있게 단계별로 도와줘."
      ]
    },
    {
      "name": "k-dart",
      "trigger": "$k-dart",
      "description": "금융감독원 전자공시시스템(DART) OpenAPI로 공시검색, 기업개황, 재무제표, 주요사항보고서를 조회한다. 사용자의 API_K_DART 환경변수를 직접 사용한다.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$k-dart 삼성전자 최근 공시 보여줘",
        "$k-dart 카카오 기업개황 알려줘"
      ]
    },
    {
      "name": "korean-jangbu-for",
      "trigger": "$korean-jangbu-for",
      "description": "kimlawtech/korean-jangbu-for (Apache-2.0) 업스트림을 중심으로 한국 스타트업·1인 법인·프리랜서·개인사업자 장부 자동화와 사업자 세무 자료 정리, 원본 데이터 가져오기, 계정과목 태깅, 세무사 전달 CSV, 경영 리포트 생성을 안내하는 thin wrapper 스킬.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-jangbu-for 사업자 장부 자동화해줘",
        "$korean-jangbu-for 카드 명세서 PDF를 장부로 바꿔줘"
      ]
    },
    {
      "name": "korean-scholarship-search",
      "trigger": "$korean-scholarship-search",
      "description": "한국장학재단·대학·재단·기업·공공기관의 장학금 공고를 찾고 금액과 지원 조건별로 분류합니다.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-scholarship-search 한국 장학금 전부 찾아줘",
        "$korean-scholarship-search 서울대 학부생이 지원 가능한 재단 장학금 찾아줘"
      ]
    },
    {
      "name": "korean-stock-search",
      "trigger": "$korean-stock-search",
      "description": "개인 API 키 없이 국내 상장 종목 검색, KRX 기본정보, 일별 거래 현황을 조회합니다.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-stock-search 삼성전자 종목코드랑 시장구분 찾아줘",
        "$korean-stock-search 005930 기본정보 보여줘"
      ]
    },
    {
      "name": "national-pension-workplace",
      "trigger": "$national-pension-workplace",
      "description": "국민연금공단 국민연금 가입 사업장 내역을 공공데이터포털 API(k-skill-proxy 경유)로 조회한다. 사업장명으로 가입자수·당월 고지금액·월별 취득/상실 추이를 확인해 그 회사의 직원 규모와 변화를 본다.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$national-pension-workplace ○○ 회사 직원 규모가 얼마나 돼? 국민연금 가입자수로 보자",
        "$national-pension-workplace 이 사업장 당월 국민연금 고지금액이 얼마야?"
      ]
    },
    {
      "name": "naver-ad-performance",
      "trigger": "$naver-ad-performance",
      "description": "네이버 검색광고(키워드광고)의 노출수·클릭수·광고비·CTR·CPC·전환수를 조회한다. 캠페인/광고그룹/키워드 목록, 기간별 성과, 연관키워드·월간 조회수 도구 포함. 읽기 전용, 로컬 실행 전용.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$naver-ad-performance 네이버 광고 노출수/클릭수/광고비/CTR 보여줘",
        "$naver-ad-performance 이번달 캠페인 성과 어때"
      ]
    },
    {
      "name": "nts-tax-delinquency",
      "trigger": "$nts-tax-delinquency",
      "description": "국세청 고액·상습체납자 명단공개를 nts.go.kr 공개 검색으로 조회한다. 상호·법인명으로 법인 명단과 개인 명단을 대조해 공개된 체납 사실(총 체납액·세목·체납요지 등)을 나열한다. 인증키 불필요.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$nts-tax-delinquency 이 회사(거래처/의뢰인) 국세 체납 명단공개에 올라 있어?",
        "$nts-tax-delinquency 상호로 고액·상습체납자 명단 대조해줘"
      ]
    },
    {
      "name": "popbill",
      "trigger": "$popbill",
      "description": "팝빌 전자세금계산서·전자명세서·현금영수증·문자·카카오톡·팩스·휴폐업/기업정보·계좌조회·홈택스 수집을 테스트/운영 환경에서 안전하게 호출한다.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$popbill 팝빌 전자세금계산서·전자명세서·현금영수증·문자·카카오톡·팩스·휴폐업/기업정보·계좌조회·홈택스 수집을 테스트/운영 환경에서 안전하게 호출한다 필요한 조건이 있으면 먼저 물어봐줘.",
        "$popbill 이 스킬로 내가 원하는 결과를 얻을 수 있게 단계별로 도와줘."
      ]
    },
    {
      "name": "saramin-talent-search",
      "trigger": "$saramin-talent-search",
      "description": "사람인 기업회원 인재풀 로그인 세션에서 마스킹된 후보 정보를 검색·비교해 유료 열람 전 shortlist를 만듭니다.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$saramin-talent-search 사람인 기업회원 인재풀 로그인 세션에서 마스킹된 후보 정보를 검색·비교해 유료 열람 전 shortlist를 만듭니다 필요한 조건이 있으면 먼저 물어봐줘.",
        "$saramin-talent-search 이 스킬로 내가 원하는 결과를 얻을 수 있게 단계별로 도와줘."
      ]
    },
    {
      "name": "toss-securities",
      "trigger": "$toss-securities",
      "description": "토스증권 조회형 질문을 공식 Open API(OAuth2)로 우선 처리하고, 공식 credentials가 없으면 tossinvest-cli의 tossctl을 fallback으로 써서 계좌, 보유주식, 시세/종목/시장정보, 주문조회를 안전한 read-only 흐름으로 조회한다.",
      "category": "금융·기업",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$toss-securities 토스증권 삼성전자 현재가 확인해줘",
        "$toss-securities 내 보유 주식 보여줘"
      ]
    },
    {
      "name": "catchtable-sniper",
      "trigger": "$catchtable-sniper",
      "description": "로그인된 Chrome 세션을 이용해 캐치테이블 예약 가능 시간을 확인하고 예약 시도를 돕습니다.",
      "category": "기타",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$catchtable-sniper 이번 주 토요일 저녁 캐치테이블 예약 가능한 시간을 찾아줘",
        "$catchtable-sniper 원하는 식당의 취소 자리를 모니터링하도록 도와줘"
      ]
    },
    {
      "name": "cheap-gas-nearby",
      "trigger": "$cheap-gas-nearby",
      "description": "현재 위치를 기준으로 한국석유공사 유가정보를 활용해 가까운 저렴한 주유소를 찾습니다.",
      "category": "기타",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$cheap-gas-nearby 근처 가장 싼 주유소 찾아줘",
        "$cheap-gas-nearby 서울역 근처 휘발유 제일 싼 데 어디야?"
      ]
    },
    {
      "name": "hola-poke-yeoksam",
      "trigger": "$hola-poke-yeoksam",
      "description": "올라포케 역삼점의 메뉴·매장 정보·이벤트 참여 흐름을 remote MCP 서버 기준으로 안내한다.",
      "category": "기타",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$hola-poke-yeoksam 올라포케 메뉴 뭐 있어?",
        "$hola-poke-yeoksam 역삼 포케 추천해줘"
      ]
    },
    {
      "name": "kakao-bar-nearby",
      "trigger": "$kakao-bar-nearby",
      "description": "현재 위치 주변에서 영업 중인 술집을 찾아 메뉴·좌석·전화번호 정보를 확인합니다.",
      "category": "기타",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$kakao-bar-nearby 서울역 근처 술집 찾아줘",
        "$kakao-bar-nearby 강남에서 지금 영업중인 와인바 뭐 있어?"
      ]
    },
    {
      "name": "korean-middle-korean",
      "trigger": "$korean-middle-korean",
      "description": "현대 한국어 문장을 옛 조사·어미·한자 힌트를 사용한 중세국어풍 문장으로 바꿉니다.",
      "category": "기타",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-middle-korean 이 문장을 한국 중세 국어로 바꿔줘",
        "$korean-middle-korean 훈민정음 느낌 나는 밈 문장으로 변환해줘"
      ]
    },
    {
      "name": "visualize",
      "trigger": "$visualize:visualize",
      "description": "지도·차트·그래프·비교 도구·시뮬레이터처럼 직접 조작할 수 있는 시각화를 만듭니다.",
      "category": "기타",
      "source": "plugin",
      "sourceLabel": "visualize 플러그인",
      "examples": [
        "$visualize:visualize 이 데이터를 한눈에 비교할 수 있는 인터랙티브 차트로 만들어줘",
        "$visualize:visualize 복잡한 업무 흐름을 이해하기 쉬운 시각화로 보여줘"
      ]
    },
    {
      "name": "fine-dust-location",
      "trigger": "$fine-dust-location",
      "description": "에어코리아 기반 미세먼지/초미세먼지를 지역명 또는 위치 힌트로 조회한다. 기본 경로는 k-skill-proxy의 report endpoint다.",
      "category": "날씨·생활",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$fine-dust-location 지금 내 위치 미세먼지 어때?",
        "$fine-dust-location 강남 쪽 초미세먼지 수치 알려줘"
      ]
    },
    {
      "name": "han-river-water-level",
      "trigger": "$han-river-water-level",
      "description": "한강홍수통제소 기반 현재 수위/유량을 관측소명 또는 관측소코드로 조회한다. 기본 경로는 k-skill-proxy의 han-river water-level endpoint다.",
      "category": "날씨·생활",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$han-river-water-level 한강대교 지금 수위 어때?",
        "$han-river-water-level 잠수교 유량 알려줘"
      ]
    },
    {
      "name": "household-waste-info",
      "trigger": "$household-waste-info",
      "description": "시·군·구별 생활쓰레기 배출 요일, 시간, 장소를 공식 공공데이터로 안내합니다.",
      "category": "날씨·생활",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$household-waste-info 강남구 쓰레기 배출 요일 알려줘",
        "$household-waste-info 우리 동네 음식물쓰레기 언제 버려?"
      ]
    },
    {
      "name": "korea-weather",
      "trigger": "$korea-weather",
      "description": "한국 날씨를 기상청 단기예보 조회서비스와 프록시 경유로 조회해 요약한다.",
      "category": "날씨·생활",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korea-weather 서울 시청 근처 지금 날씨 어때?",
        "$korea-weather 부산 날씨 알려줘"
      ]
    },
    {
      "name": "lovebug-report",
      "trigger": "$lovebug-report",
      "description": "러브버그.com 공개 지도 표면으로 수도권 시·구별 러브버그 출몰 지수·동네별 제보 현황을 조회하고, 사용자가 제공한 현재 좌표로 익명 러브버그 제보를 제출한다.",
      "category": "날씨·생활",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$lovebug-report 우리 동네 러브버그 많아?",
        "$lovebug-report 중랑구 러브버그 현황 알려줘"
      ]
    },
    {
      "name": "parking-lot-search",
      "trigger": "$parking-lot-search",
      "description": "현재 위치 주변의 공영·공공 주차장을 공식 공공데이터로 검색합니다.",
      "category": "날씨·생활",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$parking-lot-search 근처 주차장 찾아줘",
        "$parking-lot-search 광화문 주변 공영주차장 어디 있어?"
      ]
    },
    {
      "name": "public-restroom-nearby",
      "trigger": "$public-restroom-nearby",
      "description": "현재 위치 주변의 공중화장실과 개방화장실을 전국 표준데이터로 검색합니다.",
      "category": "날씨·생활",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$public-restroom-nearby 근처 화장실 찾아줘",
        "$public-restroom-nearby 서울역 근처 공중화장실 있어?"
      ]
    },
    {
      "name": "seoul-bike",
      "trigger": "$seoul-bike",
      "description": "서울 따릉이 실시간 대여소의 대여 가능 자전거와 빈 거치대를 좌표 주변 또는 대여소 이름으로 조회한다.",
      "category": "날씨·생활",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$seoul-bike 지금 여기서 따릉이 빌릴 수 있어?",
        "$seoul-bike 광화문 근처 빈 거치대 있어?"
      ]
    },
    {
      "name": "seoul-density",
      "trigger": "$seoul-density",
      "description": "서울 주요 121개 핫스팟 장소의 실시간 혼잡도와 인구 현황을 조회한다. 지금 강남역이 얼마나 붐비는지, 홍대 인파가 얼마나 되는지 물어볼 때 사용한다.",
      "category": "날씨·생활",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$seoul-density 지금 강남역 얼마나 붐벼?",
        "$seoul-density 홍대 지금 인파 어때?"
      ]
    },
    {
      "name": "zipcode-search",
      "trigger": "$zipcode-search",
      "description": "알고 있는 국내 주소로 공식 우편번호와 영문 주소를 조회합니다.",
      "category": "날씨·생활",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$zipcode-search 이 주소 우편번호랑 영문 주소 같이 알려줘",
        "$zipcode-search 서울특별시 강남구 테헤란로 123 영문 주소로 바꿔줘"
      ]
    },
    {
      "name": "delivery-tracking",
      "trigger": "$delivery-tracking",
      "description": "운송장 번호로 CJ대한통운과 우체국 택배의 배송 현황을 조회합니다.",
      "category": "리서치·데이터",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$delivery-tracking CJ대한통운 송장 조회해줘",
        "$delivery-tracking 우체국 택배 지금 어디야"
      ]
    },
    {
      "name": "donation-place-search",
      "trigger": "$donation-place-search",
      "description": "국내 지역과 분야를 기준으로 기부처 후보를 찾고 공식 확인 링크와 함께 추천합니다.",
      "category": "리서치·데이터",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$donation-place-search 기부처 조회해줘",
        "$donation-place-search 서울 마포구에서 동물보호 기부할 만한 곳 추천해줘"
      ]
    },
    {
      "name": "geeknews-search",
      "trigger": "$geeknews-search",
      "description": "GeekNews 공개 피드에서 게시물을 조회하고 키워드로 검색합니다.",
      "category": "리서치·데이터",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$geeknews-search 긱뉴스 오늘 뭐 올라왔어?",
        "$geeknews-search 긱뉴스에서 Claude 관련 글 찾아줘"
      ]
    },
    {
      "name": "hipass-receipt",
      "trigger": "$hipass-receipt",
      "description": "공식 하이패스 홈페이지에서 사용자가 직접 로그인한 Chrome 세션을 재사용해 사용내역 조회와 영수증 팝업 진입을 돕는다.",
      "category": "리서치·데이터",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$hipass-receipt 공식 하이패스 홈페이지에서 사용자가 직접 로그인한 Chrome 세션을 재사용해 사용내역 조회와 영수증 팝업 진입을 돕는다 필요한 조건이 있으면 먼저 물어봐줘.",
        "$hipass-receipt 이 스킬로 내가 원하는 결과를 얻을 수 있게 단계별로 도와줘."
      ]
    },
    {
      "name": "job-posting-match",
      "trigger": "$job-posting-match",
      "description": "한국 구직자의 이력서·경력요약과 희망조건을 바탕으로 잡코리아·사람인 공개 채용공고를 검색하고 적합도와 지원 전략을 정리합니다.",
      "category": "리서치·데이터",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$job-posting-match 사용자가 “내 이력서에 맞는 공고를 찾아줘”, “지원할 만한 잡코리아/사람인 공고를 추천해줘”라고 요청한다.",
        "$job-posting-match 이력서/경력기술서/자기소개서 요약에서 직무·스킬·산업 키워드를 뽑아 공개 채용공고를 검색해야 한다."
      ]
    },
    {
      "name": "joseon-sillok-search",
      "trigger": "$joseon-sillok-search",
      "description": "조선왕조실록 공식 사이트에서 키워드로 기록을 찾고 왕과 연도를 기준으로 범위를 좁혀 검색합니다.",
      "category": "리서치·데이터",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$joseon-sillok-search 조선왕조실록에서 훈민정음 찾아줘",
        "$joseon-sillok-search 세종 때 실록에서 측우기 관련 기사 검색해줘"
      ]
    },
    {
      "name": "kakao-map",
      "trigger": "$kakao-map",
      "description": "카카오 장소 검색·주소 좌표 변환·자동차 길찾기를 개인 API 키 없이 이용합니다.",
      "category": "리서치·데이터",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$kakao-map 강남역 근처 스타벅스 찾아줘\" → keyword 검색 (x,y 중심)",
        "$kakao-map 역삼동 카페 카테고리로 보여줘\" → category 검색 (FD6/CE7 등)"
      ]
    },
    {
      "name": "kakaotalk-mac",
      "trigger": "$kakaotalk-mac",
      "description": "Apple Silicon Mac에서 로컬 카카오톡 보관 자료를 검색합니다.",
      "category": "리서치·데이터",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$kakaotalk-mac 카카오톡에서 특정 키워드 검색해줘",
        "$kakaotalk-mac 카톡에서 지난 회의/계약/약속 이야기 찾아줘"
      ]
    },
    {
      "name": "kosis-stats",
      "trigger": "$kosis-stats",
      "description": "국가통계포털 KOSIS에서 인구·가구·물가·고용 등 국내 공식 통계표와 수치를 조회합니다.",
      "category": "리서치·데이터",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$kosis-stats 1인 가구 비율 통계 찾아줘",
        "$kosis-stats KOSIS에서 고령인구 비율 시도별 데이터 가져와"
      ]
    },
    {
      "name": "library-book-search",
      "trigger": "$library-book-search",
      "description": "국내 공공도서관의 도서 정보와 소장 여부를 검색합니다.",
      "category": "리서치·데이터",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$library-book-search 역사 관련 책 도서관 정보나루에서 찾아줘",
        "$library-book-search 이 ISBN 소장한 서울 도서관 찾아줘"
      ]
    },
    {
      "name": "documents",
      "trigger": "$documents:documents",
      "description": "Word 문서를 만들고 편집하며, 변경사항 표시와 페이지 렌더링을 통해 최종 배치까지 검증합니다.",
      "category": "문서·콘텐츠",
      "source": "plugin",
      "sourceLabel": "documents 플러그인",
      "examples": [
        "$documents:documents 첨부한 Word 문서를 읽고 핵심 내용을 정리해 새 문서로 만들어줘",
        "$documents:documents 이 계약서 초안을 수정하고 변경사항을 표시해줘"
      ]
    },
    {
      "name": "excel-live-control",
      "trigger": "$spreadsheets:excel-live-control",
      "description": "현재 열려 있는 Microsoft Excel 통합문서를 연결된 세션에서 직접 조작합니다.",
      "category": "문서·콘텐츠",
      "source": "plugin",
      "sourceLabel": "spreadsheets 플러그인",
      "examples": [
        "$spreadsheets:excel-live-control 지금 열려 있는 엑셀에서 중복 행을 찾아 정리해줘",
        "$spreadsheets:excel-live-control 현재 통합문서에 요약 시트와 피벗테이블을 만들어줘"
      ]
    },
    {
      "name": "hatch-pet",
      "trigger": "$hatch-pet",
      "description": "캐릭터 이미지를 바탕으로 Codex 호환 애니메이션 펫을 만들고 검사·수정·패키징합니다.",
      "category": "문서·콘텐츠",
      "source": "personal",
      "sourceLabel": "개인 스킬",
      "examples": [
        "$hatch-pet 이 Codex 펫 프로젝트를 검사하고 문제가 있으면 고쳐줘",
        "$hatch-pet 새 펫을 만들고 패키징 전에 시각적으로 검증해줘"
      ]
    },
    {
      "name": "hwp",
      "trigger": "$hwp",
      "description": "HWP·HWPX 문서를 읽고 구조화된 데이터 추출, 버전 비교, 양식 필드 추출, Markdown 변환을 수행합니다.",
      "category": "문서·콘텐츠",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$hwp 이 HWP 파일을 Markdown으로 바꿔줘",
        "$hwp 공문서를 JSON 구조로 뽑아서 AI가 읽게 해줘"
      ]
    },
    {
      "name": "imagegen",
      "trigger": "$imagegen",
      "description": "사진·일러스트·텍스처·목업처럼 비트맵 형태의 새 이미지를 만들거나 기존 이미지를 편집합니다.",
      "category": "문서·콘텐츠",
      "source": "core",
      "sourceLabel": "Codex 기본",
      "examples": [
        "$imagegen 따뜻한 색감의 여행 서비스 메인 이미지를 만들어줘",
        "$imagegen 첨부한 이미지를 참고해 같은 분위기의 새 이미지를 만들어줘"
      ]
    },
    {
      "name": "korean-character-count",
      "trigger": "$korean-character-count",
      "description": "자기소개서와 입력 제한에 맞춰 한글 글자·줄·바이트 수를 정확하게 계산합니다.",
      "category": "문서·콘텐츠",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-character-count 이 자기소개서 1000자 넘는지 정확히 세줘",
        "$korean-character-count 이 텍스트를 UTF-8 byte 기준으로 계산해줘"
      ]
    },
    {
      "name": "korean-humanizer",
      "trigger": "$korean-humanizer",
      "description": "AI가 쓴 티가 나는 한국어 글을 자연스러운 사람 글로 고친다. 번역체, AI 상투어, 과도한 명사화·피동, 3의 법칙, 과장된 의의 부여, 마무리 상투구, 챗봇 잔재, 줄표·곡선따옴표 같은 한국어 특유의 AI 흔적을 심각도(S1/S2/S3)로 분류해 잡아내고 의미는 보존하면서 다시 쓴다. 목표 글자수를 함께 주면(예: \"1000자로\", length=1000) 그 분량에 맞춰 늘리거나 줄인다. \"AI 티 안 나게\", \"사람이 쓴 것처럼\", \"자연스럽게 다듬어줘\", \"번역체 고쳐줘\", \"어색한 거 고쳐줘\", \"N자로 맞춰서\" 같은 요청에 사용.",
      "category": "문서·콘텐츠",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-humanizer 이 글 AI 티 안 나게 고쳐줘 / 사람이 쓴 것처럼 바꿔줘",
        "$korean-humanizer AI가 쓴 티가 나는 한국어 글을 자연스러운 사람 글로 고친다. 번역체, AI 상투어, 과도한 명사화·피동, 3의 법칙, 과장된 의의 부여, 마무리 상투구, 챗봇 잔재, 줄표·곡선따옴표 같은 한국어 특유의 AI 흔적을 심각도(S1/S2/S3)로 분류해 잡아내고 의미는 보존하면서 다시 쓴다. 목표 글자수를 함께 주면(예: \"1000자로\", length=1000) 그 분량에 맞춰 늘리거나 줄인다. \"AI 티 안 나게\", \"사람이 쓴 것처럼\", \"자연스럽게 다듬어줘\", \"번역체 고쳐줘\", \"어색한 거 고쳐줘\", \"N자로 맞춰서\" 같은 요청에 사용 필요한 조건이 있으면 먼저 물어봐줘."
      ]
    },
    {
      "name": "korean-slang-writing",
      "trigger": "$korean-slang-writing",
      "description": "최근 한국어 유행어 후보를 참고해 재치 있으면서도 과하지 않은 문장을 작성합니다.",
      "category": "문서·콘텐츠",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-slang-writing SNS 홍보 글 유행어 섞어서 써줘",
        "$korean-slang-writing 댓글을 요즘 말투로 바꿔줘"
      ]
    },
    {
      "name": "korean-spell-check",
      "trigger": "$korean-spell-check",
      "description": "한국어 맞춤법 검사 결과를 보수적으로 검토해 변경 중심의 교정안을 제공합니다.",
      "category": "문서·콘텐츠",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-spell-check 이 한국어 문장 맞춤법 검사해줘",
        "$korean-spell-check README 한국어 문장 최종 검수해줘"
      ]
    },
    {
      "name": "naver-blog-research",
      "trigger": "$naver-blog-research",
      "description": "별도 API 키 없이 네이버 블로그를 검색하고 본문을 읽거나 이미지를 내려받습니다.",
      "category": "문서·콘텐츠",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$naver-blog-research 네이버 블로그에서 결혼식 체크리스트 검색해줘",
        "$naver-blog-research 네이버 블로그 리서치 해줘"
      ]
    },
    {
      "name": "notion-knowledge-capture",
      "trigger": "$notion:notion-knowledge-capture",
      "description": "대화와 결정사항을 위키·사용법·FAQ 같은 구조화된 Notion 문서로 정리합니다.",
      "category": "문서·콘텐츠",
      "source": "plugin",
      "sourceLabel": "notion 플러그인",
      "examples": [
        "$notion:notion-knowledge-capture 이 대화의 결정사항을 Notion 문서로 정리해줘",
        "$notion:notion-knowledge-capture 아이디어와 다음 할 일을 Notion 지식 문서로 저장해줘"
      ]
    },
    {
      "name": "notion-research-documentation",
      "trigger": "$notion:notion-research-documentation",
      "description": "여러 Notion 자료를 조사해 근거가 포함된 브리핑, 비교표, 보고서로 통합합니다.",
      "category": "문서·콘텐츠",
      "source": "plugin",
      "sourceLabel": "notion 플러그인",
      "examples": [
        "$notion:notion-research-documentation Notion에서 관련 자료를 찾아 비교 보고서로 정리해줘",
        "$notion:notion-research-documentation 여러 Notion 페이지의 내용을 근거와 함께 하나의 문서로 합쳐줘"
      ]
    },
    {
      "name": "openai-docs",
      "trigger": "$openai-docs",
      "description": "OpenAI 제품과 API, Codex 사용법, 최신 모델 선택을 공식 문서와 근거를 바탕으로 안내합니다.",
      "category": "문서·콘텐츠",
      "source": "core",
      "sourceLabel": "Codex 기본",
      "examples": [
        "$openai-docs OpenAI Responses API로 도구 호출을 구현하는 최신 방법을 알려줘",
        "$openai-docs OpenAI API의 구조화 출력 예제 코드를 공식 문서 기준으로 작성해줘"
      ]
    },
    {
      "name": "pdf",
      "trigger": "$pdf:pdf",
      "description": "PDF를 읽고 만들며, 페이지 렌더링을 통해 표와 시각적 배치까지 검증합니다.",
      "category": "문서·콘텐츠",
      "source": "plugin",
      "sourceLabel": "pdf 플러그인",
      "examples": [
        "$pdf:pdf 첨부한 PDF의 표와 핵심 내용을 페이지별로 요약해줘",
        "$pdf:pdf 이 내용으로 인쇄하기 좋은 PDF 보고서를 만들어줘"
      ]
    },
    {
      "name": "Presentations",
      "trigger": "$presentations:Presentations",
      "description": "파워포인트 또는 구글 슬라이드 발표자료를 새로 만들거나 편집합니다.",
      "category": "문서·콘텐츠",
      "source": "plugin",
      "sourceLabel": "presentations 플러그인",
      "examples": [
        "$presentations:Presentations 이 자료로 10장짜리 발표용 슬라이드를 만들어줘",
        "$presentations:Presentations 첨부한 발표자료의 디자인과 메시지를 개선해줘"
      ]
    },
    {
      "name": "rhwp-advanced",
      "trigger": "$rhwp-advanced",
      "description": "HWP 문서 구조와 레이아웃을 분석하고 버전 비교, 썸네일 추출, 읽기 전용 해제를 수행합니다.",
      "category": "문서·콘텐츠",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$rhwp-advanced 표/셀이 이상하게 잘려. 어디서 깨지는지 IR 덤프를 보고 싶어",
        "$rhwp-advanced 두 HWP 파일 구조 차이를 줄 단위로 보고 싶어"
      ]
    },
    {
      "name": "rhwp-edit",
      "trigger": "$rhwp-edit",
      "description": "HWP 문서의 글자 삽입·삭제·일괄 교체, 표 생성, 셀 내용 수정을 수행합니다.",
      "category": "문서·콘텐츠",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$rhwp-edit HWP 본문에 한 줄 추가해줘",
        "$rhwp-edit 서식은 유지한 채로 2025를 2026으로 일괄 치환해줘"
      ]
    },
    {
      "name": "Spreadsheets",
      "trigger": "$spreadsheets:Spreadsheets",
      "description": "Excel·CSV·TSV 등 독립형 스프레드시트 파일을 만들고 편집·분석·검증합니다.",
      "category": "문서·콘텐츠",
      "source": "plugin",
      "sourceLabel": "spreadsheets 플러그인",
      "examples": [
        "$spreadsheets:Spreadsheets 이 CSV를 분석해 요약표와 차트가 있는 엑셀 파일을 만들어줘",
        "$spreadsheets:Spreadsheets 월별 매출 데이터를 정리하고 주요 지표를 계산해줘"
      ]
    },
    {
      "name": "template-creator",
      "trigger": "$template-creator:template-creator",
      "description": "Word·PowerPoint·Excel 파일을 바탕으로 반복 사용 가능한 개인용 문서 템플릿 스킬을 만듭니다.",
      "category": "문서·콘텐츠",
      "source": "plugin",
      "sourceLabel": "template-creator 플러그인",
      "examples": [
        "$template-creator:template-creator 반복해서 쓸 수 있는 주간 업무보고 템플릿을 만들어줘",
        "$template-creator:template-creator 이 문서 스타일을 재사용 가능한 개인 템플릿으로 만들어줘"
      ]
    },
    {
      "name": "assembly-bill-vote-search",
      "trigger": "$assembly-bill-vote-search",
      "description": "열린국회정보 Open API를 k-skill-proxy 경유로 호출해 의안 검색·상세와 국회의원 본회의 표결정보를 조회한다. 조회 전용.",
      "category": "법률·행정",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$assembly-bill-vote-search 간호법 의안 검색해줘",
        "$assembly-bill-vote-search BILL_ID로 의안 상세 보여줘"
      ]
    },
    {
      "name": "court-auction-notice-search",
      "trigger": "$court-auction-notice-search",
      "description": "대법원경매정보에서 법원·매각기일·사건번호·지역·용도·가격 조건으로 부동산 경매 물건을 조회합니다.",
      "category": "법률·행정",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$court-auction-notice-search 오늘/내일 어디서 부동산 경매 열려?",
        "$court-auction-notice-search 서울중앙지방법원 2026-04-27 매각공고 보여줘"
      ]
    },
    {
      "name": "court-payment-order-assistant",
      "trigger": "$court-payment-order-assistant",
      "description": "법원 전자소송 지급명령 신청을 위해 채권자·채무자·청구금액·청구원인·증빙 정보를 인터뷰하고, 신청서 초안과 공식 전자소송 브라우저 입력 handoff를 준비한다.",
      "category": "법률·행정",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$court-payment-order-assistant 떼인 돈 지급명령 신청 준비해줘",
        "$court-payment-order-assistant 전자소송에서 지급명령 신청서 입력 도와줘"
      ]
    },
    {
      "name": "d2b-notice-search",
      "trigger": "$d2b-notice-search",
      "description": "국방전자조달시스템(D2B) 공개 입찰공고 검색 화면에서 공고건명·공고구분·공고/개찰일·G2B공고번호·발주기관 조건으로 공고를 조회한다.",
      "category": "법률·행정",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$d2b-notice-search 국방전자조달 냉난방기 공고 찾아줘",
        "$d2b-notice-search D2B 긴급 물품 공고 조회"
      ]
    },
    {
      "name": "g2b-order-plan-search",
      "trigger": "$g2b-order-plan-search",
      "description": "조달청 나라장터 발주계획현황서비스로 물품·공사·용역·외자 발주계획 목록을 검색한다.",
      "category": "법률·행정",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$g2b-order-plan-search 나라장터 발주목록에서 청소 용역 찾아줘",
        "$g2b-order-plan-search 조달청 물품 발주계획 2025년 1월 목록 조회"
      ]
    },
    {
      "name": "korean-law-search",
      "trigger": "$korean-law-search",
      "description": "국내 법령·조문·판례·해석례·자치법규를 검색합니다.",
      "category": "법률·행정",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-law-search 산업안전보건법 찾아줘",
        "$korean-law-search 관세법 제38조 보여줘"
      ]
    },
    {
      "name": "korean-patent-search",
      "trigger": "$korean-patent-search",
      "description": "KIPRIS Plus 공식 API로 국내 특허와 실용신안 공보를 키워드 또는 출원번호로 조회합니다.",
      "category": "법률·행정",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-patent-search 배터리 관련 한국 특허 찾아줘",
        "$korean-patent-search 출원번호 1020240001234 특허 요약 보여줘"
      ]
    },
    {
      "name": "korean-privacy-terms",
      "trigger": "$korean-privacy-terms",
      "description": "kimlawtech/korean-privacy-terms (Apache-2.0) 업스트림을 경유해 Next.js 프로젝트에 한국 법령(개인정보보호법·약관규제법·전자상거래법) 기반 개인정보처리방침·이용약관·쿠키 배너·동의 모달을 생성하는 thin wrapper 스킬.",
      "category": "법률·행정",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-privacy-terms 개인정보처리방침 만들어줘",
        "$korean-privacy-terms 이용약관 추가해줘"
      ]
    },
    {
      "name": "lh-notice-search",
      "trigger": "$lh-notice-search",
      "description": "LH 청약센터의 임대·분양주택 공고를 유형과 대상 조건에 맞춰 검색합니다.",
      "category": "법률·행정",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$lh-notice-search LH 영구임대 공고 지금 뭐 올라와 있어?",
        "$lh-notice-search 신혼희망타운 공고 요즘 나온 거 정리해줘"
      ]
    },
    {
      "name": "local-election-candidate-search",
      "trigger": "$local-election-candidate-search",
      "description": "중앙선거관리위원회 선거통계시스템 공개 통합검색으로 한국 지방선거 후보자 정보를 이름/선거종류/지역 기준으로 조회한다.",
      "category": "법률·행정",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$local-election-candidate-search 사용자가 “지방선거 후보”, “시도지사 후보”, “기초의원 후보”, “교육감 후보” 등을 이름/지역/선거일 기준으로 찾아 달라고 할 때",
        "$local-election-candidate-search 중앙선관위 선거통계시스템에서 공개된 후보자 이력을 확인해야 할 때"
      ]
    },
    {
      "name": "sh-notice-search",
      "trigger": "$sh-notice-search",
      "description": "서울주택도시개발공사(SH) 공개 공고/공지 게시판에서 청약·주택 공고 목록, 상세 본문, 첨부 미리보기 메타데이터를 직접 조회한다.",
      "category": "법률·행정",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$sh-notice-search SH 행복주택 공고 찾아줘",
        "$sh-notice-search 서울주택도시개발공사 매입임대 공고 보여줘"
      ]
    },
    {
      "name": "bunjang-search",
      "trigger": "$bunjang-search",
      "description": "번개장터 검색, 상세조회, 찜, 채팅, 대량 수집, AI TOON export를 bunjang-cli로 안내한다.",
      "category": "쇼핑·제품",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$bunjang-search 번개장터에서 아이폰 검색해줘",
        "$bunjang-search 번장에서 이 상품 상세 봐줘"
      ]
    },
    {
      "name": "coupang-product-search",
      "trigger": "$coupang-product-search",
      "description": "retention-corp/coupang_partners의 로컬 Coupang MCP 호환 레이어로 쿠팡 상품 검색, 로켓배송 필터, 가격대 검색, 상품 비교, 베스트 상품, 골드박스 특가를 조회한다.",
      "category": "쇼핑·제품",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$coupang-product-search 쿠팡에서 생수 가격 좀 찾아줘",
        "$coupang-product-search 로켓배송 에어팟 찾아줘"
      ]
    },
    {
      "name": "daangn-cars-search",
      "trigger": "$daangn-cars-search",
      "description": "당근중고차 공개 웹 데이터 표면으로 지역·가격 조건 기반 차량 검색과 상세 조회를 수행한다. 문의/구매 자동화는 제외한다.",
      "category": "쇼핑·제품",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$daangn-cars-search 당근중고차 합정동 레이 찾아봐",
        "$daangn-cars-search 당근에서 천만원 이하 중고차 검색"
      ]
    },
    {
      "name": "daangn-jobs-search",
      "trigger": "$daangn-jobs-search",
      "description": "당근알바 공개 웹 데이터 표면으로 키워드·지역 기반 알바 공고 검색과 상세 조회를 수행한다. 지원/채팅 자동화는 제외한다.",
      "category": "쇼핑·제품",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$daangn-jobs-search 당근알바 합정동 카페 찾아봐",
        "$daangn-jobs-search 홍대 근처 주말 알바 검색"
      ]
    },
    {
      "name": "daangn-realty-search",
      "trigger": "$daangn-realty-search",
      "description": "당근부동산(realty.daangn.com) 공개 웹 데이터로 지역 기반 부동산 매물 검색과 상세 확인을 수행한다. 문의/예약/계약 자동화는 제외한다.",
      "category": "쇼핑·제품",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$daangn-realty-search 당근부동산 매교동 월세 찾아봐",
        "$daangn-realty-search 수원 팔달구 상가 매물 봐줘\" (`--expand`로 인접 동까지)"
      ]
    },
    {
      "name": "daangn-used-goods-search",
      "trigger": "$daangn-used-goods-search",
      "description": "당근 중고거래 공개 웹 데이터 표면으로 키워드·지역 기반 매물 검색과 상세 조회를 수행한다. 로그인/채팅/찜/구매 자동화는 제외한다.",
      "category": "쇼핑·제품",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$daangn-used-goods-search 당근에서 맥북 찾아봐",
        "$daangn-used-goods-search 합정동 아이폰 매물 검색"
      ]
    },
    {
      "name": "daiso-product-search",
      "trigger": "$daiso-product-search",
      "description": "다이소 공식 검색·재고 화면을 이용해 매장과 상품을 찾고 특정 매장의 재고를 확인합니다.",
      "category": "쇼핑·제품",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$daiso-product-search 강남역2호점에 리들샷 있어?",
        "$daiso-product-search 다이소 특정 매장 재고 확인해줘"
      ]
    },
    {
      "name": "danawa-price-search",
      "trigger": "$danawa-price-search",
      "description": "다나와 공개 검색/가격비교 표면으로 상품 후보를 찾고, 쇼핑몰별 최저가·배송비 포함 실구매가·카드 할인가·무이자 할부 정보를 보수적으로 비교한다.",
      "category": "쇼핑·제품",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$danawa-price-search 다나와에서 에어팟 최저가 찾아줘",
        "$danawa-price-search 다나와 가격비교로 쇼핑몰별 가격 비교해줘"
      ]
    },
    {
      "name": "market-kurly-search",
      "trigger": "$market-kurly-search",
      "description": "로그인 없이 접근 가능한 마켓컬리 검색/상품 상세 표면으로 상품 후보, 현재 가격, 할인 여부, 품절 여부를 조회한다.",
      "category": "쇼핑·제품",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$market-kurly-search 마켓컬리에서 우유 얼마야?",
        "$market-kurly-search 컬리에서 딸기 검색해줘"
      ]
    },
    {
      "name": "naver-shopping-search",
      "trigger": "$naver-shopping-search",
      "description": "네이버 쇼핑 공개 BFF JSON을 k-skill-proxy로 조회해 상품 후보, 최저가, 판매처 링크를 보수적으로 가격비교한다.",
      "category": "쇼핑·제품",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$naver-shopping-search 네이버 쇼핑에서 에어팟 가격 비교해줘",
        "$naver-shopping-search 네이버 최저가로 커피머신 찾아줘"
      ]
    },
    {
      "name": "ohou-today-deal",
      "trigger": "$ohou-today-deal",
      "description": "오늘의집 공개 오늘의딜 페이지에서 로그인 없이 특가 상품을 조회하고 할인율, 가격, 리뷰, 링크를 정리하는 읽기 전용 스킬.",
      "category": "쇼핑·제품",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$ohou-today-deal 오늘의집 오늘의딜 뭐 있어?",
        "$ohou-today-deal 오늘의집에서 할인율 높은 특가 상품 3개 보여줘"
      ]
    },
    {
      "name": "olive-young-search",
      "trigger": "$olive-young-search",
      "description": "upstream daiso CLI를 사용해 올리브영 매장 검색, 상품 검색, 재고 확인을 조회한다.",
      "category": "쇼핑·제품",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$olive-young-search 명동 근처 올리브영 매장 찾아줘",
        "$olive-young-search 올리브영 선크림 어떤 거 있나 보여줘"
      ]
    },
    {
      "name": "used-car-price-search",
      "trigger": "$used-car-price-search",
      "description": "주요 한국 렌터카 업체를 비교한 뒤 SK렌터카 다이렉트 타고BUY inventory snapshot 으로 중고차 가격/인수가를 조회한다.",
      "category": "쇼핑·제품",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$used-car-price-search 아반떼 중고차 가격 봐줘",
        "$used-car-price-search SK렌터카 타고BUY에 K3 얼마야?"
      ]
    },
    {
      "name": "k-schoollunch-menu",
      "trigger": "$k-schoollunch-menu",
      "description": "교육청과 학교 이름으로 국내 학교의 급식 식단을 조회합니다.",
      "category": "스포츠·문화",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$k-schoollunch-menu 서울특별시교육청 미래초등학교 오늘 급식 뭐야?",
        "$k-schoollunch-menu ○○초 급식 식단 알려줘"
      ]
    },
    {
      "name": "kbl-results",
      "trigger": "$kbl-results",
      "description": "KBL 한국프로농구 경기 결과와 현재 팀 순위를 날짜/팀 기준으로 조회한다. 공식 JSON 엔드포인트와 kbl-results npm 패키지를 사용한다.",
      "category": "스포츠·문화",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$kbl-results 오늘 KBL 경기 결과 알려줘",
        "$kbl-results 2026-04-01 서울 SK 경기 결과 보여줘"
      ]
    },
    {
      "name": "kbo-results",
      "trigger": "$kbo-results",
      "description": "특정 날짜의 KBO 경기 일정과 결과, 점수를 조회합니다.",
      "category": "스포츠·문화",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$kbo-results 오늘 KBO 경기 결과 알려줘",
        "$kbo-results 어제 한화 경기 스코어 보여줘"
      ]
    },
    {
      "name": "kleague-results",
      "trigger": "$kleague-results",
      "description": "케이리그 경기 결과와 현재 순위를 날짜/팀 기준으로 조회한다. 공식 JSON 엔드포인트와 kleague-results npm 패키지를 사용한다.",
      "category": "스포츠·문화",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$kleague-results 오늘 K리그1 경기 결과 알려줘",
        "$kleague-results 2026-03-22 FC서울 경기 결과랑 현재 순위 보여줘"
      ]
    },
    {
      "name": "korean-cinema-search",
      "trigger": "$korean-cinema-search",
      "description": "CGV, 메가박스, 롯데시네마 영화관 검색, 상영작, 시간표, 잔여석 조회가 필요할 때 사용한다.",
      "category": "스포츠·문화",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-cinema-search 강남 근처 CGV 찾아줘",
        "$korean-cinema-search 오늘 메가박스 코엑스 상영작 알려줘"
      ]
    },
    {
      "name": "korean-marathon-schedule",
      "trigger": "$korean-marathon-schedule",
      "description": "고러닝과 대한철인3종협회 공개 표면으로 한국 마라톤·철인3종 경기 일정, 장소, 신청 마감일, 종목을 조회한다.",
      "category": "스포츠·문화",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$korean-marathon-schedule 서울 마라톤 일정 찾아줘",
        "$korean-marathon-schedule 10km 대회 접수 마감일 알려줘"
      ]
    },
    {
      "name": "lck-analytics",
      "trigger": "$lck-analytics",
      "description": "LCK 경기 결과·순위·밴픽 조합·패치 메타·팀 전력을 공식 경기 데이터로 분석합니다.",
      "category": "스포츠·문화",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$lck-analytics 오늘 LCK 경기 결과 알려줘",
        "$lck-analytics 2026-04-01 한화 경기 결과랑 순위 보여줘"
      ]
    },
    {
      "name": "lotto-results",
      "trigger": "$lotto-results",
      "description": "로또 당첨번호, 등수별 당첨금, 보유 번호의 당첨 여부를 확인합니다.",
      "category": "스포츠·문화",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$lotto-results 이번 주 로또 번호 뭐야",
        "$lotto-results 1210회 당첨번호 알려줘"
      ]
    },
    {
      "name": "naming-house",
      "trigger": "$naming-house",
      "description": "생년월일시와 성씨·후보 이름을 바탕으로 사주 오행과 성명학 점수를 참고해 어울리는 한국 이름을 추천한다.",
      "category": "스포츠·문화",
      "source": "k-skill",
      "sourceLabel": "K-스킬",
      "examples": [
        "$naming-house 아이 이름 추천해줘",
        "$naming-house 사주에 맞는 이름 후보를 골라줘"
      ]
    }
  ]
};
