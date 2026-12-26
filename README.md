# 대구·경북 경제정책 불확실성 지수 (EPU-GB & EPU-DG)

**Daegu–Gyeongbuk Regional Economic Policy Uncertainty Index (`2007.01 – 2026.09`)**

- **Web Portal**: [https://hwangsy0012.github.io/epu-dg-gb/](https://hwangsy0012.github.io/epu-dg-gb/)
- **Authors**: 황성윤 · 정태훈 (Seongyoon Hwang · Taehun Jung)
- **Coverage**: 2007년 1월 ~ 2026년 9월 (월별, 총 237개월 / Monthly, 237 observations)
- **Normalization**: 2007년 1월 ~ 2025년 12월 (228개월) 평균 = `100`

---

## 1. 공개 지수 구성 (Released Indices)

본 저장소는 대구·경북 권역 7개 지방일간지 보도를 소형 대규모 언어모델(sLLM)로 문맥 분류하고 합산 비율(Pooling Ratio; Baker, Davis, and Levy, 2022) 방식으로 집계한 **주력 6개 월별 지수**를 제공합니다.

| 코드 (Series) | 지수명 (국문) | Description (English) |
| :--- | :--- | :--- |
| `EPU-GB-N` | 경상북도 중앙·대외 정책 기인 불확실성 지수 | Gyeongbuk Central & External Policy EPU |
| `EPU-GB-R` | 경상북도 지자체 행정 기인 불확실성 지수 | Gyeongbuk Local Government Administration EPU |
| `EPU-GB-A` | 경상북도 통합 경제정책 불확실성 지수 | Gyeongbuk Aggregate EPU |
| `EPU-DG-N` | 대구광역시 중앙·대외 정책 기인 불확실성 지수 | Daegu Central & External Policy EPU |
| `EPU-DG-R` | 대구광역시 지자체 행정 기인 불확실성 지수 | Daegu Local Government Administration EPU |
| `EPU-DG-A` | 대구광역시 통합 경제정책 불확실성 지수 | Daegu Aggregate EPU |

---

## 2. 데이터 파일 (Data Files)

- [`data/EPU_DG_GB_Monthly_Index.xlsx`](./data/EPU_DG_GB_Monthly_Index.xlsx): 월별 6개 지수 시트(`EPU_Monthly_Index`) 및 메타데이터·인용 안내 시트(`Metadata_and_Citation`)
- [`data/EPU_DG_GB_Monthly_Index.csv`](./data/EPU_DG_GB_Monthly_Index.csv): UTF-8 CSV (`date, year, month, EPU_GB_N, EPU_GB_R, EPU_GB_A, EPU_DG_N, EPU_DG_R, EPU_DG_A`)
- [`data/epu_dg_gb.json`](./data/epu_dg_gb.json): 웹 시각화 및 프로그래밍 연동용 JSON 데이터

---

## 3. 참조 논문 및 인용 안내 (Reference Paper & Citation)

본 지수 및 방법론을 활용하실 경우 아래 논문을 인용해 주시기 바랍니다.

- **국문 인용**:
  > 황성윤·정태훈 (2026), 「경상북도 경제정책 불확실성 지수의 측정」, 『통계연구』, 제31권 제4호, 139-169. https://doi.org/10.22886/jkos.2026.31.4.139

- **English Citation (APA)**:
  > Hwang, S., & Jung, T. (2026). Measuring Economic Policy Uncertainty in Gyeongsangbuk-do. *Journal of The Korean Official Statistics*, 31(4), 139–169. https://doi.org/10.22886/jkos.2026.31.4.139

- **BibTeX**:
  ```bibtex
  @article{hwang2026epugb,
    title   = {Measuring Economic Policy Uncertainty in Gyeongsangbuk-do},
    author  = {Hwang, Seongyoon and Jung, Taehun},
    journal = {Journal of The Korean Official Statistics},
    volume  = {31},
    number  = {4},
    pages   = {139--169},
    year    = {2026},
    doi     = {10.22886/jkos.2026.31.4.139},
    url     = {https://doi.org/10.22886/jkos.2026.31.4.139}
  }
  ```
