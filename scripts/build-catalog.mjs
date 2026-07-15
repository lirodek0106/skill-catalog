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
  "$plugin-creator": ["Codex용 새 플러그인 구조를 만들어줘", "이 기능을 제공하는 Codex 플러그인을 스캐폴딩해줘"],
  "$skill-installer": ["설치할 수 있는 추천 스킬 목록을 보여줘", "이 GitHub 저장소의 스킬을 Codex에 설치해줘"],
  "$hatch-pet": ["이 Codex 펫 프로젝트를 검사하고 문제가 있으면 고쳐줘", "새 펫을 만들고 패키징 전에 시각적으로 검증해줘"],
  "$k-skill-cleaner": ["설치된 K-스킬의 중복과 트리거 충돌을 점검해줘", "사용하지 않는 스킬 후보를 찾아 정리 계획을 세워줘"],
  "$k-skill-setup": ["설치된 K-스킬을 처음 사용할 수 있도록 설정해줘", "K-스킬 환경과 필요한 자격 증명 상태를 점검해줘"],
  "$catchtable-sniper": ["이번 주 토요일 저녁 캐치테이블 예약 가능한 시간을 찾아줘", "원하는 식당의 취소 자리를 모니터링하도록 도와줘"],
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
    const extracted = [...(curatedExamples[trigger] || []), ...extractExamples(markdown)]
      .map((item) => promptify(trigger, item));
    const examples = [...extracted, ...fallbackExamples(trigger, frontmatter.description)]
      .filter((value, index, all) => all.indexOf(value) === index)
      .slice(0, 2);

    byTrigger.set(trigger.toLowerCase(), {
      name: frontmatter.name,
      trigger,
      description: frontmatter.description,
      category: categoryFor(frontmatter.name, frontmatter.description),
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
