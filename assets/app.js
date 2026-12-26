/* Daegu-Gyeongbuk EPU Academic Portal: 4-Panel Opening View + 5-Preset Comparison Explorer */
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
      nav_quad: "개별 지수",
      nav_compare: "시계열 비교",
      nav_methodology: "지수 구성·방법론",
      nav_citation: "참조 논문·인용",
      hero_pill: "Regional Economic Policy Uncertainty · 2007.01 – 2026.09",
      hero_authors: "저자: 황성윤 · 정태훈",
      hero_base: "기준: 2007.01–2025.12 평균 = 100",
      hero_title: "대구·경북 경제정책 불확실성 지수",
      hero_subtitle:
        "대구·경북 7개 지방일간지 보도를 소형 대규모 언어모델(sLLM)로 문맥 판별하고 합산 비율(Pooling Ratio) 산식으로 집계한 지역별·원천별 월별 지수입니다.",
      quad_heading: "개별 지수 추이 (1행: EPU-DG-N · EPU-GB-N / 2행: EPU-DG-R · EPU-GB-R)",
      q_title_dgn: "중앙정부에서 기인한 대구의 불확실성",
      q_title_gbn: "중앙정부에서 기인한 경북의 불확실성",
      q_title_dgr: "대구시 및 지자체에서 기인한 대구의 불확실성",
      q_title_gbr: "경북도 및 지자체에서 기인한 경북의 불확실성",
      quad_footnote:
        "주: 4개 패널은 시점 마우스 오버 및 구간 확대가 상호 동기화되어 있으며, 각 패널의 점선(100)은 기준기간(2007.01–2025.12) 평균을 나타냅니다. 아래 섹션에서 지수 간 직접 비교 화면을 확인할 수 있습니다.",
      chart_eyebrow: "TIME-SERIES COMPARISON",
      chart_title: "대구·경북 지수 시계열 비교",
      view_nat: "N끼리 비교 (DG-N vs GB-N)",
      view_reg: "R끼리 비교 (DG-R vs GB-R)",
      view_agg: "A끼리 비교 (DG-A vs GB-A)",
      view_gb_nr: "경북 지수 (N, R)",
      view_dg_nr: "대구 지수 (N, R)",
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
        "주: 하단 슬라이더나 마우스 휠로 특정 기간을 확대할 수 있으며, 상단 범례를 클릭해 개별 지수를 선택적으로 표시할 수 있습니다.",
      meth_eyebrow: "INDEX TAXONOMY & METHODOLOGY",
      meth_title: "지수 체계 및 산출 방법론",
      m1_title: "지역 일간지 코퍼스",
      m1_desc:
        "대구·경북 권역 7개 지방일간지(경북도민일보, 경북매일신문, 경북일보, 대구신문, 대구일보, 매일신문, 영남일보)의 2007년 1월~2026년 9월(237개월) 기사를 대상으로 문화·스포츠면을 제외한 적격 보도 모집단을 구축하고 중복 기사를 정제합니다.",
      m2_title: "sLLM 문맥 판별 및 원천 분리",
      m2_desc:
        "단순 키워드 빈도 집계에서 발생하는 위양성(불확실성 해소 보도 혼입 등)을 극복하기 위해 소형 대규모 언어모델(sLLM)로 기사 문맥을 판독하고, 중앙정부에서 기인한 불확실성(N), 시·도 및 지자체에서 기인한 불확실성(R), 그리고 N과 R의 통합(A)으로 구분합니다.",
      m3_title: "합산 비율(Pooling Ratio) 산식",
      m3_desc:
        "개별 신문사 분모 급변에 따른 잡음 증폭을 억제하기 위해 Baker, Davis, and Levy(2022)의 합산 비율 방식을 적용하여 매월 수록 일간지 전체 기사 합 대비 불확실성 기사 합의 비율을 산출한 뒤, 2007~2025년 평균이 100이 되도록 정규화합니다.",
      tx_col_code: "지수 코드",
      tx_col_region: "대상 지역",
      tx_col_source: "구분",
      tx_col_desc: "설명",
      reg_dg: "대구광역시",
      reg_gb: "경상북도",
      desc_dgn: "중앙정부에서 기인한 대구의 불확실성",
      desc_gbn: "중앙정부에서 기인한 경북의 불확실성",
      desc_dgr: "대구시 및 지자체에서 기인한 대구의 불확실성",
      desc_gbr: "경북도 및 지자체에서 기인한 경북의 불확실성",
      desc_dga: "N과 R의 통합",
      desc_gba: "N과 R의 통합",
      cite_eyebrow: "REFERENCE PAPER & CITATION",
      cite_title: "참조 논문 및 인용 안내",
      btn_open_doi: "논문 DOI 바로가기 ↗",
      cite_kr_label: "국문 인용 (예시 논문)",
      cite_en_label: "English Citation (APA)",
      btn_copy: "복사",
      copied: "복사됨 ✓",
      footer_title: "대구·경북 경제정책 불확실성 지수 (EPU-DG & EPU-GB)",
      footer_authors: "저자: 황성윤 (경북연구원) · 정태훈 (경북대학교)"
    },
    en: {
      nav_brand: "Daegu–Gyeongbuk EPU Index",
      nav_quad: "Individual Indices",
      nav_compare: "Comparison",
      nav_methodology: "Methodology",
      nav_citation: "Reference & Citation",
      hero_pill: "Regional Economic Policy Uncertainty · 2007.01 – 2026.09",
      hero_authors: "Authors: Seongyoon Hwang · Taehun Jung",
      hero_base: "Base: 2007.01–2025.12 Mean = 100",
      hero_title: "Daegu–Gyeongbuk Economic Policy Uncertainty Index",
      hero_subtitle:
        "Monthly regional Economic Policy Uncertainty indices for Daegu Metropolitan City (EPU-DG) and Gyeongsangbuk-do (EPU-GB), constructed from seven local daily newspapers via sLLM context classification and Baker, Davis, and Levy (2022) pooling aggregation.",
      quad_heading: "Individual Indices (Row 1: EPU-DG-N · EPU-GB-N / Row 2: EPU-DG-R · EPU-GB-R)",
      q_title_dgn: "Uncertainty in Daegu originating from the central government",
      q_title_gbn: "Uncertainty in Gyeongbuk originating from the central government",
      q_title_dgr: "Uncertainty in Daegu originating from Daegu City and local governments",
      q_title_gbr: "Uncertainty in Gyeongbuk originating from Gyeongbuk Province and local governments",
      quad_footnote:
        "Note: Cursor hover and zoom ranges are synchronized across all four panels. The dashed line (100) denotes the 2007.01–2025.12 baseline mean. Scroll down for direct index comparisons.",
      chart_eyebrow: "TIME-SERIES COMPARISON",
      chart_title: "Daegu–Gyeongbuk Index Comparison",
      view_nat: "Compare N (DG-N vs GB-N)",
      view_reg: "Compare R (DG-R vs GB-R)",
      view_agg: "Compare A (DG-A vs GB-A)",
      view_gb_nr: "Gyeongbuk Index (N, R)",
      view_dg_nr: "Daegu Index (N, R)",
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
        "An open-weight small large language model (sLLM) evaluates article context to exclude uncertainty-resolution reports and classifies uncertainty into central-government origin (N), municipal/local-government origin (R), and the integration of N and R (A).",
      m3_title: "Pooling Ratio Aggregation",
      m3_desc:
        "Following Baker, Davis, and Levy (2022), monthly uncertainty counts and total eligible article counts are pooled across active newspapers before normalizing each index to a mean of 100 over 2007.01–2025.12.",
      tx_col_code: "Index Code",
      tx_col_region: "Region",
      tx_col_source: "Type",
      tx_col_desc: "Description",
      reg_dg: "Daegu Metropolitan City",
      reg_gb: "Gyeongsangbuk-do",
      desc_dgn: "Uncertainty in Daegu originating from the central government",
      desc_gbn: "Uncertainty in Gyeongbuk originating from the central government",
      desc_dgr: "Uncertainty in Daegu originating from Daegu City and local governments",
      desc_gbr: "Uncertainty in Gyeongbuk originating from Gyeongbuk Province and local governments",
      desc_dga: "Integration of N and R",
      desc_gba: "Integration of N and R",
      cite_eyebrow: "REFERENCE PAPER & CITATION",
      cite_title: "Reference Paper & How to Cite",
      btn_open_doi: "Open DOI Article ↗",
      cite_kr_label: "Korean Citation (Example Paper)",
      cite_en_label: "English Citation (APA)",
      btn_copy: "Copy",
      copied: "Copied ✓",
      footer_title: "Daegu–Gyeongbuk Economic Policy Uncertainty Index (EPU-DG & EPU-GB)",
      footer_authors: "Authors: Seongyoon Hwang (Gyeongbuk Development Institute) · Taehun Jung (Kyungpook National University)"
    }
  };

  const SERIES_META = {
    EPU_DG_N: {
      code: "EPU-DG-N",
      region: "dg",
      ko: "EPU-DG-N (중앙정부 기인 · 대구)",
      en: "EPU-DG-N (Central Gov · Daegu)",
      color: "#dc2626",
      areaStart: "rgba(220, 38, 38, 0.16)",
      areaEnd: "rgba(220, 38, 38, 0.01)",
      width: 2.2,
      type: "solid"
    },
    EPU_GB_N: {
      code: "EPU-GB-N",
      region: "gb",
      ko: "EPU-GB-N (중앙정부 기인 · 경북)",
      en: "EPU-GB-N (Central Gov · Gyeongbuk)",
      color: "#1d4ed8",
      areaStart: "rgba(29, 78, 216, 0.16)",
      areaEnd: "rgba(29, 78, 216, 0.01)",
      width: 2.2,
      type: "solid"
    },
    EPU_DG_R: {
      code: "EPU-DG-R",
      region: "dg",
      ko: "EPU-DG-R (대구시 및 지자체 기인 · 대구)",
      en: "EPU-DG-R (Daegu City & Local Gov · Daegu)",
      color: "#ea580c",
      areaStart: "rgba(234, 88, 12, 0.16)",
      areaEnd: "rgba(234, 88, 12, 0.01)",
      width: 2.1,
      type: "solid"
    },
    EPU_GB_R: {
      code: "EPU-GB-R",
      region: "gb",
      ko: "EPU-GB-R (경북도 및 지자체 기인 · 경북)",
      en: "EPU-GB-R (Gyeongbuk & Local Gov · Gyeongbuk)",
      color: "#0284c7",
      areaStart: "rgba(2, 132, 199, 0.16)",
      areaEnd: "rgba(2, 132, 199, 0.01)",
      width: 2.1,
      type: "solid"
    },
    EPU_DG_A: {
      code: "EPU-DG-A",
      region: "dg",
      ko: "EPU-DG-A (N과 R의 통합 · 대구)",
      en: "EPU-DG-A (Integration of N & R · Daegu)",
      color: "#991b1b",
      width: 2.5,
      type: "solid"
    },
    EPU_GB_A: {
      code: "EPU-GB-A",
      region: "gb",
      ko: "EPU-GB-A (N과 R의 통합 · 경북)",
      en: "EPU-GB-A (Integration of N & R · Gyeongbuk)",
      color: "#1e3a8a",
      width: 2.5,
      type: "solid"
    }
  };

  // Row 1: EPU-DG-N, EPU-GB-N | Row 2: EPU-DG-R, EPU-GB-R
  const QUAD_KEYS = ["EPU_DG_N", "EPU_GB_N", "EPU_DG_R", "EPU_GB_R"];

  // Exact 5 Comparison Presets in Requested Order:
  // 1) N끼리 비교, 2) R끼리 비교, 3) A끼리 비교, 4) 경북 지수(N, R), 5) 대구 지수(N, R)
  const VIEW_PRESETS = {
    nat: ["EPU_DG_N", "EPU_GB_N"],
    reg: ["EPU_DG_R", "EPU_GB_R"],
    agg: ["EPU_DG_A", "EPU_GB_A"],
    gb_nr: ["EPU_GB_N", "EPU_GB_R"],
    dg_nr: ["EPU_DG_N", "EPU_DG_R"]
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
    qMa: 1,
    qRange: "all",
    qEvents: true,
    view: "nat",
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
    const activeKeys = VIEW_PRESETS[state.view] || VIEW_PRESETS.nat;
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

    const isIntraRegionNR = state.view === "gb_nr" || state.view === "dg_nr";

    const seriesList = activeKeys.map((key, idx) => {
      const meta = SERIES_META[key];
      const vals = movingAverage(
        rows.map((r) => r[key]),
        state.ma
      );
      const lineType = isIntraRegionNR && key.endsWith("_R") ? "dashed" : "solid";
      const sObj = {
        name: meta[state.lang],
        type: "line",
        data: vals,
        showSymbol: false,
        smooth: state.ma > 1 ? 0.25 : false,
        lineStyle: {
          color: meta.color,
          width: meta.width,
          type: lineType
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
    renderQuadCharts();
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
