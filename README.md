# 대구·경북 경제정책 불확실성 지수 (EPU-DG & EPU-GB)

**Daegu–Gyeongbuk Regional Economic Policy Uncertainty Index (`2007.01 – 2026.09`)**

- **Web Portal**: [https://hwangsy0012.github.io/epu-dg-gb/](https://hwangsy0012.github.io/epu-dg-gb/)
- **Authors**: 황성윤 · 정태훈 (Seongyoon Hwang · Taehun Jung)
- **Coverage**: 2007년 1월 ~ 2026년 9월 (월별, 총 237개월 / Monthly, 237 observations)
- **Normalization**: 2007년 1월 ~ 2025년 12월 (228개월) 평균 = `100`

---

## 1. 지수 구성 (Index Structure)

본 웹페이지는 대구·경북 권역 7개 지방일간지 보도를 소형 대규모 언어모델(sLLM)로 문맥 분류하고 합산 비율(Pooling Ratio; Baker, Davis, and Levy, 2022) 방식으로 집계한 월별 지수 추이와 비교 시각화를 제공합니다.

| 코드 (Code) | 대상 지역 (Region) | 구분 | 설명 (국문) | Description (English) |
| :--- | :--- | :---: | :--- | :--- |
| `EPU-DG-N` | 대구광역시 | N | 중앙정부에서 기인한 대구의 불확실성 | Uncertainty in Daegu originating from the central government |
| `EPU-GB-N` | 경상북도 | N | 중앙정부에서 기인한 경북의 불확실성 | Uncertainty in Gyeongbuk originating from the central government |
| `EPU-DG-R` | 대구광역시 | R | 대구시 및 지자체에서 기인한 대구의 불확실성 | Uncertainty in Daegu originating from Daegu City and local governments |
| `EPU-GB-R` | 경상북도 | R | 경북도 및 지자체에서 기인한 경북의 불확실성 | Uncertainty in Gyeongbuk originating from Gyeongbuk Province and local governments |
| `EPU-DG-A` | 대구광역시 | A | N과 R의 통합 | Integration of N and R |
| `EPU-GB-A` | 경상북도 | A | N과 R의 통합 | Integration of N and R |

---

## 2. 참조 논문 및 인용 안내 (Reference Paper & Citation)

본 지수 및 방법론을 참조하실 경우 아래 논문을 인용해 주시기 바랍니다.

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
