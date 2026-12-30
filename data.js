const DATA = {
  "halls": {
    "jh": {
      "name": "Johnson & Hardwick",
      "slug": "johnson-hardwick-halls",
      "address": "2029 N Broad Street, Philadelphia, PA",
      "style": "Traditional",
      "eligibility": "First-year-focused",
      "amenities": "Communal bathrooms, no resident kitchen; dining hall, study lounges, laundry, bike storage and recreation.",
      "photos": [
        {
          "asset": "jh_exterior",
          "label": "Johnson & Hardwick exterior (Temple University)",
          "source": "https://studentaffairs.temple.edu/housing/residence-halls/johnson-hardwick-halls"
        }
      ],
      "source": "https://studentaffairs.temple.edu/housing/residence-halls/johnson-hardwick-halls"
    },
    "w": {
      "name": "James S. White Hall",
      "slug": "james-s-white-hall",
      "address": "2108 N Broad Street, Philadelphia, PA",
      "style": "Suite",
      "eligibility": "First-year-focused",
      "amenities": "Community kitchen, laundry, study lounges, bike storage and game rooms.",
      "photos": [
        {
          "asset": "white_exterior",
          "label": "James S. White Hall exterior (Temple University)",
          "source": "https://studentaffairs.temple.edu/housing/residence-halls/james-s-white-hall"
        }
      ],
      "source": "https://studentaffairs.temple.edu/housing/residence-halls/james-s-white-hall"
    },
    "n": {
      "name": "1940 Residence Hall",
      "slug": "1940-residence-hall",
      "address": "1940 Liacouras Walk, Philadelphia, PA",
      "style": "Suite",
      "eligibility": "First-year-focused",
      "amenities": "Community kitchen, laundry, study lounges, bike storage and recreation.",
      "photos": [
        {
          "asset": "1940_exterior",
          "label": "1940 Residence Hall exterior (Temple University)",
          "source": "https://studentaffairs.temple.edu/housing/residence-halls/1940-residence-hall"
        }
      ],
      "source": "https://studentaffairs.temple.edu/housing/residence-halls/1940-residence-hall"
    },
    "t": {
      "name": "1300 Residence Hall",
      "slug": "1300-residence-hall",
      "address": "1300 Cecil B Moore Avenue, Philadelphia, PA",
      "style": "Suite / apartment",
      "eligibility": "Select floors for returning students",
      "amenities": "Laundry, study lounges, bike storage, community kitchen and Honors Living Learning Community. Floors 4\u20135 have full kitchens.",
      "photos": [
        {
          "asset": "1300_exterior",
          "label": "1300 Residence Hall exterior (O\u2019Donnell & Naccarato)",
          "source": "https://www.o-n.com/projects/restoration/temple-university/"
        }
      ],
      "source": "https://studentaffairs.temple.edu/housing/residence-halls/1300-residence-hall"
    },
    "tt": {
      "name": "Temple Towers",
      "slug": "temple-towers",
      "address": "1200 Cecil B Moore Avenue, Philadelphia, PA",
      "style": "Apartment",
      "eligibility": "Returning-student guide lists this hall",
      "amenities": "Gas range, full oven, full-size refrigerator, microwave, shared laundry, lounge and bike storage.",
      "photos": [
        {
          "asset": "towers_exterior",
          "label": "Temple Towers West exterior (Chris Patriarca / SKYDB; watermarked preview)",
          "source": "https://www.skydb.net/file/82835035/temple-towers-west-philadelphia/"
        }
      ],
      "source": "https://studentaffairs.temple.edu/housing/residence-halls/temple-towers"
    },
    "m": {
      "name": "Morgan Hall",
      "slug": "morgan-hall",
      "address": "1601 N Broad Street, Philadelphia, PA",
      "style": "Apartment",
      "eligibility": "Returning-student availability unconfirmed",
      "amenities": "Electric cooktop, convection microwave, refrigerator (mini in 1BR units), shared laundry, lounges, dining complex; some skyline views.",
      "photos": [
        {
          "asset": "morgan_kitchen",
          "label": "Morgan project interior (CFI Workspace)",
          "source": "https://hmdp-cfi.nyc3.cdn.digitaloceanspaces.com/production/primaryImages/_3200x2400_crop_center-center_61_line/1-TU-MH.PH.01.jpg"
        },
        {
          "asset": "morgan_skyline",
          "label": "Morgan and skyline (Temple)",
          "source": "https://plan.temple.edu/sites/plan/files/media/image/20201105_Morgan_skyline_002.jpg"
        }
      ],
      "source": "https://studentaffairs.temple.edu/housing/residence-halls/morgan-hall"
    }
  },
  "rooms": [
    {
      "id": "d0",
      "hall": "jh",
      "room": "Double",
      "rate": 5158,
      "own": false,
      "bath": false,
      "kitchen": false,
      "laundry": false,
      "who": "new",
      "occupants": 2,
      "bathrooms": null,
      "bathNote": "Floor-wide bathroom",
      "size": "175 or 235 sq ft examples",
      "plans": [
        "p02_0",
        "p02_2"
      ],
      "type": "campus"
    },
    {
      "id": "d1",
      "hall": "jh",
      "room": "Single",
      "rate": 5726,
      "own": true,
      "bath": false,
      "kitchen": false,
      "laundry": false,
      "who": "new",
      "occupants": 4,
      "bathrooms": null,
      "bathNote": "Floor-wide bathroom",
      "size": "Single + triple example",
      "plans": [
        "p02_1"
      ],
      "type": "campus"
    },
    {
      "id": "d2",
      "hall": "w",
      "room": "Double",
      "rate": 5958,
      "own": false,
      "bath": true,
      "kitchen": false,
      "laundry": false,
      "who": "new",
      "occupants": [
        2,
        4
      ],
      "bathrooms": null,
      "bathNote": "Shared within suite",
      "size": "187\u2013218 sq ft examples",
      "plans": [
        "p03_2",
        "p03_1"
      ],
      "type": "campus"
    },
    {
      "id": "d3",
      "hall": "n",
      "room": "Double",
      "rate": 6104,
      "own": false,
      "bath": true,
      "kitchen": false,
      "laundry": false,
      "who": "new",
      "occupants": [
        2,
        4
      ],
      "bathrooms": null,
      "bathNote": "Shared within suite",
      "size": "188\u2013203 sq ft examples",
      "plans": [
        "p04_1",
        "p04_0"
      ],
      "type": "campus"
    },
    {
      "id": "d4",
      "hall": "t",
      "room": "Triple or quad",
      "rate": 6041,
      "own": false,
      "bath": true,
      "kitchen": false,
      "laundry": false,
      "who": "new",
      "occupants": [
        3,
        4
      ],
      "bathrooms": null,
      "bathNote": "Shared within suite",
      "size": "Triple example; other layouts vary",
      "plans": [
        "p06_4"
      ],
      "type": "campus"
    },
    {
      "id": "d5",
      "hall": "t",
      "room": "Double suite",
      "rate": 6156,
      "own": false,
      "bath": true,
      "kitchen": false,
      "laundry": false,
      "who": "new",
      "occupants": 4,
      "bathrooms": null,
      "bathNote": "Shared within suite",
      "size": "Two double bedrooms example",
      "plans": [
        "p06_1"
      ],
      "type": "campus"
    },
    {
      "id": "d6",
      "hall": "t",
      "room": "Double studio",
      "rate": 6365,
      "own": false,
      "bath": true,
      "kitchen": false,
      "laundry": false,
      "who": "new",
      "occupants": 2,
      "bathrooms": 1,
      "bathNote": "Shared within unit",
      "size": "198 sq ft example",
      "plans": [
        "p06_0"
      ],
      "type": "campus"
    },
    {
      "id": "d7",
      "hall": "t",
      "room": "Double apartment",
      "rate": 6843,
      "own": false,
      "bath": true,
      "kitchen": true,
      "laundry": false,
      "who": "ret",
      "occupants": [
        2,
        4
      ],
      "bathrooms": null,
      "bathNote": "Shared within apartment",
      "size": "188 sq ft bedroom example",
      "plans": [
        "p06_2"
      ],
      "type": "campus"
    },
    {
      "id": "d8",
      "hall": "t",
      "room": "Single",
      "rate": 7978,
      "own": true,
      "bath": true,
      "kitchen": null,
      "laundry": false,
      "who": "both",
      "occupants": null,
      "bathrooms": null,
      "bathNote": "Unit configuration varies",
      "size": "Studio pictured; kitchen varies",
      "plans": [
        "p06_3"
      ],
      "type": "campus"
    },
    {
      "id": "d9",
      "hall": "tt",
      "room": "Double",
      "rate": 6556,
      "own": false,
      "bath": true,
      "kitchen": true,
      "laundry": false,
      "who": "both",
      "occupants": null,
      "bathrooms": null,
      "bathNote": "Shared within apartment",
      "size": "Multiple configurations",
      "plans": [
        "p08_0"
      ],
      "type": "campus"
    },
    {
      "id": "d10",
      "hall": "tt",
      "room": "Double, large",
      "rate": 6774,
      "own": false,
      "bath": true,
      "kitchen": true,
      "laundry": false,
      "who": "both",
      "occupants": null,
      "bathrooms": null,
      "bathNote": "Shared within apartment",
      "size": "Larger bedroom example",
      "plans": [
        "p08_0"
      ],
      "type": "campus"
    },
    {
      "id": "d11",
      "hall": "tt",
      "room": "Double with bath",
      "rate": 7051,
      "own": false,
      "bath": true,
      "kitchen": true,
      "laundry": false,
      "who": "both",
      "occupants": null,
      "bathrooms": null,
      "bathNote": "Confirm bath access",
      "size": "Example layout only; verify assignment",
      "plans": [
        "p08_0"
      ],
      "type": "campus"
    },
    {
      "id": "d12",
      "hall": "tt",
      "room": "Single",
      "rate": 7352,
      "own": true,
      "bath": true,
      "kitchen": true,
      "laundry": false,
      "who": "both",
      "occupants": null,
      "bathrooms": null,
      "bathNote": "Shared within apartment",
      "size": "Private bedroom; layouts vary",
      "plans": [
        "p08_1"
      ],
      "type": "campus"
    },
    {
      "id": "d13",
      "hall": "tt",
      "room": "Single, premium",
      "rate": 8475,
      "own": true,
      "bath": true,
      "kitchen": true,
      "laundry": false,
      "who": "both",
      "occupants": null,
      "bathrooms": null,
      "bathNote": "Verify assigned room",
      "size": "Private bedroom; layouts vary",
      "plans": [
        "p08_1"
      ],
      "type": "campus"
    },
    {
      "id": "d14",
      "hall": "tt",
      "room": "Single in 2-bedroom",
      "rate": 8475,
      "own": true,
      "bath": true,
      "kitchen": true,
      "laundry": false,
      "who": "both",
      "occupants": 2,
      "bathrooms": null,
      "bathNote": "Shared within apartment",
      "size": "Two-bedroom example",
      "plans": [
        "p08_2"
      ],
      "type": "campus"
    },
    {
      "id": "d15",
      "hall": "m",
      "room": "South: double, 3-bedroom B",
      "rate": 7270,
      "own": false,
      "bath": true,
      "kitchen": true,
      "laundry": false,
      "who": "both",
      "occupants": 5,
      "bathrooms": 2,
      "bathNote": "Shared within apartment",
      "size": "194 sq ft bedroom example",
      "plans": [
        "p10_5"
      ],
      "type": "campus"
    },
    {
      "id": "d16",
      "hall": "m",
      "room": "South: double, 3-bedroom C",
      "rate": 7387,
      "own": false,
      "bath": true,
      "kitchen": true,
      "laundry": false,
      "who": "both",
      "occupants": 5,
      "bathrooms": 2,
      "bathNote": "Shared within apartment",
      "size": "194 sq ft bedroom example",
      "plans": [
        "p10_5"
      ],
      "type": "campus"
    },
    {
      "id": "d17",
      "hall": "m",
      "room": "North or South: double, 2-bedroom",
      "rate": 7387,
      "own": false,
      "bath": true,
      "kitchen": true,
      "laundry": false,
      "who": "both",
      "occupants": 4,
      "bathrooms": 2,
      "bathNote": "Shared within apartment",
      "size": "194\u2013198 sq ft bedroom examples",
      "plans": [
        "p10_3",
        "p10_1"
      ],
      "type": "campus"
    },
    {
      "id": "d18",
      "hall": "m",
      "room": "South: single, 3-bedroom",
      "rate": 7662,
      "own": true,
      "bath": true,
      "kitchen": true,
      "laundry": false,
      "who": "both",
      "occupants": 5,
      "bathrooms": 2,
      "bathNote": "Shared within apartment",
      "size": "111 sq ft bedroom example",
      "plans": [
        "p10_5"
      ],
      "type": "campus"
    },
    {
      "id": "d19",
      "hall": "m",
      "room": "South: double, 1-bedroom",
      "rate": 7767,
      "own": false,
      "bath": true,
      "kitchen": true,
      "laundry": false,
      "who": "both",
      "occupants": 2,
      "bathrooms": 1,
      "bathNote": "Shared with roommate",
      "size": "219 sq ft studio example",
      "plans": [
        "p10_2"
      ],
      "type": "campus"
    },
    {
      "id": "d20",
      "hall": "m",
      "room": "North or South: single, 1-bedroom",
      "rate": 8715,
      "own": true,
      "bath": true,
      "kitchen": true,
      "laundry": false,
      "who": "both",
      "occupants": 1,
      "bathrooms": 1,
      "bathNote": "Private apartment bathroom",
      "size": "166\u2013239 sq ft studio examples",
      "plans": [
        "p10_4",
        "p10_0"
      ],
      "type": "campus"
    }
  ],
  "destinations": [
    {
      "name": "Alter Hall / Fox School of Business",
      "address": "1801 Liacouras Walk, Philadelphia, PA"
    },
    {
      "name": "Charles Library",
      "address": "1900 N 13th Street, Philadelphia, PA"
    },
    {
      "name": "Howard Gittis Student Center",
      "address": "1755 N 13th Street, Philadelphia, PA"
    },
    {
      "name": "Temple University Station",
      "address": "1850 N 10th Street, Philadelphia, PA"
    },
    {
      "name": "Cecil B Moore SEPTA station",
      "address": "Broad Street and Cecil B Moore Avenue, Philadelphia, PA"
    }
  ],
  "ratesYear": "2026\u20132027",
  "selectionYear": "2027\u20132028",
  "asOf": "December 28, 2026",
  "mealPlans": [
    {
      "id": "none",
      "name": "No meal plan",
      "rate": 0,
      "weekly": 0
    },
    {
      "id": "block50",
      "name": "Block 50",
      "rate": 688,
      "weekly": 0
    },
    {
      "id": "block100",
      "name": "Block 100",
      "rate": 1266,
      "weekly": 0
    },
    {
      "id": "5",
      "name": "5 meals/week",
      "rate": 1057,
      "weekly": 5
    },
    {
      "id": "10",
      "name": "10 meals/week",
      "rate": 2042,
      "weekly": 10
    },
    {
      "id": "12",
      "name": "12 meals/week",
      "rate": 2389,
      "weekly": 12
    },
    {
      "id": "15",
      "name": "15 meals/week",
      "rate": 2621,
      "weekly": 15
    },
    {
      "id": "unlimited",
      "name": "Unlimited",
      "rate": 2784,
      "weekly": 99
    }
  ],
  "sources": {
    "rates": "https://studentaffairs.temple.edu/housing/costs",
    "dining": "https://studentaffairs.temple.edu/housing/campus-living/dining/dining-plans",
    "policy": "https://studentaffairs.temple.edu/housing/campus-living/dining/campus-meals",
    "first": "https://studentaffairs.temple.edu/housing/resources/first-year-housing-requirement",
    "selection": "https://studentaffairs.temple.edu/housing/select-your-housing/housing-selection-process",
    "returning": "https://studentaffairs.temple.edu/sites/studentaffairs/files/media/document/27-28.Housing-Guide_Returners_Final_508.pdf",
    "map": "https://www.temple.edu/maps-directions",
    "license": "https://studentaffairs.temple.edu/housing/resources/housing-license",
    "portal": "https://tuportal.temple.edu/"
  }
};
