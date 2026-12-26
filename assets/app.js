/* Daegu-Gyeongbuk EPU Academic Portal: 4-Panel Opening View + Comparison Explorer */
(function () {
  "use strict";

  const payload = window.EPU_RELEASE_DATA;
  if (!payload || !Array.isArray(payload.data)) {
    console.error("EPU series payload is missing.");
    return;
  }

  const rows = payload.data;

  const I18N = {
    ko: {
      nav_brand: "대구·경북 경제정책 불확실성 지수",
      nav_quad: "원천별 개별 지수",
      nav_compare: "시계열 비교",
      nav_methodology: "지수 구성·방법론",
      nav_citation: "참조 논문·인용",
      hero_pill: "Regional Economic Policy Uncertainty · 2007.01 – 2026.09",
      hero_authors: "저자: 황성윤 · 정태훈",
      hero_base: "기준: 2007.01–2025.12 평균 = 100",
      hero_title: "대구·경북 경제정책 불확실성 지수",
      hero_subtitle:
        "대구·경북 7개 지방일간지 보도를 소형 대규모 언어모델(sLLM)로 문맥 판별하고 합산 비율(Pooling Ratio) 산식으로 집계한 지역별·원천별 월별 지수입니다.",
      quad_heading: "지역·원천별 개별 지수 추이 (EPU-GB-N · EPU-GB-R · EPU-DG-N · EPU-DG-R)",
      q_title_gbn: "경상북도 중앙·대외 정책 기인 지수",
      q_title_gbr: "경상북도 지자체 행정 기인 지수",
      q_title_dgn: "대구광역시 중앙·대외 정책 기인 지수",
      q_title_dgr: "대구광역시 지자체 행정 기인 지수",
      quad_footnote:
        "주: 4개 패널은 시점 마우스 오버 및 구간 확대가 상호 동기화되어 있으며, 각 패널의 점선(100)은 기준기간(2007.01–2025.12) 평균을 나타냅니다. 아래 섹션에서 통합 지수(EPU-GB-A, EPU-DG-A)를 포함한 지역·원천 간 직접 비교 화면을 확인할 수 있습니다.",
      kpi_heading: "지수 최신 현황 (2026년 9월 기준)",
      kpi_note: "기준기간(2007.01–2025.12) 평균 = 100",
      chart_eyebrow: "TIME-SERIES COMPARISON",
      chart_title: "대구·경북 지수 시계열 비교",
      view_agg: "통합 비교 (GB-A vs DG-A)",
      view_nat: "중앙·대외 비교 (GB-N vs DG-N)",
      view_reg: "지자체 행정 비교 (GB-R vs DG-R)",
      view_gb: "경북 지수 비교 (GB-A · N · R)",
      view_dg: "대구 지수 비교 (DG-A · N · R)",
      view_all: "전체 지수 비교",
      ctrl_smooth: "표시 방식",
      ma_1: "월별 원지수",
      ma_3: "3개월 이동평균",
      ma_6: "6개월 이동평균",
      ctrl_range: "조회 구간",
      range_all: "전체 (07–26)",
      range_10y: "최근 10년",
      range_5y: "최근 5년",
      range_3y: "최근 3년",
      ctrl_events: "주요 사건선",
      chart_footnote:
        "주: 하단 슬라이더나 마우스 휠로 특정 기간을 확대할 수 있으며, 상단 범례를 클릭해 개별 지수를 선택적으로 비교할 수 있습니다.",
      meth_eyebrow: "INDEX TAXONOMY & METHODOLOGY",
      meth_title: "지수 체계 및 산출 방법론",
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
      cite_eyebrow: "REFERENCE PAPER & CITATION",
      cite_title: "참조 논문 및 인용 안내",
      btn_open_doi: "논문 DOI 바로가기 ↗",
      cite_kr_label: "국문 인용 (예시 논문)",
      cite_en_label: "English Citation (APA)",
      btn_copy: "복사",
      copied: "복사됨 ✓",
      footer_title: "대구·경북 경제정책 불확실성 지수 (EPU-GB & EPU-DG)",
      footer_authors: "저자: 황성윤 (경북연구원) · 정태훈 (경북대학교)",
      mom_label: "전월비",
      peak_label: "최고"
    },
    en: {
      nav_brand: "Daegu–Gyeongbuk EPU Index",
      nav_quad: "Individual Series",
      nav_compare: "Comparison",
      nav_methodology: "Methodology",
      nav_citation: "Reference & Citation",
      hero_pill: "Regional Economic Policy Uncertainty · 2007.01 – 2026.09",
      hero_authors: "Authors: Seongyoon Hwang · Taehun Jung",
      hero_base: "Base: 2007.01–2025.12 Mean = 100",
      hero_title: "Daegu–Gyeongbuk Economic Policy Uncertainty Index",
      hero_subtitle:
        "Monthly regional Economic Policy Uncertainty indices for Gyeongsangbuk-do (EPU-GB) and Daegu Metropolitan City (EPU-DG), constructed from seven local daily newspapers via sLLM context classification and Baker, Davis, and Levy (2022) pooling aggregation.",
      quad_heading: "Individual Source-Specific Indices (EPU-GB-N · EPU-GB-R · EPU-DG-N · EPU-DG-R)",
      q_title_gbn: "Gyeongbuk Central & External Policy EPU",
      q_title_gbr: "Gyeongbuk Local Administration EPU",
      q_title_dgn: "Daegu Central & External Policy EPU",
      q_title_dgr: "Daegu Local Administration EPU",
      quad_footnote:
        "Note: Cursor hover and zoom ranges are synchronized across all four panels. The dashed line (100) denotes the 2007.01–2025.12 baseline mean. Scroll down for direct cross-regional and aggregate index comparisons.",
      kpi_heading: "Latest Index Snapshot (September 2026)",
      kpi_note: "Normalized to 2007.01–2025.12 mean = 100",
      chart_eyebrow: "TIME-SERIES COMPARISON",
      chart_title: "Daegu–Gyeongbuk Index Comparison",
      view_agg: "Aggregate (GB-A vs DG-A)",
      view_nat: "Central/External (GB-N vs DG-N)",
      view_reg: "Local Admin (GB-R vs DG-R)",
      view_gb: "Gyeongbuk Indices (GB-A · N · R)",
      view_dg: "Daegu Indices (DG-A · N · R)",
      view_all: "All Indices",
      ctrl_smooth: "Display",
      ma_1: "Monthly Raw",
      ma_3: "3M Moving Avg",
      ma_6: "6M Moving Avg",
      ctrl_range: "Window",
      range_all: "Full (07–26)",
      range_10y: "Last 10Y",
      range_5y: "Last 5Y",
      range_3y: "Last 3Y",
      ctrl_events: "Key Events",
      chart_footnote:
        "Note: Drag the bottom slider or scroll to zoom into specific periods, and click legend items to toggle individual indices.",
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
        "Following Baker, Davis, and Levy (2022), monthly uncertainty counts and total eligible article counts are pooled across active newspapers before normalizing each index to a mean of 100 over 2007.01–2025.12.",
      tx_col_code: "Index Code",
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
      cite_eyebrow: "REFERENCE PAPER & CITATION",
      cite_title: "Reference Paper & How to Cite",
      btn_open_doi: "Open DOI Article ↗",
      cite_kr_label: "Korean Citation (Example Paper)",
      cite_en_label: "English Citation (APA)",
      btn_copy: "Copy",
      copied: "Copied ✓",
      footer_title: "Daegu–Gyeongbuk Economic Policy Uncertainty Index (EPU-GB & EPU-DG)",
      footer_authors: "Authors: Seongyoon Hwang (Gyeongbuk Development Institute) · Taehun Jung (Kyungpook National University)",
      mom_label: "MoM",
      peak_label: "Peak"
    }
  };

  const SERIES_META = {
    EPU_GB_N: {
      code: "EPU-GB-N",
      region: "gb",
      ko: "경북 중앙·대외 (GB-N)",
      en: "Gyeongbuk Central/Ext (GB-N)",
      color: "#1d4ed8",
      areaStart: "rgba(29, 78, 216, 0.16)",
      areaEnd: "rgba(29, 78, 216, 0.01)",
      width: 2.1,
      type: "solid"
    },
    EPU_GB_R: {
      code: "EPU-GB-R",
      region: "gb",
      ko: "경북 지자체 (GB-R)",
      en: "Gyeongbuk Local Admin (GB-R)",
      color: "#0284c7",
      areaStart: "rgba(2, 132, 199, 0.16)",
      areaEnd: "rgba(2, 132, 199, 0.01)",
      width: 2.0,
      type: "dashed"
    },
    EPU_DG_N: {
      code: "EPU-DG-N",
      region: "dg",
      ko: "대구 중앙·대외 (DG-N)",
      en: "Daegu Central/Ext (DG-N)",
      color: "#dc2626",
      areaStart: "rgba(220, 38, 38, 0.16)",
      areaEnd: "rgba(220, 38, 38, 0.01)",
      width: 2.1,
      type: "solid"
    },
    EPU_DG_R: {
      code: "EPU-DG-R",
      region: "dg",
      ko: "대구 지자체 (DG-R)",
      en: "Daegu Local Admin (DG-R)",
      color: "#ea580c",
      areaStart: "rgba(234, 88, 12, 0.16)",
      areaEnd: "rgba(234, 88, 12, 0.01)",
      width: 2.0,
      type: "dashed"
    },
    EPU_GB_A: {
      code: "EPU-GB-A",
      region: "gb",
      ko: "경북 통합 (GB-A)",
      en: "Gyeongbuk Aggregate (GB-A)",
      color: "#1e3a8a",
      width: 2.6,
      type: "solid"
    },
    EPU_DG_A: {
      code: "EPU-DG-A",
      region: "dg",
      ko: "대구 통합 (DG-A)",
      en: "Daegu Aggregate (DG-A)",
      color: "#991b1b",
      width: 2.6,
      type: "solid"
    }
  };

  const QUAD_KEYS = ["EPU_GB_N", "EPU_GB_R", "EPU_DG_N", "EPU_DG_R"];

  const VIEW_PRESETS = {
    agg: ["EPU_GB_A", "EPU_DG_A"],
    nat: ["EPU_GB_N", "EPU_DG_N"],
    reg: ["EPU_GB_R", "EPU_DG_R"],
    gb: ["EPU_GB_A", "EPU_GB_N", "EPU_GB_R"],
    dg: ["EPU_DG_A", "EPU_DG_N", "EPU_DG_R"],
    all: ["EPU_GB_A", "EPU_DG_A", "EPU_GB_N", "EPU_DG_N", "EPU_GB_R", "EPU_DG_R"]
  };

  const KEY_EVENTS = [
    { date: "2008-10", ko: "글로벌 금융위기", en: "2008 GFC" },
    { date: "2016-07", ko: "사드·신공항", en: "THAAD/Airport" },
    { date: "2017-11", ko: "포항 지진", en: "Pohang Quake" },
    { date: "2020-02", ko: "코로나19", en: "COVID-19" },
    { date: "2024-12", ko: "계엄·탄핵 정국", en: "Political Crisis" },
    { date: "2026-02", ko: "행정통합 협상", en: "Integration Talks" }
  ];

  let state = {
    lang: "ko",
    // First-screen 4-panel controls
    qMa: 1,
    qRange: "all",
    qEvents: true,
    // Comparison section controls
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

  function calcZoomStart(rangeCode) {
    const total = rows.length;
    if (rangeCode === "10y") return Math.max(0, Math.round(((total - 120) / total) * 100));
    if (rangeCode === "5y") return Math.max(0, Math.round(((total - 60) / total) * 100));
    if (rangeCode === "3y") return Math.max(0, Math.round(((total - 36) / total) * 100));
    return 0;
  }

  // Render header mini-stats inside each of the 4 panels
  function renderQuadStats() {
    const t = I18N[state.lang];
    const last = rows[rows.length - 1];
    const prev = rows[rows.length - 2];

    QUAD_KEYS.forEach((key) => {
      const box = document.getElementById("qstat-" + key);
      if (!box) return;
      const val = last[key];
      const diff = val - prev[key];
      const sign = diff >= 0 ? "+" : "";
      const cls = diff >= 0 ? "up" : "down";
      box.innerHTML = `
        <div class="quad-stat-val">${val.toFixed(1)}</div>
        <div class="quad-stat-sub">${last.date} (<span class="${cls}">${sign}${diff.toFixed(1)}</span>)</div>
      `;
    });
  }

  // Render Snapshot KPI cards in Comparison section
  function renderKPIs() {
    const t = I18N[state.lang];
    const grid = document.getElementById("kpi-grid");
    const last = rows[rows.length - 1];
    const prev = rows[rows.length - 2];
    const order = ["EPU_GB_N", "EPU_GB_R", "EPU_GB_A", "EPU_DG_N", "EPU_DG_R", "EPU_DG_A"];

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

  // Initialize 4 Quad Charts + 1 Comparison Chart
  const quadCharts = {};
  let compChart = null;

  if (window.echarts) {
    const groupList = [];
    QUAD_KEYS.forEach((key) => {
      const el = document.getElementById("chart-" + key);
      if (el) {
        const inst = window.echarts.init(el);
        quadCharts[key] = inst;
        groupList.push(inst);
      }
    });
    if (groupList.length === 4) {
      window.echarts.connect(groupList);
    }

    const compEl = document.getElementById("epu-chart");
    if (compEl) {
      compChart = window.echarts.init(compEl);
    }

    window.addEventListener("resize", () => {
      Object.values(quadCharts).forEach((c) => c && c.resize());
      if (compChart) compChart.resize();
    });
  }

  function renderQuadCharts() {
    if (!window.echarts) return;
    const dates = rows.map((r) => r.date);
    const zStart = calcZoomStart(state.qRange);

    QUAD_KEYS.forEach((key) => {
      const inst = quadCharts[key];
      if (!inst) return;
      const meta = SERIES_META[key];
      const vals = movingAverage(
        rows.map((r) => r[key]),
        state.qMa
      );

      const markLines = [
        {
          yAxis: 100,
          lineStyle: { color: "#64748b", type: "dashed", width: 1.1 },
          label: { formatter: "100", position: "end", color: "#64748b", fontSize: 10 }
        }
      ];

      if (state.qEvents) {
        KEY_EVENTS.forEach((ev) => {
          markLines.push({
            xAxis: ev.date,
            lineStyle: { color: "#cbd5e1", type: "dotted", width: 1 },
            label: {
              formatter: ev[state.lang],
              position: "insideEndTop",
              color: "#64748b",
              fontSize: 9,
              backgroundColor: "rgba(255,255,255,0.82)",
              padding: [1, 3]
            }
          });
        });
      }

      inst.setOption(
        {
          animationDuration: 300,
          tooltip: {
            trigger: "axis",
            backgroundColor: "rgba(15, 23, 42, 0.93)",
            borderWidth: 0,
            textStyle: { color: "#f8fafc", fontSize: 11.5 },
            axisPointer: { type: "line" }
          },
          grid: { left: 42, right: 26, top: 18, bottom: 26 },
          xAxis: {
            type: "category",
            data: dates,
            boundaryGap: false,
            axisLine: { lineStyle: { color: "#cbd5e1" } },
            axisLabel: { color: "#475569", fontSize: 10.5 }
          },
          yAxis: {
            type: "value",
            min: 0,
            splitNumber: 4,
            splitLine: { lineStyle: { color: "#f1f5f9" } },
            axisLabel: { color: "#475569", fontSize: 10.5 }
          },
          dataZoom: [{ type: "inside", start: zStart, end: 100 }],
          series: [
            {
              name: meta.code,
              type: "line",
              data: vals,
              showSymbol: false,
              smooth: state.qMa > 1 ? 0.22 : false,
              lineStyle: { color: meta.color, width: 1.9 },
              itemStyle: { color: meta.color },
              areaStyle: {
                color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: meta.areaStart },
                  { offset: 1, color: meta.areaEnd }
                ])
              },
              markLine: {
                symbol: ["none", "none"],
                silent: true,
                data: markLines
              }
            }
          ]
        },
        true
      );
    });
  }

  function renderComparisonChart() {
    if (!compChart) return;
    const dates = rows.map((r) => r.date);
    const activeKeys = VIEW_PRESETS[state.view] || VIEW_PRESETS.agg;
    const zStart = calcZoomStart(state.range);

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
      const vals = movingAverage(
        rows.map((r) => r[key]),
        state.ma
      );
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

    compChart.setOption(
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
          { type: "inside", start: zStart, end: 100 },
          {
            type: "slider",
            start: zStart,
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
    renderQuadStats();
    renderQuadCharts();
    renderKPIs();
    renderComparisonChart();
  }

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  // First-screen 4-panel controls
  document.querySelectorAll("#quad-smooth-group .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#quad-smooth-group .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.qMa = Number(btn.getAttribute("data-qma"));
      renderQuadCharts();
    });
  });

  document.querySelectorAll("#quad-range-group .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#quad-range-group .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.qRange = btn.getAttribute("data-qrange");
      renderQuadCharts();
    });
  });

  document.getElementById("chk-quad-events").addEventListener("change", (e) => {
    state.qEvents = e.target.checked;
    renderQuadCharts();
  });

  // Comparison chart controls
  document.querySelectorAll(".chip[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".chip[data-view]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.view = btn.getAttribute("data-view");
      renderComparisonChart();
    });
  });

  document.querySelectorAll("#smooth-group .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#smooth-group .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.ma = Number(btn.getAttribute("data-ma"));
      renderComparisonChart();
    });
  });

  document.querySelectorAll("#range-group .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#range-group .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.range = btn.getAttribute("data-range");
      renderComparisonChart();
    });
  });

  document.getElementById("chk-events").addEventListener("change", (e) => {
    state.showEvents = e.target.checked;
    renderComparisonChart();
  });

  // Citation copy buttons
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

  applyLanguage("ko");
})();
