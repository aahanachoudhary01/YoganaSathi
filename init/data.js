
  const sampleSchema = [
    {
      "id": "pm-kisan",
      "name": "PM Kisan Samman Nidhi",
      "name_hindi": "प्रधानमंत्री किसान सम्मान निधि",
      "category": "Agriculture",
      "level": "Central",
      "ministry": "Ministry of Agriculture and Farmers Welfare",
      "benefit": "₹6,000 per year, paid in 3 equal installments of ₹2,000 every 4 months, directly to bank account (DBT)",
      "description_hindi": "Zameen rakhne wale kisan parivaron ko saal ka ₹6000 milta hai, seedha bank account mein.",
      "eligibility": {
        "occupation": ["farmer"],
        "land_ownership": "required - must be a landholding farmer family with name in state land records as cultivable landowner",
        "exclusions": [
          "Institutional landholders",
          "Family members holding/having held constitutional posts (Minister, MP, MLA, Mayor, etc.)",
          "Serving or retired government employees/officers of Central or State govt, PSUs, autonomous bodies (except Class IV/Group D staff)",
          "Pensioners with monthly pension of ₹10,000 or more",
          "Income tax payers in previous assessment year",
          "Registered professionals (doctors, engineers, lawyers, CAs, architects)",
          "Tenant farmers and sharecroppers (land must be owned, not leased)"
        ],
        "notes": "If ANY family member falls under an exclusion, the entire family becomes ineligible."
      },
      "documents_required": [
        "Aadhaar Card (mandatory for all family members)",
        "Land ownership documents / land records (Khasra, Khatauni, or Land Passbook)",
        "Bank account details (account number, IFSC code) - must be Aadhaar-linked",
        "Citizenship proof (Voter ID / Passport / Birth certificate) if required",
        "Mandatory e-KYC completion (via OTP or CSC biometric)"
      ],
      "how_to_apply": "Online via pmkisan.gov.in (Farmers Corner > New Farmer Registration, Aadhaar verification, fill land/bank details) OR offline by visiting nearest Common Service Centre (CSC), State Seva Kendra, or village revenue/agriculture office with Aadhaar, land records, and bank details.",
      "official_link": "https://pmkisan.gov.in",
      "source_citations": [
        "https://www.angelone.in/knowledge-center/savings-schemes/eligibility-for-pm-kisan-samman-nidhi-yojana",
        "https://www.angelone.in/knowledge-center/savings-schemes/documents-required-for-pm-kisan-samman-nidhi-yojana",
        "https://www.thecurrentindia.com/govt/pm-kisan-samman-nidhi/"
      ],
      "verified_date": "2026-06-13"
    },
    {
      "id": "ayushman-bharat-pmjay",
      "name": "Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana (PM-JAY)",
      "name_hindi": "आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना",
      "category": "Health",
      "level": "Central",
      "ministry": "Ministry of Health and Family Welfare",
      "benefit": "₹5 lakh per family per year for cashless and paperless secondary/tertiary care hospitalization at empaneled hospitals. Covers 27+ specialities. No restriction on family size, age, or gender for SECC-eligible families.",
      "description_hindi": "₹5 lakh tak ka free ilaj, cashless, empaneled hospitals mein.",
      "eligibility": {
        "primary_criterion": "Identification is based on SECC 2011 (Socio-Economic Caste Census) deprivation/occupational criteria - NOT a simple income-based application",
        "rural_criteria_any_one": [
          "Families living in only one room with kucha walls and roof",
          "No adult member aged 16-59 in the family",
          "Female-headed household with no adult male member aged 16-59",
          "Family has a disabled member and no able-bodied adult member",
          "SC/ST households",
          "Landless households deriving major income from manual casual labour"
        ],
        "automatic_inclusion_categories": [
          "Manual scavengers",
          "Primitive tribal groups",
          "Legally released bonded labourers"
        ],
        "additional_2024_update": "All senior citizens aged 70 and above are eligible irrespective of income or occupation (under AB PM-JAY Vay Vandana)",
        "exclusions": [
          "Households owning a motorised fishing boat",
          "Owners of 2/3/4-wheelers",
          "Holders of Kisan Credit Card with credit limit ≥ ₹50,000",
          "Government sector employees",
          "Families with member earning more than ₹10,000/month",
          "Owners of agricultural land above 5 acres",
          "Households with refrigerator/landline phone (in some state criteria)"
        ],
        "notes": "Eligibility must be checked via official tool, not self-declared - it depends on whether the family is in the SECC database."
      },
      "documents_required": [
        "Aadhaar Card (identity proof)",
        "Ration Card (family details)",
        "Mobile number for verification",
        "Income certificate (state-dependent)",
        "Caste certificate (for SC/ST/OBC categories, state-dependent)"
      ],
      "how_to_apply": "Check eligibility first using 'Am I Eligible' tool on pmjay.gov.in by entering mobile number, name, and state - OR visit nearest CSC and ask operator to check using Aadhaar/Ration Card. If eligible, complete e-KYC to get Ayushman Card.",
      "official_link": "https://pmjay.gov.in",
      "source_citations": [
        "https://info.eka.care/services/pmjay-eligibility",
        "https://www.policybazaar.com/health-insurance/govt-scheme/ayushman-bharat-yojana/how-to-register-online/",
        "https://www.buddyloan.com/ayushman-card-eligibility"
      ],
      "verified_date": "2026-06-13"
    },
    {
      "id": "pm-awas-yojana-gramin",
      "name": "Pradhan Mantri Awaas Yojana - Gramin (PMAY-G)",
      "name_hindi": "प्रधानमंत्री आवास योजना - ग्रामीण",
      "category": "Housing",
      "level": "Central",
      "ministry": "Ministry of Rural Development",
      "benefit": "Financial assistance to build a pucca house with basic amenities for rural families. Amount varies by region (plains vs hilly/difficult areas). Released in installments via DBT to Aadhaar-linked bank account.",
      "description_hindi": "Pucca ghar banane ke liye paisa, installments mein bank account mein.",
      "eligibility": {
        "selection_basis": "Based on Socio-Economic and Caste Census (SECC) 2011 data, verified by Gram Sabha",
        "criteria_any_one": [
          "Families living in kuchcha houses or houseless",
          "Households without an adult male member aged 16-59",
          "Households with disabled members and no able-bodied adult member",
          "Families without land or shelter",
          "SC/ST, minorities, and BPL households"
        ],
        "income_ceiling_2024_update": "Monthly household income limit raised to ₹15,000 (previously ₹10,000) under expanded 2024-2029 phase",
        "notes": "Cannot already be a beneficiary under PMAY-Urban or already own a pucca house"
      },
      "documents_required": [
        "Aadhaar Card (identity verification)",
        "Ration Card (family details and residence proof)",
        "Bank account details (for DBT)",
        "Caste Certificate (if SC/ST/OBC)",
        "Income Certificate",
        "Land ownership documents (if applicant owns land for construction)",
        "MGNREGA Job Card (if applicable, for employment verification)"
      ],
      "how_to_apply": "Visit local Gram Panchayat to check name in PMAY-G list and apply, OR check status online at pmayg.nic.in (Stakeholder > Advance Search using State/District/Block/Panchayat or via Aadhaar number search), OR apply through nearest CSC.",
      "official_link": "https://pmayg.nic.in",
      "source_citations": [
        "https://www.tribuneindia.com/news/partner-promotions/pradhan-mantri-awas-yojana-gramin-pmay-g-a-comprehensive-guide",
        "https://www.motilaloswal.com/personal-finance/saving-schemes/pmayg-list-2026-check-pradhan-mantri-awas-yojana-gramin-list",
        "https://www.bajajfinserv.in/pradhan-mantri-awas-yojana-gramin"
      ],
      "verified_date": "2026-06-13"
    },
    {
      "id": "pm-ujjwala-yojana",
      "name": "Pradhan Mantri Ujjwala Yojana 2.0 (PMUY)",
      "name_hindi": "प्रधानमंत्री उज्ज्वला योजना",
      "category": "Welfare / Energy",
      "level": "Central",
      "ministry": "Ministry of Petroleum and Natural Gas",
      "benefit": "Free/deposit-free LPG gas connection for clean cooking fuel to women from poor households.",
      "description_hindi": "Mahila ke naam free LPG gas connection, deposit nahi dena.",
      "eligibility": {
        "applicant": "Adult woman (18 years or above) belonging to a poor household",
        "condition": "No existing LPG connection in the same household from any Oil Marketing Company",
        "eligible_categories_any_one": [
          "Eligible as per SECC 2011 list",
          "SC/ST households",
          "Beneficiary of PMAY (Pradhan Mantri Awas Yojana)",
          "Beneficiary of Antyodaya Anna Yojana (AAY)",
          "Forest dwellers",
          "Most Backward Classes (MBC)",
          "Tea and Ex-Tea Garden Tribes",
          "People residing in river islands",
          "OR submit a 14-point self-declaration as 'poor household' if not in above categories"
        ],
        "notes": "Male members of a household CANNOT apply under this scheme - applicant must be the adult woman of the household."
      },
      "documents_required": [
        "KYC Application Form (standard format with applicant's photograph, duly signed)",
        "Aadhaar Card copy of applicant (proof of identity)",
        "Proof of address (only if different from Aadhaar address)",
        "Ration Card issued by state (for family composition details) - or self-declaration for migrants",
        "BPL Certificate authorized by Panchayat Pradhan / Municipality Chairman (if applicable)",
        "Bank account details",
        "Passport size photograph"
      ],
      "how_to_apply": "Visit nearest LPG distributor (Indane/Bharat Gas/HP Gas) with KYC form and documents, OR apply online via pmuy.gov.in by selecting oil company and 'Ujjwala 2.0 New Connection'.",
      "official_link": "https://www.pmuy.gov.in",
      "source_citations": [
        "https://web.umang.gov.in/landing/scheme/detail/pradhan-mantri-ujjwala-yojana-20_pmuy2.html",
        "https://www.pmuy.gov.in/ujjwala2",
        "https://farmrise.bayer.com/en/govt-scheme/pradhan-mantri-ujjwala-yojana"
      ],
      "verified_date": "2026-06-13"
    },
    {
      "id": "pm-fasal-bima-yojana",
      "name": "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
      "name_hindi": "प्रधानमंत्री फसल बीमा योजना",
      "category": "Agriculture / Insurance",
      "level": "Central",
      "ministry": "Ministry of Agriculture and Farmers Welfare",
      "benefit": "Crop insurance against natural calamities (flood, drought, hailstorm, pests, disease etc.). Farmer pays only 2% premium for Kharif crops and 1.5% for Rabi crops; rest is subsidized by government. Claim amount depends on extent of crop loss.",
      "description_hindi": "Fasal kharab hone par bima ka paisa milta hai - premium sirf 1.5-2%.",
      "eligibility": {
        "who_can_apply": [
          "All farmers growing notified crops in notified areas",
          "Sharecroppers and tenant farmers (with valid rent agreement or sharecropper document)",
          "Small and marginal farmers (given priority)"
        ],
        "age_limit": "18 to 70 years",
        "notes": "e-KYC is mandatory; Aadhaar must be linked to mobile number for OTP authentication during application."
      },
      "documents_required": [
        "Aadhaar Card (linked with mobile number)",
        "Land records / proof of land ownership or tenancy",
        "Crop details (crop sown, area, sowing date)",
        "Bank account details (for claim disbursement)",
        "For tenant/sharecropper: written declaration from Pradhan/Sarpanch/Patwari as evidence"
      ],
      "how_to_apply": "Online via pmfby.gov.in (Farmer Corner > Register as new farmer, fill personal/residential/account/ID details, Aadhaar OTP verification) OR offline via nearest bank branch, CSC, or insurance company office before the crop season cut-off date.",
      "official_link": "https://pmfby.gov.in",
      "source_citations": [
        "https://www.bajajfinserv.in/insurance/pradhan-mantri-fasal-bima-yojana-pmfby",
        "https://pmkisanguide.com/pm-fasal-bima-guide/",
        "https://www.bajajgeneralinsurance.com/blog/knowledgebytes/quick-overview-on-pmfby-crop-insurance-scheme.html"
      ],
      "verified_date": "2026-06-13"
    },
    {
      "id": "kisan-credit-card",
      "name": "Kisan Credit Card (KCC)",
      "name_hindi": "किसान क्रेडिट कार्ड",
      "category": "Agriculture / Credit",
      "level": "Central (implemented via banks/NABARD)",
      "ministry": "Ministry of Agriculture and Farmers Welfare / NABARD",
      "benefit": "Easy credit access for crop cultivation, post-harvest expenses, agricultural equipment, and allied activities (fisheries, animal husbandry). Short-term agri loans up to ₹3 lakh at 7% p.a. (with interest subvention for prompt repayment, effective rate can be lower). Includes personal accident insurance (up to ₹50,000 for death/permanent disability, ₹25,000 for other risks).",
      "description_hindi": "Kheti ke liye asaan loan, ₹3 lakh tak 7% interest pe, accident insurance bhi shamil.",
      "eligibility": {
        "who_can_apply": [
          "Small and marginal farmers",
          "Share croppers and oral lessees",
          "Tenant farmers",
          "Self Help Groups (SHGs) or Joint Liability Groups (JLGs) of farmers"
        ],
        "notes": "PM-KISAN beneficiaries can apply with simplified one-page form since basic data is already available from bank records under PM-KISAN; only land record copy needed additionally."
      },
      "documents_required": [
        "Identity proof (Aadhaar/Voter ID)",
        "Address proof",
        "Land ownership/landholding proof (or tenancy/lease documents for tenant farmers)",
        "Passport-size photographs",
        "Agricultural income proof"
      ],
      "how_to_apply": "Visit nearest bank branch (any commercial bank, Regional Rural Bank, or state co-operative bank) offering KCC, fill application form with documents, OR apply online via the bank's website or jansamarth.in portal.",
      "official_link": "https://www.jansamarth.in/kisan-credit-card-scheme",
      "source_citations": [
        "https://www.buddyloan.com/kisan-credit-card",
        "https://www.pib.gov.in/FactsheetDetails.aspx?Id=148600&reg=3&lang=2",
        "https://www.airtel.in/blog/credit-card/kisan-credit-card-scheme/"
      ],
      "verified_date": "2026-06-13"
    },
    {
      "id": "ignoaps-old-age-pension",
      "name": "Indira Gandhi National Old Age Pension Scheme (IGNOAPS) - part of NSAP",
      "name_hindi": "इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना",
      "category": "Social Welfare / Pension",
      "level": "Central (NSAP - Ministry of Rural Development)",
      "ministry": "Ministry of Rural Development",
      "benefit": "Monthly pension of ₹200 (ages 60-79) and ₹500 (age 80+) as central assistance. Many states add their own contribution on top, increasing total amount significantly.",
      "description_hindi": "60 saal se zyada umar ke BPL logo ko monthly pension - ₹200 se ₹500 (state apna hissa alag se deta hai).",
      "eligibility": {
        "age": "60 years and above",
        "income_criterion": "Must belong to a household living Below Poverty Line (BPL) as per criteria prescribed by Government of India",
        "notes": "State governments often have their own enhanced old-age pension schemes with different/relaxed criteria - check state social welfare department for higher amounts."
      },
      "documents_required": [
        "Proof of age (Aadhaar Card, Birth Certificate, or School Certificate)",
        "BPL Ration Card or Income Certificate (proof of BPL status)",
        "Bank or Post Office account details (for DBT) - or willing to receive cash at doorstep in extreme cases"
      ],
      "how_to_apply": "Apply through Gram Panchayat/Municipality - Gram Panchayats play an active role in identifying and registering eligible beneficiaries. Can also check status on nsap.nic.in.",
      "official_link": "https://nsap.nic.in",
      "source_citations": [
        "https://nsap.nic.in/",
        "https://healthnewsreporting.com/schemes-and-policies/national-social-assistance-programme-nsap/",
        "https://en.wikipedia.org/wiki/National_Social_Assistance_Scheme"
      ],
      "verified_date": "2026-06-13"
    },
    {
      "id": "ignwps-widow-pension",
      "name": "Indira Gandhi National Widow Pension Scheme (IGNWPS) - part of NSAP",
      "name_hindi": "इंदिरा गांधी राष्ट्रीय विधवा पेंशन योजना",
      "category": "Social Welfare / Pension",
      "level": "Central (NSAP - Ministry of Rural Development)",
      "ministry": "Ministry of Rural Development",
      "benefit": "Monthly pension of ₹300 (ages 40-79) as central assistance. On reaching age 80, beneficiary transitions to Old Age Pension Scheme (₹500/month). States often add their own contribution.",
      "description_hindi": "40-79 saal ki BPL vidhwa mahilao ko monthly pension - ₹300 (state apna hissa alag se de sakta hai).",
      "eligibility": {
        "applicant": "Must be a widow",
        "age": "40 to 79 years",
        "income_criterion": "Household must be living Below Poverty Line (BPL) as per Government of India criteria",
        "exclusions": [
          "Should not be receiving any other government pension or financial assistance",
          "In most states, remarriage makes the applicant ineligible for future payments"
        ],
        "notes": "Many states allow applications from widows as young as 18 years under state-specific widow pension schemes - check state Social Welfare Department."
      },
      "documents_required": [
        "Aadhaar Card",
        "Proof of widowhood (husband's death certificate)",
        "BPL Ration Card or Income Certificate",
        "Bank/Post Office account details (for DBT)",
        "Proof of age"
      ],
      "how_to_apply": "Apply through Gram Panchayat / Block office / state Social Welfare Department portal (Service Plus / UMANG / state-specific portals).",
      "official_link": "https://nsap.nic.in",
      "source_citations": [
        "https://nsap.nic.in/circular.do?method=faq",
        "https://matribhumisamachar.com/en/2026/05/07/widow-pension-scheme-application-process-step-by-step-guide-2026/",
        "https://healthnewsreporting.com/schemes-and-policies/national-social-assistance-programme-nsap/"
      ],
      "verified_date": "2026-06-13"
    }
  ];

  module.exports = {data : sampleSchema};
