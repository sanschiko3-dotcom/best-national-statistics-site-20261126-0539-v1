// Exact World Bank source values; no runtime network access.
export const WB = {
  "source": "World Bank Open Data (api.worldbank.org), World Development Indicators, fetched 2026-11-28, source last updated 2026-11-11",
  "country": {
    "code": "IDN",
    "name": "Indonesia"
  },
  "years": [
    2015,
    2016,
    2017,
    2018,
    2019,
    2020,
    2021,
    2022,
    2023,
    2024
  ],
  "indicators": {
    "population": {
      "code": "SP.POP.TOTL",
      "name": "Population, total",
      "unit": "people",
      "values": [
        261799249,
        264627418,
        267346658,
        269951846,
        272489381,
        274814866,
        276758053,
        278830529,
        281190067,
        283487931
      ]
    },
    "gdp": {
      "code": "NY.GDP.MKTP.CD",
      "name": "GDP (current US$)",
      "unit": "US$",
      "values": [
        860854232686,
        931877364038,
        1015618744160,
        1042271532989,
        1119099871350,
        1059054842698,
        1186509691087,
        1319101183380,
        1371166925750,
        1396301788462
      ]
    },
    "gdp_per_capita": {
      "code": "NY.GDP.PCAP.CD",
      "name": "GDP per capita (current US$)",
      "unit": "US$",
      "values": [
        3288.22,
        3521.47,
        3798.88,
        3860.95,
        4106.95,
        3853.7,
        4287.17,
        4730.83,
        4876.3,
        4925.44
      ]
    },
    "gdp_growth": {
      "code": "NY.GDP.MKTP.KD.ZG",
      "name": "GDP growth (annual %)",
      "unit": "%",
      "values": [
        4.88,
        5.03,
        5.07,
        5.17,
        5.02,
        -2.07,
        3.7,
        5.31,
        5.05,
        5.03
      ]
    },
    "inflation": {
      "code": "FP.CPI.TOTL.ZG",
      "name": "Inflation, consumer prices (annual %)",
      "unit": "%",
      "values": [
        6.36,
        3.53,
        3.81,
        3.2,
        3.03,
        1.92,
        1.56,
        4.21,
        3.67,
        2.18
      ]
    },
    "unemployment": {
      "code": "SL.UEM.TOTL.ZS",
      "name": "Unemployment, total (% of total labor force, modelled ILO estimate)",
      "unit": "%",
      "values": [
        4.51,
        4.3,
        3.78,
        4.39,
        3.59,
        4.26,
        3.83,
        3.46,
        3.31,
        3.3
      ]
    },
    "life_expectancy": {
      "code": "SP.DYN.LE00.IN",
      "name": "Life expectancy at birth, total (years)",
      "unit": "years",
      "values": [
        69.52,
        69.73,
        69.95,
        70.08,
        70.35,
        68.82,
        67.45,
        70.93,
        71.15,
        71.29
      ]
    },
    "urban_pct": {
      "code": "SP.URB.TOTL.IN.ZS",
      "name": "Urban population (% of total population)",
      "unit": "%",
      "values": [
        53.17,
        53.81,
        54.45,
        55.1,
        55.74,
        56.28,
        56.88,
        57.49,
        58.12,
        58.75
      ]
    },
    "pop_growth": {
      "code": "SP.POP.GROW",
      "name": "Population growth (annual %)",
      "unit": "%",
      "values": [
        1.12,
        1.07,
        1.02,
        0.97,
        0.94,
        0.85,
        0.7,
        0.75,
        0.84,
        0.81
      ]
    },
    "exports_pct_gdp": {
      "code": "NE.EXP.GNFS.ZS",
      "name": "Exports of goods and services (% of GDP)",
      "unit": "% of GDP",
      "values": [
        21.16,
        19.09,
        20.18,
        21,
        18.59,
        17.33,
        21.42,
        24.5,
        21.81,
        22.31
      ]
    },
    "imports_pct_gdp": {
      "code": "NE.IMP.GNFS.ZS",
      "name": "Imports of goods and services (% of GDP)",
      "unit": "% of GDP",
      "values": [
        20.78,
        18.33,
        19.18,
        22.07,
        19.04,
        15.64,
        18.79,
        20.96,
        19.65,
        20.5
      ]
    },
    "internet_users": {
      "code": "IT.NET.USER.ZS",
      "name": "Individuals using the Internet (% of population)",
      "unit": "%",
      "values": [
        22.06,
        25.45,
        32.34,
        39.9,
        47.69,
        53.73,
        62.1,
        66.48,
        69.21,
        72.78
      ]
    },
    "labor_participation": {
      "code": "SL.TLF.CACT.ZS",
      "name": "Labor force participation rate, total (% of population ages 15+, modelled ILO estimate)",
      "unit": "%",
      "values": [
        66.58,
        66.31,
        66.69,
        67.65,
        68.24,
        67.4,
        65.87,
        67.02,
        67.9,
        67.93
      ]
    },
    "under5_mortality": {
      "code": "SH.DYN.MORT",
      "name": "Mortality rate, under-5 (per 1,000 live births)",
      "unit": "per 1,000",
      "values": [
        26.1,
        25,
        23.8,
        22.8,
        21.8,
        20.8,
        19.9,
        19.1,
        18.4,
        17.7
      ]
    },
    "education_spending": {
      "code": "SE.XPD.TOTL.GD.ZS",
      "name": "Government expenditure on education, total (% of GDP)",
      "unit": "% of GDP",
      "values": [
        3.58,
        1.21,
        1.05,
        0.99,
        0.96,
        1.02,
        1.03,
        0.86,
        1.28,
        null
      ]
    },
    "health_spending": {
      "code": "SH.XPD.CHEX.GD.ZS",
      "name": "Current health expenditure (% of GDP)",
      "unit": "% of GDP",
      "values": [
        2.92,
        3.02,
        2.9,
        2.87,
        2.88,
        3.42,
        3.71,
        2.69,
        2.7,
        null
      ]
    }
  },
  "neighbours": {
  "MYS": {
    "name": "Malaysia",
    "code": "MYS",
    "indicators": {
      "population": {
        "values": [
          31068833,
          31526418,
          31975806,
          32399271,
          32804020,
          33199993,
          33573874,
          33938221,
          34308525
        ]
      },
      "gdp": {
        "values": [
          301355266964.95,
          301256033870.33,
          319109094160.34,
          358788845712.53,
          365177721021.52,
          337456163961.21,
          373832428055.45,
          407027451714.62,
          399648828546.5
        ]
      },
      "gdp_per_capita": {
        "values": [
          9699.6,
          9555.67,
          9979.7,
          11073.98,
          11132.1,
          10164.34,
          11134.62,
          11993.19,
          11648.67
        ]
      },
      "gdp_growth": {
        "values": [
          5.09,
          4.45,
          5.81,
          4.84,
          4.41,
          -5.46,
          3.3,
          8.65,
          3.68
        ]
      },
      "inflation": {
        "values": [
          2.1,
          2.09,
          3.87,
          0.88,
          0.66,
          -1.14,
          2.48,
          3.38,
          2.49
        ]
      },
      "unemployment": {
        "values": [
          3.1,
          3.44,
          3.41,
          3.3,
          3.26,
          4.54,
          4.64,
          3.93,
          3.86
        ]
      },
      "life_expectancy": {
        "values": [
          75.09,
          75.29,
          75.48,
          75.64,
          75.76,
          75.94,
          74.88,
          76.26,
          null
        ]
      },
      "urban_pct": {
        "values": [
          74.21,
          74.84,
          75.45,
          76.04,
          76.61,
          77.16,
          77.7,
          78.21,
          78.72
        ]
      },
      "internet_users": {
        "values": [
          71.06,
          78.79,
          80.14,
          81.2,
          84.19,
          89.56,
          96.75,
          97.4,
          null
        ]
      },
      "under5_mortality": {
        "values": [
          8.1,
          8.2,
          8.2,
          8.1,
          8,
          8,
          7.9,
          7.8,
          null
        ]
      }
    }
  },
  "THA": {
    "name": "Thailand",
    "code": "THA",
    "indicators": {
      "population": {
        "values": [
          70294397,
          70607037,
          70898202,
          71127802,
          71307763,
          71475664,
          71601103,
          71697030,
          71801279
        ]
      },
      "gdp": {
        "values": [
          401296238228.08,
          413366349747.51,
          456356813536.76,
          506754208404.49,
          543976691793.89,
          500461898480.25,
          506256494297.34,
          495645210972.75,
          514944993833.58
        ]
      },
      "gdp_per_capita": {
        "values": [
          5708.79,
          5854.46,
          6436.79,
          7124.56,
          7628.58,
          7001.85,
          7070.51,
          6913.05,
          7171.81
        ]
      },
      "gdp_growth": {
        "values": [
          3.13,
          3.44,
          4.18,
          4.22,
          2.11,
          -6.05,
          1.57,
          2.46,
          1.88
        ]
      },
      "inflation": {
        "values": [
          -0.9,
          0.19,
          0.67,
          1.06,
          0.71,
          -0.85,
          1.23,
          6.08,
          1.23
        ]
      },
      "unemployment": {
        "values": [
          0.6,
          0.69,
          0.83,
          0.77,
          0.72,
          1.1,
          1.22,
          0.94,
          0.91
        ]
      },
      "life_expectancy": {
        "values": [
          77.72,
          78.05,
          78.39,
          78.66,
          78.97,
          79.27,
          78.72,
          79.68,
          null
        ]
      },
      "urban_pct": {
        "values": [
          47.69,
          48.45,
          49.2,
          49.95,
          50.69,
          51.43,
          52.16,
          52.89,
          53.61
        ]
      },
      "internet_users": {
        "values": [
          39.32,
          47.5,
          52.89,
          56.82,
          66.65,
          77.84,
          85.27,
          87.98,
          null
        ]
      },
      "under5_mortality": {
        "values": [
          10.3,
          10,
          9.6,
          9.3,
          9,
          8.7,
          8.4,
          8.1,
          null
        ]
      }
    }
  },
  "VNM": {
    "name": "Vietnam",
    "code": "VNM",
    "indicators": {
      "population": {
        "values": [
          92191398,
          93126529,
          94033048,
          94914330,
          95776716,
          96648685,
          97468029,
          98186856,
          98858950
        ]
      },
      "gdp": {
        "values": [
          239258328381.74,
          257096001177.98,
          281353605986.9,
          310106478394.66,
          334365270496.67,
          346615738537.8,
          366474752771.01,
          410324028883.33,
          429716969049.59
        ]
      },
      "gdp_per_capita": {
        "values": [
          2595.23,
          2760.72,
          2992.07,
          3267.23,
          3491.09,
          3586.35,
          3759.95,
          4179.01,
          4346.77
        ]
      },
      "gdp_growth": {
        "values": [
          6.99,
          6.69,
          6.94,
          7.47,
          7.36,
          2.87,
          2.55,
          8.12,
          5.05
        ]
      },
      "inflation": {
        "values": [
          0.63,
          2.67,
          3.52,
          3.54,
          2.8,
          3.22,
          1.83,
          3.16,
          3.25
        ]
      },
      "unemployment": {
        "values": [
          1.85,
          1.85,
          1.87,
          1.16,
          1.68,
          2.1,
          2.38,
          1.54,
          1.6
        ]
      },
      "life_expectancy": {
        "values": [
          73.88,
          73.94,
          73.96,
          73.98,
          74.09,
          75.38,
          73.62,
          74.58,
          null
        ]
      },
      "urban_pct": {
        "values": [
          33.81,
          34.51,
          35.21,
          35.92,
          36.63,
          37.34,
          38.05,
          38.77,
          39.48
        ]
      },
      "internet_users": {
        "values": [
          45,
          53,
          58.14,
          69.85,
          68.66,
          70.3,
          74.21,
          78.59,
          null
        ]
      },
      "under5_mortality": {
        "values": [
          21.9,
          21.7,
          21.5,
          21.3,
          21.1,
          20.9,
          20.6,
          20.3,
          null
        ]
      }
    }
  },
  "PHL": {
    "name": "Philippines",
    "code": "PHL",
    "indicators": {
      "population": {
        "values": [
          103031365,
          104875266,
          106738501,
          108568836,
          110380804,
          112190977,
          113880328,
          115559009,
          117337368
        ]
      },
      "gdp": {
        "values": [
          306445871246.72,
          318627003012.52,
          328480736798.79,
          346841896583.52,
          376823402244.93,
          361751145451.6,
          394087359848.11,
          404353369604.63,
          437146372729.94
        ]
      },
      "gdp_per_capita": {
        "values": [
          2974.3,
          3038.15,
          3077.43,
          3194.67,
          3413.85,
          3224.42,
          3460.54,
          3499.11,
          3725.55
        ]
      },
      "gdp_growth": {
        "values": [
          6.35,
          7.15,
          6.93,
          6.34,
          6.12,
          -9.52,
          5.71,
          7.58,
          5.55
        ]
      },
      "inflation": {
        "values": [
          0.67,
          1.25,
          2.85,
          5.31,
          2.39,
          2.39,
          3.93,
          5.82,
          5.98
        ]
      },
      "unemployment": {
        "values": [
          3.07,
          2.7,
          2.55,
          2.34,
          2.24,
          2.52,
          3.4,
          2.6,
          2.23
        ]
      },
      "life_expectancy": {
        "values": [
          71.27,
          71.39,
          71.52,
          71.69,
          71.86,
          72.12,
          69.27,
          72.19,
          null
        ]
      },
      "urban_pct": {
        "values": [
          46.28,
          46.48,
          46.68,
          46.91,
          47.15,
          47.41,
          47.68,
          47.98,
          48.29
        ]
      },
      "internet_users": {
        "values": [
          36.9,
          39.2,
          41.6,
          44.1,
          43.03,
          47.11,
          52.68,
          null,
          null
        ]
      },
      "under5_mortality": {
        "values": [
          27.9,
          27.9,
          27.9,
          28,
          28,
          28,
          27.9,
          27.5,
          null
        ]
      }
    }
  },
  "SGP": {
    "name": "Singapore",
    "code": "SGP",
    "indicators": {
      "population": {
        "values": [
          5535002,
          5607283,
          5612253,
          5638676,
          5703569,
          5685807,
          5453566,
          5637022,
          5917648
        ]
      },
      "gdp": {
        "values": [
          307998545269.4,
          319053943915.01,
          343257164581.71,
          376892697588.01,
          376901649222.45,
          349488382610.66,
          434111559282.85,
          498474540987.78,
          501427500080.06
        ]
      },
      "gdp_per_capita": {
        "values": [
          55645.61,
          56899.92,
          61162.1,
          66840.64,
          66081.72,
          61466.8,
          79601.41,
          88428.7,
          84734.26
        ]
      },
      "gdp_growth": {
        "values": [
          2.98,
          3.59,
          4.51,
          3.52,
          1.35,
          -3.87,
          9.69,
          3.84,
          1.08
        ]
      },
      "inflation": {
        "values": [
          -0.52,
          -0.53,
          0.58,
          0.44,
          0.57,
          -0.18,
          2.3,
          6.12,
          4.82
        ]
      },
      "unemployment": {
        "values": [
          3.79,
          4.08,
          4.2,
          3.61,
          3.1,
          4.1,
          4.64,
          3.59,
          3.47
        ]
      },
      "life_expectancy": {
        "values": [
          82.74,
          82.85,
          83.1,
          83.3,
          83.6,
          83.54,
          83.09,
          82.9,
          null
        ]
      },
      "urban_pct": {
        "values": [
          100,
          100,
          100,
          100,
          100,
          100,
          100,
          100,
          100
        ]
      },
      "internet_users": {
        "values": [
          83.2,
          84.45,
          84.45,
          88.17,
          88.95,
          92,
          96.92,
          95.95,
          null
        ]
      },
      "under5_mortality": {
        "values": [
          2.7,
          2.7,
          2.6,
          2.5,
          2.4,
          2.3,
          2.2,
          2.2,
          null
        ]
      }
    }
  }
},
  "neighbours_years": [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
  "neighbours_source": "World Bank World Development Indicators as mirrored by DBnomics (api.db.nomics.world), accessed 2026-11-28; neighbour series end 2023"
};
