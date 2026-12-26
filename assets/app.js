/* Daegu-Gyeongbuk EPU Academic Portal Interactive App */
(function () {
  "use strict";

  const payload = window.EPU_RELEASE_DATA;
  if (!payload || !Array.isArray(payload.data)) {
    console.error("EPU_RELEASE_DATA is missing.");
    return;
  }

  const rows = payload.data;

  const I18N = {
    ko: {
      nav_brand: "대구·경북 경제정책 불확실성 지수",
      nav_chart: "지수 추이",
      nav_methodology: "지수 구성·방법론",
      nav_data: "월별 데이터",
      nav_citation: "참조 논문·인용",
      hero_pill: "Regional Economic Policy Uncertainty · 월별 시계열 (2007.01 – 2026.09)",
      hero_title: "대구·경북 경제정책 불확실성 지수",
      hero_subtitle:
        "대구·경북 권역 7개 지방일간지 보도를 소형 대규모 언어모델(sLLM)로 문맥 판별하고 합산 비율(Pooling Ratio) 산식으로 집계한 경상북도(EPU-GB) 및 대구광역시(EPU-DG) 원천별·통합 월별 지수입니다.",
      meta_authors_label: "저자",
      meta_authors_val: "황성윤 · 정태훈",
      meta_period_label: "공개 기간",
      meta_period_val: "2007.01 – 2026.09 (237개월)",
      meta_base_label: "정규화 기준",
      meta_base_val: "2007.01 – 2025.12 평균 = 100",
      meta_scope_label: "공개 항목",
      meta_scope_val: "주력 6개 지수 (GB / DG × N · R · A)",
      btn_dl_xlsx: "Excel 데이터 다운로드 (.xlsx)",
      btn_dl_csv: "CSV 다운로드 (.csv)",
      btn_cite: "참조 논문 · BibTeX 인용",
      kpi_heading: "주력 6개 지수 최신 현황 (2026년 9월 기준)",
      kpi_note: "기준기간(2007.01–2025.12) 평균 = 100",
      chart_eyebrow: "INTERACTIVE TIME-SERIES EXPLORER",
      chart_title: "대구·경북 불확실성 지수 시계열 비교",
      btn_save_png: "차트 이미지 저장 (PNG)",
      view_agg: "통합 비교 (GB-A vs DG-A)",
      view_nat: "중앙·대외 (GB-N vs DG-N)",
      view_reg: "지자체 행정 (GB-R vs DG-R)",
      view_gb: "경북 3종 (GB)",
      view_dg: "대구 3종 (DG)",
      view_all: "전체 6개 지수",
      ctrl_smooth: "표시 방식",
      ma_1: "월별 원지수",
      ma_3: "3개월 이동평균",
      ma_6: "6개월 이동평균",
      ctrl_range: "조회 구간",
      range_all: "전체 (07–26)",
      range_10y: "최근 10년",
      range_5y: "최근 5년",
      range_3y: "최근 3년",
      ctrl_events: "주요 사건선 표시",
      chart_footnote:
        "주: 하단 슬라이더나 마우스 휠로 특정 기간을 확대할 수 있으며, 범례를 클릭해 개별 지수를 켜거나 끌 수 있습니다. 점선(100)은 기준기간(2007.01–2025.12) 평균을 나타냅니다.",
      meth_eyebrow: "INDEX TAXONOMY & METHODOLOGY",
      meth_title: "주력 6개 지수 체계 및 산출 방법론",
      m1_title: "지역 일간지 코퍼스",
      m1_desc:
        "대구·경북 권역 7개 지방일간지(경북도민일보, 경북매일신문, 경북일보, 대구신문, 대구일보, 매일신문, 영남일보)의 2007년 1월~2026년 9월(237개월) 기사를 대상으로 문화·스포츠면을 제외한 적격 보도 모집단을 구축하고 중복 기사를 정제합니다.",
      m2_title: "sLLM 문맥 판별 및 원천 분리",
      m2_desc:
        "단순 키워드 빈도 집계에서 발생하는 위양성(불확실성 해소 보도 혼입 등)을 극복하기 위해 소형 대규모 언어모델(sLLM)로 기사 문맥을 판독하고, 불확실성 원천을 중앙정부·대외 정책 기인(N), 지자체 행정 기인(R), 통합(A)으로 분리합니다.",
      m3_title: "합산 비율(Pooling Ratio) 산식",
      m3_desc:
        "개별 신문사 분모 급변에 따른 잡음 증폭을 억제하기 위해 Baker, Davis, and Levy(2022)의 합산 비율 방식을 적용하여 매월 수록 일간지 전체 기사 합 대비 불확실성 기사 합의 비율을 산출한 뒤, 2007~2025년 평균이 100이 되도록 정규화합니다.",
      tx_col_code: "지수 코드",
      tx_col_region: "대상 지역",
      tx_col_source: "불확실성 원천",
      tx_col_desc: "포착 내용 및 정의",
      reg_gb: "경상북도",
      reg_dg: "대구광역시",
      src_n: "중앙·대외 정책 (N)",
      src_r: "지자체 행정 (R)",
      src_a: "통합 (A = N ∪ R)",
      desc_gbn: "중앙정부·국회·통화당국 정책 및 대외 통상·관세 충격이 경북 경제주체에 귀착되어 유발하는 불확실성",
      desc_gbr: "경북도청·도의회 및 관할 시·군, 지방공기업의 조례·인허가·예산·지역 사업 지연·갈등에 기인한 불확실성",
      desc_gba: "경상북도 중앙·대외 기인 또는 지자체 행정 기인 요인 중 하나 이상을 충족하는 통합 경제정책 불확실성",
      desc_dgn: "중앙정부·국회·금융·부동산 규제 및 대외 경제정책 미확정성이 대구 경제주체에 귀착되어 유발하는 불확실성",
      desc_dgr: "대구시청·시의회 및 관할 구·군, 지방공기업의 도시계획·인허가·재정·광역 현안 갈등에 기인한 불확실성",
      desc_dga: "대구광역시 중앙·대외 기인 또는 지자체 행정 기인 요인 중 하나 이상을 충족하는 통합 경제정책 불확실성",
      tbl_eyebrow: "MONTHLY DATASET (2007.01 – 2026.09)",
      tbl_title: "월별 지수 데이터 조회 및 다운로드",
      lbl_year_filter: "연도 선택",
      lbl_sort_order: "정렬",
      opt_newest: "최신순 (2026 → 2007)",
      opt_oldest: "과거순 (2007 → 2026)",
      col_date: "연월 (YYYY-MM)",
      tbl_unit_note: "단위: 지수 (2007.01–2025.12 평균 = 100)",
      cite_eyebrow: "REFERENCE PAPER & CITATION",
      cite_title: "참조 논문 및 인용 안내",
      btn_open_doi: "논문 DOI 바로가기 ↗",
      cite_kr_label: "국문 인용 (참조 논문)",
      cite_en_label: "English Citation (APA)",
      btn_copy: "복사",
      copied: "복사됨 ✓",
      footer_title: "대구·경북 경제정책 불확실성 지수 (EPU-GB & EPU-DG)",
      footer_authors: "저자: 황성윤 (경북연구원) · 정태훈 (경북대학교)",
      all_years: "전체 연도 (237개월)",
      mom_label: "전월 대비",
      peak_label: "최고",
      rows_shown: "표시 관측치"
    },
    en: {
      nav_brand: "Daegu–Gyeongbuk EPU Index",
      nav_chart: "Interactive Chart",
      nav_methodology: "Methodology",
      nav_data: "Monthly Data",
      nav_citation: "Reference & Citation",
      hero_pill: "Regional Economic Policy Uncertainty · Monthly Series (2007.01 – 2026.09)",
      hero_title: "Daegu–Gyeongbuk Economic Policy Uncertainty Index",
      hero_subtitle:
        "Monthly regional Economic Policy Uncertainty indices for Gyeongsangbuk-do (EPU-GB) and Daegu Metropolitan City (EPU-DG), constructed from seven local daily newspapers via context-aware small large language model (sLLM) classification and Baker, Davis, and Levy (2022) pooling aggregation.",
      meta_authors_label: "Authors",
      meta_authors_val: "Seongyoon Hwang · Taehun Jung",
      meta_period_label: "Coverage",
      meta_period_val: "2007.01 – 2026.09 (237 months)",
      meta_base_label: "Normalization",
      meta_base_val: "2007.01 – 2025.12 Mean = 100",
      meta_scope_label: "Released Series",
      meta_scope_val: "6 Core Indices (GB / DG × N · R · A)",
      btn_dl_xlsx: "Download Excel (.xlsx)",
      btn_dl_csv: "Download CSV (.csv)",
      btn_cite: "Reference Paper & BibTeX",
      kpi_heading: "Latest Snapshot of the 6 Core Indices (September 2026)",
      kpi_note: "Normalized to 2007.01–2025.12 mean = 100",
      chart_eyebrow: "INTERACTIVE TIME-SERIES EXPLORER",
      chart_title: "Daegu–Gyeongbuk EPU Time-Series Comparison",
      btn_save_png: "Export Chart (PNG)",
      view_agg: "Aggregate (GB-A vs DG-A)",
      view_nat: "Central/External (GB-N vs DG-N)",
      view_reg: "Local Admin (GB-R vs DG-R)",
      view_gb: "Gyeongbuk (GB-A · N · R)",
      view_dg: "Daegu (DG-A · N · R)",
      view_all: "All 6 Indices",
      ctrl_smooth: "Smoothing",
      ma_1: "Monthly Raw",
      ma_3: "3M Moving Avg",
      ma_6: "6M Moving Avg",
      ctrl_range: "Window",
      range_all: "Full (07–26)",
      range_10y: "Last 10Y",
      range_5y: "Last 5Y",
      range_3y: "Last 3Y",
      ctrl_events: "Show Key Events",
      chart_footnote:
        "Note: Use the bottom range slider or mouse wheel to zoom in, and click legend items to toggle individual series. The dashed line at 100 marks the 2007.01–2025.12 baseline mean.",
      meth_eyebrow: "INDEX TAXONOMY & METHODOLOGY",
      meth_title: "Index Structure & Construction Methodology",
      m1_title: "Local Newspaper Corpus",
      m1_desc:
        "Built from seven regional daily newspapers covering Daegu and Gyeongbuk from January 2007 to September 2026 (237 months), excluding non-economic culture/sports sections and deduplicating repeated articles.",
      m2_title: "sLLM Context & Source Decomposition",
      m2_desc:
        "An open-weight small large language model (sLLM) evaluates article context to exclude uncertainty-resolution reports and decomposes uncertainty into Central/External Policy (N), Local Government Administration (R), and Aggregate (A) sources.",
      m3_title: "Pooling Ratio Aggregation",
      m3_desc:
        "Following Baker, Davis, and Levy (2022), monthly uncertainty counts and total eligible article counts are pooled across active newspapers before normalizing each series to a mean of 100 over 2007.01–2025.12.",
      tx_col_code: "Series Code",
      tx_col_region: "Region",
      tx_col_source: "Policy Source",
      tx_col_desc: "Definition & Scope",
      reg_gb: "Gyeongsangbuk-do",
      reg_dg: "Daegu Metropolitan City",
      src_n: "Central & External (N)",
      src_r: "Local Administration (R)",
      src_a: "Aggregate (A = N ∪ R)",
      desc_gbn: "Uncertainty from central government, legislature, monetary policy, or foreign trade shocks affecting Gyeongbuk economic agents",
      desc_gbr: "Uncertainty from Gyeongbuk provincial/municipal ordinances, permits, local budgets, or regional project delays and disputes",
      desc_gba: "Aggregate Economic Policy Uncertainty for Gyeongsangbuk-do (union of central/external and local administrative sources)",
      desc_dgn: "Uncertainty from central government, legislature, financial/real-estate regulations, or external shocks affecting Daegu agents",
      desc_dgr: "Uncertainty from Daegu metropolitan/district administration, urban planning, fiscal issues, or local policy conflicts",
      desc_dga: "Aggregate Economic Policy Uncertainty for Daegu Metropolitan City (union of central/external and local administrative sources)",
      tbl_eyebrow: "MONTHLY DATASET (2007.01 – 2026.09)",
      tbl_title: "Monthly Index Data Explorer & Download",
      lbl_year_filter: "Year",
      lbl_sort_order: "Sort",
      opt_newest: "Newest First (2026 → 2007)",
      opt_oldest: "Oldest First (2007 → 2026)",
      col_date: "Date (YYYY-MM)",
      tbl_unit_note: "Unit: Index (2007.01–2025.12 mean = 100)",
      cite_eyebrow: "REFERENCE PAPER & CITATION",
      cite_title: "Reference Paper & How to Cite",
      btn_open_doi: "Open DOI Article ↗",
      cite_kr_label: "Korean Citation (Reference Paper)",
      cite_en_label: "English Citation (APA)",
      btn_copy: "Copy",
      copied: "Copied ✓",
      footer_title: "Daegu–Gyeongbuk Economic Policy Uncertainty Index (EPU-GB & EPU-DG)",
      footer_authors: "Authors: Seongyoon Hwang (Gyeongbuk Development Institute) · Taehun Jung (Kyungpook National University)",
      all_years: "All Years (237 months)",
      mom_label: "MoM",
      peak_label: "Peak",
      rows_shown: "Observations shown"
    }
  };

  const SERIES_META = {
    EPU_GB_A: { code: "EPU-GB-A", region: "gb", ko: "경북 통합 (GB-A)", en: "Gyeongbuk Aggregate (GB-A)", color: "#1d4ed8", width: 2.6, type: "solid" },
    EPU_DG_A: { code: "EPU-DG-A", region: "dg", ko: "대구 통합 (DG-A)", en: "Daegu Aggregate (DG-A)", color: "#dc2626", width: 2.6, type: "solid" },
    EPU_GB_N: { code: "EPU-GB-N", region: "gb", ko: "경북 중앙·대외 (GB-N)", en: "Gyeongbuk Central/Ext (GB-N)", color: "#2563eb", width: 2.1, type: "solid" },
    EPU_DG_N: { code: "EPU-DG-N", region: "dg", ko: "대구 중앙·대외 (DG-N)", en: "Daegu Central/Ext (DG-N)", color: "#ef4444", width: 2.1, type: "solid" },
    EPU_GB_R: { code: "EPU-GB-R", region: "gb", ko: "경북 지자체 (GB-R)", en: "Gyeongbuk Local Admin (GB-R)", color: "#0284c7", width: 2.0, type: "dashed" },
    EPU_DG_R: { code: "EPU-DG-R", region: "dg", ko: "대구 지자체 (DG-R)", en: "Daegu Local Admin (DG-R)", color: "#f97316", width: 2.0, type: "dashed" }
  };

  const VIEW_PRESETS = {
    agg: ["EPU_GB_A", "EPU_DG_A"],
    nat: ["EPU_GB_N", "EPU_DG_N"],
    reg: ["EPU_GB_R", "EPU_DG_R"],
    gb: ["EPU_GB_A", "EPU_GB_N", "EPU_GB_R"],
    dg: ["EPU_DG_A", "EPU_DG_N", "EPU_DG_R"],
    all: ["EPU_GB_A", "EPU_DG_A", "EPU_GB_N", "EPU_DG_N", "EPU_GB_R", "EPU_DG_R"]
  };

  const KEY_EVENTS = [
    { date: "2008-10", ko: "글로벌 금융위기", en: "Global Financial Crisis" },
    { date: "2016-07", ko: "사드·신공항 갈등", en: "THAAD & Airport Dispute" },
    { date: "2017-11", ko: "포항 지진·원전 논란", en: "Pohang Earthquake" },
    { date: "2020-02", ko: "코로나19 1차 대유행", en: "COVID-19 Outbreak" },
    { date: "2024-12", ko: "비상계엄·탄핵 정국", en: "Political Crisis" },
    { date: "2026-02", ko: "대구·경북 행정통합 협상", en: "DG–GB Integration Talks" }
  ];

  let state = {
    lang: "ko",
    view: "agg",
    ma: 1,
    range: "all",
    showEvents: true
  };

  function movingAverage(arr, win) {
    if (win <= 1) return arr.slice();
    return arr.map((_, idx) => {
      if (idx + 1 < win) return null;
      let s = 0;
      for (let k = idx - win + 1; k <= idx; k++) s += arr[k];
      return Number((s / win).toFixed(2));
    });
  }

  function renderKPIs() {
    const t = I18N[state.lang];
    const grid = document.getElementById("kpi-grid");
    const last = rows[rows.length - 1];
    const prev = rows[rows.length - 2];
    const order = ["EPU_GB_A", "EPU_DG_A", "EPU_GB_N", "EPU_DG_N", "EPU_GB_R", "EPU_DG_R"];

    grid.innerHTML = order
      .map((key) => {
        const meta = SERIES_META[key];
        const val = last[key];
        const diff = val - prev[key];
        const sign = diff >= 0 ? "+" : "";
        const cls = diff >= 0 ? "up" : "down";
        let peakRow = rows[0];
        for (const r of rows) {
          if (r[key] > peakRow[key]) peakRow = r;
        }
        return `
          <div class="kpi-card is-${meta.region}">
            <div class="kpi-code">${meta.code}</div>
            <div class="kpi-label">${meta[state.lang]}</div>
            <div class="kpi-val">${val.toFixed(2)}</div>
            <div class="kpi-delta ${cls}">${t.mom_label} ${sign}${diff.toFixed(2)}</div>
            <div class="kpi-sub">${t.peak_label}: ${peakRow[key].toFixed(1)} (${peakRow.date})</div>
          </div>
        `;
      })
      .join("");
  }

  // ECharts initialization
  let chartInstance = null;
  const chartEl = document.getElementById("epu-chart");
  if (window.echarts && chartEl) {
    chartInstance = window.echarts.init(chartEl);
    window.addEventListener("resize", () => chartInstance && chartInstance.resize());
  }

  function getZoomStart() {
    const total = rows.length;
    if (state.range === "10y") return Math.max(0, Math.round(((total - 120) / total) * 100));
    if (state.range === "5y") return Math.max(0, Math.round(((total - 60) / total) * 100));
    if (state.range === "3y") return Math.max(0, Math.round(((total - 36) / total) * 100));
    return 0;
  }

  function renderChart() {
    if (!chartInstance) return;
    const dates = rows.map((r) => r.date);
    const activeKeys = VIEW_PRESETS[state.view] || VIEW_PRESETS.agg;

    const markLineData = [
      {
        yAxis: 100,
        lineStyle: { color: "#64748b", type: "dashed", width: 1.2 },
        label: { formatter: "100", position: "end", color: "#475569", fontSize: 11 }
      }
    ];

    if (state.showEvents) {
      KEY_EVENTS.forEach((ev) => {
        markLineData.push({
          xAxis: ev.date,
          lineStyle: { color: "#cbd5e1", type: "dotted", width: 1.1 },
          label: {
            formatter: ev[state.lang],
            position: "insideEndTop",
            color: "#475569",
            fontSize: 10,
            backgroundColor: "rgba(248,250,252,0.85)",
            padding: [2, 4],
            borderRadius: 3
          }
        });
      });
    }

    const seriesList = activeKeys.map((key, idx) => {
      const meta = SERIES_META[key];
      const rawVals = rows.map((r) => r[key]);
      const vals = movingAverage(rawVals, state.ma);
      const sObj = {
        name: meta[state.lang],
        type: "line",
        data: vals,
        showSymbol: false,
        smooth: state.ma > 1 ? 0.25 : false,
        lineStyle: {
          color: meta.color,
          width: meta.width,
          type: meta.type === "dashed" && activeKeys.length > 2 ? "dashed" : "solid"
        },
        itemStyle: { color: meta.color },
        emphasis: { focus: "series" }
      };
      if (idx === 0) {
        sObj.markLine = {
          symbol: ["none", "none"],
          silent: true,
          data: markLineData
        };
      }
      return sObj;
    });

    chartInstance.setOption(
      {
        animationDuration: 350,
        tooltip: {
          trigger: "axis",
          backgroundColor: "rgba(15, 23, 42, 0.94)",
          borderWidth: 0,
          textStyle: { color: "#f8fafc", fontSize: 12 },
          axisPointer: { type: "cross" }
        },
        legend: {
          top: 4,
          textStyle: { color: "#1e293b", fontSize: 12, fontWeight: 600 }
        },
        grid: { left: 52, right: 28, top: 48, bottom: 68 },
        xAxis: {
          type: "category",
          data: dates,
          boundaryGap: false,
          axisLine: { lineStyle: { color: "#cbd5e1" } },
          axisLabel: { color: "#475569", fontSize: 11 }
        },
        yAxis: {
          type: "value",
          splitLine: { lineStyle: { color: "#f1f5f9" } },
          axisLabel: { color: "#475569", fontSize: 11 }
        },
        dataZoom: [
          { type: "inside", start: getZoomStart(), end: 100 },
          {
            type: "slider",
            start: getZoomStart(),
            end: 100,
            height: 24,
            bottom: 12,
            borderColor: "#e2e8f0",
            fillerColor: "rgba(29, 78, 216, 0.12)"
          }
        ],
        series: seriesList
      },
      true
    );
  }

  // Year filter & Monthly Table
  const selYear = document.getElementById("sel-year");
  const selSort = document.getElementById("sel-sort");
  const tbody = document.getElementById("monthly-tbody");
  const rowCountLabel = document.getElementById("row-count-label");

  function populateYearDropdown() {
    const prevVal = selYear.value || "all";
    const years = Array.from(new Set(rows.map((r) => r.year))).sort((a, b) => b - a);
    selYear.innerHTML =
      `<option value="all">${I18N[state.lang].all_years}</option>` +
      years.map((y) => `<option value="${y}">${y}</option>`).join("");
    selYear.value = prevVal;
  }

  function renderTable() {
    const yr = selYear.value;
    const ord = selSort.value;
    let filtered = yr === "all" ? rows.slice() : rows.filter((r) => String(r.year) === yr);
    if (ord === "desc") filtered.reverse();

    const cellFmt = (v) => `<td class="${v >= 150 ? "high-epu" : ""}">${v.toFixed(2)}</td>`;
    tbody.innerHTML = filtered
      .map(
        (r) => `
        <tr>
          <td>${r.date}</td>
          ${cellFmt(r.EPU_GB_N)}
          ${cellFmt(r.EPU_GB_R)}
          ${cellFmt(r.EPU_GB_A)}
          ${cellFmt(r.EPU_DG_N)}
          ${cellFmt(r.EPU_DG_R)}
          ${cellFmt(r.EPU_DG_A)}
        </tr>
      `
      )
      .join("");
    rowCountLabel.textContent = `${I18N[state.lang].rows_shown}: ${filtered.length}`;
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });
    populateYearDropdown();
    renderKPIs();
    renderChart();
    renderTable();
  }

  // Event bindings
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  document.querySelectorAll(".chip[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".chip[data-view]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.view = btn.getAttribute("data-view");
      renderChart();
    });
  });

  document.querySelectorAll("#smooth-group .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#smooth-group .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.ma = Number(btn.getAttribute("data-ma"));
      renderChart();
    });
  });

  document.querySelectorAll("#range-group .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#range-group .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.range = btn.getAttribute("data-range");
      renderChart();
    });
  });

  document.getElementById("chk-events").addEventListener("change", (e) => {
    state.showEvents = e.target.checked;
    renderChart();
  });

  document.getElementById("btn-export-png").addEventListener("click", () => {
    if (!chartInstance) return;
    const url = chartInstance.getDataURL({ type: "png", pixelRatio: 2, backgroundColor: "#ffffff" });
    const a = document.createElement("a");
    a.href = url;
    a.download = `EPU_DG_GB_${state.view}.png`;
    a.click();
  });

  selYear.addEventListener("change", renderTable);
  selSort.addEventListener("change", renderTable);

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-copy-target");
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;
      navigator.clipboard.writeText(targetEl.textContent.trim()).then(() => {
        const orig = I18N[state.lang].btn_copy;
        btn.textContent = I18N[state.lang].copied;
        setTimeout(() => {
          btn.textContent = I18N[state.lang].btn_copy || orig;
        }, 1600);
      });
    });
  });

  // Initial render
  applyLanguage("ko");
})();
