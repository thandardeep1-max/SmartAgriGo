import {
  FarmerUser,
  SoilAnalysisResult,
  SensorTelemetry,
  SensorHistoricalPoint,
  CropRecommendation,
  PlantDiseaseResult,
  WeatherCurrent,
  HourlyForecastItem,
  DailyForecastItem,
  AgriAdvisory,
  CropLifecycleStage,
  MandiPriceItem,
  ProfitCostBreakdown,
  FarmNotification,
  SoilType
} from '../types';

export const mockFarmerUser: FarmerUser = {
  id: 'farmer-rajesh-01',
  name: 'Rajesh Patel',
  username: 'rajesh_patel',
  phone: '+91 98260 12345',
  location: {
    village: 'Ashta',
    district: 'Sehore',
    state: 'Madhya Pradesh',
    pincode: '466116',
    latitude: 23.0185,
    longitude: 76.5332,
  },
  farmArea: 5,
  farmAreaUnit: 'acres',
  primaryCrop: 'Wheat (Sharbati)',
  soilType: 'Black Soil',
  preferredLanguage: 'en',
  joinedDate: 'November 2025',
  isDemo: true,
};

export const mockSoilClassesData: Record<SoilType, Omit<SoilAnalysisResult, 'id' | 'timestamp' | 'imageUrl'>> = {
  'Black Soil': {
    detectedSoilType: 'Black Soil',
    confidence: 93.4,
    nutrients: {
      nitrogen: 142, // mg/kg
      phosphorus: 46,
      potassium: 210,
      ph: 7.4,
      moisture: 38,
      organicMatter: 1.8,
      electricalConductivity: 0.45,
    },
    characteristics: {
      texture: 'Clayey Loam with high montmorillonite clay content',
      waterRetention: 'Very High',
      drainage: 'Moderate',
      aeration: 'Moderate',
    },
    suitableCrops: ['Wheat', 'Cotton', 'Soybean', 'Chickpea (Chana)', 'Sugarcane', 'Sunflower'],
    recommendations: [
      'Excellent moisture retention capacity; deep cracks during dry spells aid natural aeration.',
      'Rich in calcium, potassium, and magnesium, but requires supplementary phosphorus application.',
      'Avoid heavy overhead irrigation immediately prior to anticipated rainfall to prevent waterlogging.',
    ],
    fertilizerAdvice: [
      'Apply DAP (Di-Ammonium Phosphate) @ 50 kg/acre at time of sowing.',
      'Top-dress with Urea @ 35 kg/acre during first irrigation (CRI stage at 21 days).',
      'Incorporate zinc sulphate @ 10 kg/acre if micro-nutrient deficiency is observed.',
    ],
  },
  'Alluvial Soil': {
    detectedSoilType: 'Alluvial Soil',
    confidence: 91.8,
    nutrients: {
      nitrogen: 165,
      phosphorus: 54,
      potassium: 190,
      ph: 6.8,
      moisture: 32,
      organicMatter: 2.1,
      electricalConductivity: 0.38,
    },
    characteristics: {
      texture: 'Loamy to sandy loam, highly fertile depositional silt',
      waterRetention: 'High',
      drainage: 'Good',
      aeration: 'High',
    },
    suitableCrops: ['Rice (Paddy)', 'Wheat', 'Maize', 'Sugarcane', 'Mustard', 'Jute', 'Vegetables'],
    recommendations: [
      'Among the most fertile agricultural soils in the Indo-Gangetic and river valley plains.',
      'Responds exceptionally well to balanced NPK fertilisation and organic compost.',
      'Maintain regular irrigation schedules due to porous sub-layers.',
    ],
    fertilizerAdvice: [
      'Apply balanced N:P:K (120:60:40 kg/ha equivalent).',
      'Add 5 tonnes of Farm Yard Manure (FYM) per acre prior to tillage to sustain organic carbon.',
    ],
  },
  'Red Soil': {
    detectedSoilType: 'Red Soil',
    confidence: 89.6,
    nutrients: {
      nitrogen: 110,
      phosphorus: 32,
      potassium: 145,
      ph: 6.2,
      moisture: 24,
      organicMatter: 1.1,
      electricalConductivity: 0.25,
    },
    characteristics: {
      texture: 'Porous, coarse sandy-clay with high ferric oxide content',
      waterRetention: 'Moderate',
      drainage: 'Good',
      aeration: 'High',
    },
    suitableCrops: ['Groundnut', 'Millets (Ragi, Bajra)', 'Pulses (Arhar/Tur)', 'Cotton', 'Tobacco', 'Oilseeds'],
    recommendations: [
      'Soil is porous and slightly acidic; benefits from liming or gypsum if pH drops below 6.0.',
      'Requires frequent, moderate irrigation rather than deep infrequent flooding.',
      'Higher requirement for phosphorus and nitrogen supplements.',
    ],
    fertilizerAdvice: [
      'Apply Single Super Phosphate (SSP) @ 60 kg/acre to replenish phosphorus.',
      'Add bio-fertilizers (Rhizobium culture for pulses) to boost biological nitrogen fixation.',
    ],
  },
  'Cinder Soil': {
    detectedSoilType: 'Cinder Soil',
    confidence: 88.2,
    nutrients: {
      nitrogen: 95,
      phosphorus: 28,
      potassium: 160,
      ph: 6.5,
      moisture: 20,
      organicMatter: 0.9,
      electricalConductivity: 0.52,
    },
    characteristics: {
      texture: 'Granular, volcanic or coal-cinder derived, highly porous',
      waterRetention: 'Low',
      drainage: 'Excessive',
      aeration: 'High',
    },
    suitableCrops: ['Tuber Crops (Potato)', 'Succulents', 'Certain Legumes', 'Specific Root Vegetables'],
    recommendations: [
      'High drainage rate necessitates drip or micro-irrigation systems.',
      'Incorporate heavy organic compost or vermicompost to build up humus and moisture-holding capacity.',
    ],
    fertilizerAdvice: [
      'Apply split-dose fertigation to prevent nutrient leaching through porous granules.',
    ],
  },
  'Clayey Soil': {
    detectedSoilType: 'Clayey Soil',
    confidence: 90.5,
    nutrients: {
      nitrogen: 135,
      phosphorus: 40,
      potassium: 180,
      ph: 7.6,
      moisture: 42,
    },
    characteristics: {
      texture: 'Dense fine clay particles with heavy plasticity',
      waterRetention: 'Very High',
      drainage: 'Poor',
      aeration: 'Low',
    },
    suitableCrops: ['Paddy Rice', 'Broccoli', 'Cabbage', 'Sugarcane'],
    recommendations: [
      'Ensure proper drainage channels to prevent root rot during excessive monsoon rains.',
    ],
    fertilizerAdvice: ['Incorporate gypsum to improve soil structure and permeability.'],
  },
  'Sandy Soil': {
    detectedSoilType: 'Sandy Soil',
    confidence: 92.1,
    nutrients: {
      nitrogen: 85,
      phosphorus: 22,
      potassium: 120,
      ph: 6.6,
      moisture: 16,
    },
    characteristics: {
      texture: 'Coarse sand grains with large air pockets',
      waterRetention: 'Low',
      drainage: 'Excessive',
      aeration: 'High',
    },
    suitableCrops: ['Watermelon', 'Peanuts', 'Carrots', 'Potatoes', 'Barley'],
    recommendations: ['Requires frequent light irrigation and mulching to conserve moisture.'],
    fertilizerAdvice: ['Frequent slow-release fertilizers.'],
  },
  'Loamy Soil': {
    detectedSoilType: 'Loamy Soil',
    confidence: 94.0,
    nutrients: {
      nitrogen: 155,
      phosphorus: 50,
      potassium: 200,
      ph: 6.9,
      moisture: 35,
    },
    characteristics: {
      texture: 'Ideal balance of sand, silt, and clay',
      waterRetention: 'High',
      drainage: 'Good',
      aeration: 'High',
    },
    suitableCrops: ['Wheat', 'Sugarcane', 'Cotton', 'Vegetables', 'Pulses'],
    recommendations: ['Prime agricultural soil suited for wide crop rotation.'],
    fertilizerAdvice: ['Standard recommended dosage of NPK.'],
  },
};

export const mockSensorTelemetry: SensorTelemetry = {
  moisture: 38.4,
  temperature: 24.8,
  ph: 7.3,
  nitrogen: 142,
  phosphorus: 48,
  potassium: 195,
  batteryLevel: 94,
  signalStrength: 'Excellent',
  lastUpdated: '2 minutes ago',
  status: 'Connected',
};

export const mockSensorHistory24h: SensorHistoricalPoint[] = [
  { time: '00:00', moisture: 41, temperature: 19.5, ph: 7.3, nitrogen: 140, phosphorus: 48, potassium: 195 },
  { time: '04:00', moisture: 40, temperature: 18.2, ph: 7.3, nitrogen: 140, phosphorus: 48, potassium: 195 },
  { time: '08:00', moisture: 39, temperature: 21.0, ph: 7.3, nitrogen: 141, phosphorus: 48, potassium: 195 },
  { time: '12:00', moisture: 37, temperature: 26.5, ph: 7.4, nitrogen: 142, phosphorus: 47, potassium: 194 },
  { time: '16:00', moisture: 36, temperature: 27.2, ph: 7.4, nitrogen: 142, phosphorus: 47, potassium: 194 },
  { time: '20:00', moisture: 38, temperature: 23.4, ph: 7.3, nitrogen: 142, phosphorus: 48, potassium: 195 },
  { time: 'Now', moisture: 38.4, temperature: 24.8, ph: 7.3, nitrogen: 142, phosphorus: 48, potassium: 195 },
];

export const mockSensorHistory7d: SensorHistoricalPoint[] = [
  { time: 'Mon', moisture: 44, temperature: 22.0, ph: 7.2, nitrogen: 138, phosphorus: 46, potassium: 190 },
  { time: 'Tue', moisture: 42, temperature: 23.5, ph: 7.3, nitrogen: 139, phosphorus: 47, potassium: 192 },
  { time: 'Wed', moisture: 40, temperature: 24.0, ph: 7.3, nitrogen: 140, phosphorus: 47, potassium: 192 },
  { time: 'Thu', moisture: 39, temperature: 25.1, ph: 7.3, nitrogen: 141, phosphorus: 48, potassium: 194 },
  { time: 'Fri', moisture: 38, temperature: 24.8, ph: 7.4, nitrogen: 142, phosphorus: 48, potassium: 195 },
  { time: 'Sat', moisture: 37, temperature: 26.0, ph: 7.4, nitrogen: 142, phosphorus: 48, potassium: 195 },
  { time: 'Today', moisture: 38.4, temperature: 24.8, ph: 7.3, nitrogen: 142, phosphorus: 48, potassium: 195 },
];

export const mockSensorHistory30d: SensorHistoricalPoint[] = [
  { time: 'Week 1', moisture: 46, temperature: 21.0, ph: 7.2, nitrogen: 135, phosphorus: 45, potassium: 188 },
  { time: 'Week 2', moisture: 42, temperature: 22.5, ph: 7.3, nitrogen: 138, phosphorus: 46, potassium: 190 },
  { time: 'Week 3', moisture: 39, temperature: 24.0, ph: 7.3, nitrogen: 140, phosphorus: 47, potassium: 193 },
  { time: 'Week 4', moisture: 38.4, temperature: 24.8, ph: 7.3, nitrogen: 142, phosphorus: 48, potassium: 195 },
];

export const mockCropRecommendations: CropRecommendation[] = [
  {
    id: 'crop-wheat',
    cropName: 'Wheat (Sharbati)',
    scientificName: 'Triticum aestivum',
    suitabilityScore: 94,
    growingPeriodDays: '115 - 125 Days',
    waterRequirement: 'Moderate',
    soilCompatibility: 'Excellent in Black Soil & Alluvial Soil (pH 7.0 - 7.5)',
    expectedYield: '20 - 24 Quintals / Acre',
    estimatedProfitPerAcre: 48500,
    recommendedSowingPeriod: '15 Oct - 20 Nov (Rabi)',
    keyBenefits: [
      'Premium market premium for MP Sharbati variety in domestic mandis',
      'Well-suited to winter temperatures and current soil moisture (38%)',
      'Strong drought resistance during tillering stage',
    ],
    explanation: 'Recommended because your detected Black Soil with pH 7.3 and moderate nitrogen (142 mg/kg), along with the upcoming winter climate in Sehore (18-28°C), provides optimal conditions for high-gluten Sharbati Wheat.',
    riskFactors: ['Mild vulnerability to yellow rust during sudden humidity spikes', 'Critical need for timely CRI-stage irrigation'],
    iconEmoji: '🌾',
  },
  {
    id: 'crop-chickpea',
    cropName: 'Chickpea / Bengal Gram (Chana)',
    scientificName: 'Cicer arietinum (JG 11)',
    suitabilityScore: 89,
    growingPeriodDays: '95 - 105 Days',
    waterRequirement: 'Low',
    soilCompatibility: 'Very Good in Black Cotton Soil',
    expectedYield: '9 - 12 Quintals / Acre',
    estimatedProfitPerAcre: 41200,
    recommendedSowingPeriod: 'Late Oct - Mid Nov (Rabi)',
    keyBenefits: [
      'Low irrigation requirements; flourishes on residual soil moisture',
      'Fixes atmospheric nitrogen, enhancing soil fertility for next Kharif cycle',
      'High minimum support price (MSP) buffer and steady demand',
    ],
    explanation: 'Recommended as an excellent crop rotation choice. Deep root penetration in your Black Soil will maximize residual moisture with minimal electricity expenditure for water pumps.',
    riskFactors: ['Susceptible to pod borer (Helicoverpa armigera) during flowering stage'],
    iconEmoji: '🌱',
  },
  {
    id: 'crop-mustard',
    cropName: 'Mustard (Pusa Mustard-25)',
    scientificName: 'Brassica juncea',
    suitabilityScore: 85,
    growingPeriodDays: '105 - 115 Days',
    waterRequirement: 'Low',
    soilCompatibility: 'Good in Loamy to Clayey Soils',
    expectedYield: '8 - 10 Quintals / Acre',
    estimatedProfitPerAcre: 39000,
    recommendedSowingPeriod: 'Oct - Early Nov',
    keyBenefits: [
      'High oil-yield percentage with strong edible oil market rates',
      'Requires only 2-3 light irrigations throughout the lifecycle',
    ],
    explanation: 'A profitable cash oilseed suitable for current regional temperature forecasts and moderate soil potassium levels.',
    riskFactors: ['Aphid infestation during cloudy winter weather'],
    iconEmoji: '🌼',
  },
  {
    id: 'crop-cotton',
    cropName: 'Cotton (Bt Hybrid)',
    scientificName: 'Gossypium hirsutum',
    suitabilityScore: 82,
    growingPeriodDays: '150 - 170 Days',
    waterRequirement: 'Moderate',
    soilCompatibility: 'Native to Deep Black Cotton Soil',
    expectedYield: '12 - 15 Quintals / Acre',
    estimatedProfitPerAcre: 52000,
    recommendedSowingPeriod: 'May - June (Kharif)',
    keyBenefits: [
      'Deep black soil provides ideal lime and moisture reservoir for boll formation',
      'High total cash revenue potential per quintal',
    ],
    explanation: 'Prime selection for the upcoming Kharif cycle. Black soil holds high water capacity necessary for boll development.',
    riskFactors: ['Pink bollworm pressure during humid late monsoon'],
    iconEmoji: '☁️',
  },
];

export const mockDiseaseLibrary: Record<string, PlantDiseaseResult> = {
  'powdery-mildew': {
    id: 'powdery-mildew',
    plant: 'Wheat / Vegetables',
    disease: 'Powdery Mildew (Blumeria graminis)',
    isHealthy: false,
    confidence: 94.7,
    severity: 'Moderate',
    farmerExplanation: 'White or grayish powdery fungal patches have formed across the upper surface of the leaves. This blocks sunlight, reducing photosynthesis and weakening the plant.',
    symptoms: [
      'Powdery white talc-like coating on older leaves and stems',
      'Yellowing and premature drying of lower foliage',
      'Stunted spikelet growth and reduced grain filling',
    ],
    immediateActions: [
      'Inspect nearby crop rows to map the spread of fungal spores.',
      'Avoid high nitrogen top-dressing which promotes soft lush growth vulnerable to fungus.',
      'Ensure adequate row spacing to improve air circulation among dense crop canopies.',
    ],
    recommendedTreatments: [
      {
        type: 'Organic',
        name: 'Neem Oil Spray (1500 PPM) or Sour Buttermilk Solution',
        dosage: '5 ml Neem oil per litre of water OR 50 ml sour buttermilk/L',
        applicationMethod: 'Foliar spray during early morning hours',
      },
      {
        type: 'Chemical',
        name: 'Propiconazole 25% EC (Tilt)',
        dosage: '1 ml per litre of water (200 ml / acre in 200 L water)',
        applicationMethod: 'Targeted spray when 5% leaf area shows white pustules',
      },
      {
        type: 'Preventive',
        name: 'Sulfur Dust (80% WDG)',
        dosage: '2 - 2.5 g / litre water',
        applicationMethod: 'Prophylactic spray during high relative humidity periods (>80%)',
      },
    ],
    expertAdvisoryNote: 'Advisory: Treatment is most effective when applied at the first onset of white spots. Do not spray during peak afternoon heat (>32°C).',
  },
  'yellow-rust': {
    id: 'yellow-rust',
    plant: 'Wheat',
    disease: 'Stripe / Yellow Rust (Puccinia striiformis)',
    isHealthy: false,
    confidence: 96.2,
    severity: 'Severe',
    farmerExplanation: 'Yellowish-orange pustules arranged in prominent linear stripes along leaf veins. Spores can rapidly spread by wind across neighboring fields.',
    symptoms: [
      'Yellow powdery stripes parallel to leaf veins',
      'Yellow dust on farmer fingers upon touching affected leaf',
      'Premature chlorosis and leaf shriveling',
    ],
    immediateActions: [
      'Spray fungicide immediately within 48 hours to arrest spore dispersal.',
      'Alert neighboring farmers in the village block.',
    ],
    recommendedTreatments: [
      {
        type: 'Chemical',
        name: 'Tebuconazole 25.9% EC (Folicur) OR Propiconazole 25% EC',
        dosage: '1 ml / litre water (200 ml / acre)',
        applicationMethod: 'Thorough canopy coverage with knapsack sprayer',
      },
      {
        type: 'Organic',
        name: 'Cow urine + Hing (Asafoetida) bio-fungicide mixture',
        dosage: '1 litre cow urine + 10g Hing in 15 L water',
        applicationMethod: 'Foliar spray at early symptoms stage',
      },
      {
        type: 'Preventive',
        name: 'Grow rust-resistant wheat varieties (e.g. HD 3086, PBW 550, GW 322)',
        dosage: 'Certified seed treatment @ 2g Carbendazim / kg seed',
        applicationMethod: 'Pre-sowing seed inoculation',
      },
    ],
    expertAdvisoryNote: 'Urgent: Yellow rust can reduce grain yield by up to 40% if untreated during tillering or boot stage.',
  },
  'healthy-leaf': {
    id: 'healthy-leaf',
    plant: 'Wheat',
    disease: 'Healthy Crop — No Pathogen Detected',
    isHealthy: true,
    confidence: 98.4,
    severity: 'None',
    farmerExplanation: 'The leaf shows vibrant chlorophyll pigment, uniform green coloration, strong cell turgidity, and zero symptoms of fungal, bacterial, or pest damage.',
    symptoms: ['Uniform deep green color', 'Intact cuticle and leaf margins', 'Clean vascular veins'],
    immediateActions: ['Continue standard balanced irrigation and crop calendar schedule.'],
    recommendedTreatments: [
      {
        type: 'Preventive',
        name: '19:19:19 Water Soluble NPK foliar spray',
        dosage: '5g / litre water at 30 days interval',
        applicationMethod: 'Nutritional foliar boost',
      },
    ],
    expertAdvisoryNote: 'Your crop is in peak healthy condition. Keep monitoring leaf tips for moisture stress during sunny weeks.',
  },
};

export const mockCurrentWeather: WeatherCurrent = {
  temperature: 28,
  feelsLike: 29.5,
  humidity: 62,
  rainProbability: 15,
  windSpeed: 12,
  windDirection: 'North-East (NE)',
  condition: 'Partly Cloudy',
  icon: 'cloud-sun',
  uvIndex: 5,
  sunrise: '06:14 AM',
  sunset: '06:28 PM',
  pressure: 1012,
  airQualityIndex: 68,
  location: 'Sehore, Madhya Pradesh',
  lastUpdated: 'Just now',
};

export const mockHourlyForecast: HourlyForecastItem[] = [
  { time: '09:00', temperature: 24, rainProbability: 10, condition: 'Sunny', icon: 'sun' },
  { time: '12:00', temperature: 28, rainProbability: 15, condition: 'Partly Cloudy', icon: 'cloud-sun' },
  { time: '15:00', temperature: 30, rainProbability: 20, condition: 'Partly Cloudy', icon: 'cloud-sun' },
  { time: '18:00', temperature: 26, rainProbability: 35, condition: 'Cloudy', icon: 'cloud' },
  { time: '21:00', temperature: 23, rainProbability: 50, condition: 'Light Rain', icon: 'cloud-rain' },
  { time: '00:00', temperature: 21, rainProbability: 75, condition: 'Rain', icon: 'cloud-rain' },
];

export const mockDailyForecast: DailyForecastItem[] = [
  { day: 'Today', date: '28 Aug', tempMax: 30, tempMin: 20, rainProbability: 15, condition: 'Partly Cloudy', icon: 'cloud-sun' },
  { day: 'Tomorrow', date: '29 Aug', tempMax: 27, tempMin: 19, rainProbability: 78, condition: 'Heavy Rain Expected', icon: 'cloud-rain' },
  { day: 'Saturday', date: '30 Aug', tempMax: 28, tempMin: 19, rainProbability: 40, condition: 'Scattered Showers', icon: 'cloud-rain' },
  { day: 'Sunday', date: '31 Aug', tempMax: 29, tempMin: 20, rainProbability: 20, condition: 'Partly Cloudy', icon: 'cloud-sun' },
  { day: 'Monday', date: '01 Sep', tempMax: 31, tempMin: 21, rainProbability: 10, condition: 'Clear Sunshine', icon: 'sun' },
  { day: 'Tuesday', date: '02 Sep', tempMax: 31, tempMin: 21, rainProbability: 15, condition: 'Sunny', icon: 'sun' },
  { day: 'Wednesday', date: '03 Sep', tempMax: 30, tempMin: 20, rainProbability: 15, condition: 'Sunny', icon: 'sun' },
];

export const mockAgriAdvisories: AgriAdvisory[] = [
  {
    id: 'adv-irrigation-01',
    category: 'Irrigation',
    title: 'Postpone Scheduled Irrigation for 48 Hours',
    advice: '78% rainfall probability is forecasted for tomorrow (29 Aug) with expected precipitation of 25-35 mm. Delay tube-well irrigation to save electricity and prevent root waterlogging.',
    severity: 'alert',
    actionPrompt: 'Delay Irrigation to 31 August',
  },
  {
    id: 'adv-spray-02',
    category: 'Spraying',
    title: 'Ideal Spray Window: Friday Morning 07:00 AM',
    advice: 'Calm winds (< 8 km/h) and dry leaf canopy will allow maximum absorption of foliar micronutrients without drift or wash-off.',
    severity: 'info',
    actionPrompt: 'Schedule Spray Reminder',
  },
  {
    id: 'adv-disease-03',
    category: 'Fertilization',
    title: 'Post-Rainfall Urea Application Recommended',
    advice: 'Apply second dose of nitrogen top-dressing once soil moisture stabilizes post weekend rains for rapid vegetative expansion.',
    severity: 'info',
    actionPrompt: 'Add to Crop Tasks',
  },
];

export const mockCropLifecycleStages: CropLifecycleStage[] = [
  {
    id: 1,
    name: '1. Land Preparation',
    dayRange: 'Day -15 to 0',
    status: 'Completed',
    description: 'Deep summer ploughing followed by 2-3 harrowings and application of 5 tonnes Farm Yard Manure.',
    tasks: [
      { id: 't1', title: 'Deep ploughing with MB Plough', completed: true, priority: 'High' },
      { id: 't2', title: 'Apply well-decomposed FYM / Compost', completed: true, priority: 'Medium' },
      { id: 't3', title: 'Laser land leveling for uniform irrigation', completed: true, priority: 'High' },
    ],
  },
  {
    id: 2,
    name: '2. Sowing & Seed Treatment',
    dayRange: 'Day 1 to 5',
    status: 'Completed',
    description: 'Seed treatment with Trichoderma viride @ 4g/kg seed followed by seed drill sowing at 5cm depth.',
    tasks: [
      { id: 't4', title: 'Seed treatment with Thiram + Carbendazim (2:1)', completed: true, priority: 'High' },
      { id: 't5', title: 'Seed drill calibration (40 kg seed / acre)', completed: true, priority: 'High' },
      { id: 't6', title: 'Basal fertilizer application (DAP 50 kg/acre)', completed: true, priority: 'High' },
    ],
  },
  {
    id: 3,
    name: '3. Germination & Seedling',
    dayRange: 'Day 6 to 18',
    status: 'Completed',
    description: 'Emergence of green coleoptiles and initial root anchorage across rows.',
    tasks: [
      { id: 't7', title: 'Inspect germination percentage (>85% target)', completed: true, priority: 'Medium' },
      { id: 't8', title: 'Gap filling in sparse patches', completed: true, priority: 'Low' },
    ],
  },
  {
    id: 4,
    name: '4. Crown Root Initiation (CRI) & Tillering',
    dayRange: 'Day 19 to 35',
    status: 'In Progress',
    description: 'Most critical stage for wheat productivity. Initiation of secondary crown roots.',
    tasks: [
      { id: 't9', title: 'First critical irrigation (Crown Root stage)', dueInDays: 2, dueDate: '30 Aug', completed: false, priority: 'High' },
      { id: 't10', title: 'First top-dressing of Urea (35 kg/acre)', dueInDays: 4, dueDate: '01 Sep', completed: false, priority: 'High' },
      { id: 't11', title: 'Weed monitoring (Phalaris minor / Bathua)', dueInDays: 6, dueDate: '03 Sep', completed: false, priority: 'Medium' },
    ],
  },
  {
    id: 5,
    name: '5. Jointing & Stem Elongation',
    dayRange: 'Day 36 to 55',
    status: 'Upcoming',
    description: 'Rapid upward growth of stems and secondary tiller formation.',
    tasks: [
      { id: 't12', title: 'Second top dressing of Nitrogen', dueInDays: 22, completed: false, priority: 'High' },
      { id: 't13', title: 'Selective herbicide spray if broadleaf weeds persist', dueInDays: 26, completed: false, priority: 'Medium' },
    ],
  },
  {
    id: 6,
    name: '6. Booting & Earhead Emergence',
    dayRange: 'Day 56 to 75',
    status: 'Upcoming',
    description: 'Swelling of flag leaf sheath followed by earhead emergence.',
    tasks: [
      { id: 't14', title: 'Third irrigation at late boot stage', dueInDays: 42, completed: false, priority: 'High' },
      { id: 't15', title: 'Foliar spray of 13:0:45 (Potassium Nitrate) @ 1%', dueInDays: 48, completed: false, priority: 'Medium' },
    ],
  },
  {
    id: 7,
    name: '7. Flowering & Pollination',
    dayRange: 'Day 76 to 90',
    status: 'Upcoming',
    description: 'Anther emergence and self-pollination in wheat spikes.',
    tasks: [
      { id: 't16', title: 'Inspect for yellow rust symptoms on flag leaf', dueInDays: 62, completed: false, priority: 'High' },
      { id: 't17', title: 'Maintain light soil moisture; avoid water stress', dueInDays: 65, completed: false, priority: 'Medium' },
    ],
  },
  {
    id: 8,
    name: '8. Milking & Dough (Grain Filling)',
    dayRange: 'Day 91 to 108',
    status: 'Upcoming',
    description: 'Translocation of carbohydrates into developing grains from flag leaves.',
    tasks: [
      { id: 't18', title: 'Final light irrigation (dough stage)', dueInDays: 78, completed: false, priority: 'High' },
      { id: 't19', title: 'Bird scaring setup around field borders', dueInDays: 82, completed: false, priority: 'Low' },
    ],
  },
  {
    id: 9,
    name: '9. Ripening & Harvesting',
    dayRange: 'Day 109 to 125',
    status: 'Upcoming',
    description: 'Grains turn golden hard with moisture dropping below 12-14%. Ready for combine harvest.',
    tasks: [
      { id: 't20', title: 'Check grain hardness and moisture content', dueInDays: 95, completed: false, priority: 'High' },
      { id: 't21', title: 'Book Combine Harvester / Thresher machinery', dueInDays: 98, completed: false, priority: 'High' },
      { id: 't22', title: 'Clean storage bags and check Mandi rates', dueInDays: 102, completed: false, priority: 'Medium' },
    ],
  },
];

export const mockMandiPrices: MandiPriceItem[] = [
  {
    id: 'mandi-01',
    commodity: 'Wheat (Sharbati)',
    variety: 'Sharbati Super',
    marketName: 'Ashta APMC Mandi',
    district: 'Sehore',
    state: 'Madhya Pradesh',
    minPrice: 2850,
    maxPrice: 3450,
    modalPrice: 3220,
    priceChange: +3.8,
    lastUpdated: 'Today, 10:30 AM',
    historicalTrend: [
      { date: '22 Aug', price: 3050 },
      { date: '23 Aug', price: 3080 },
      { date: '24 Aug', price: 3120 },
      { date: '25 Aug', price: 3100 },
      { date: '26 Aug', price: 3160 },
      { date: '27 Aug', price: 3190 },
      { date: '28 Aug', price: 3220 },
    ],
  },
  {
    id: 'mandi-02',
    commodity: 'Wheat (Mill Quality)',
    variety: 'Lokwan / Desi',
    marketName: 'Ujjain Krishi Upaj Mandi',
    district: 'Ujjain',
    state: 'Madhya Pradesh',
    minPrice: 2350,
    maxPrice: 2620,
    modalPrice: 2480,
    priceChange: +1.2,
    lastUpdated: 'Today, 09:45 AM',
    historicalTrend: [
      { date: '22 Aug', price: 2420 },
      { date: '23 Aug', price: 2430 },
      { date: '24 Aug', price: 2450 },
      { date: '25 Aug', price: 2460 },
      { date: '26 Aug', price: 2460 },
      { date: '27 Aug', price: 2470 },
      { date: '28 Aug', price: 2480 },
    ],
  },
  {
    id: 'mandi-03',
    commodity: 'Soybean',
    variety: 'Yellow (JS 335)',
    marketName: 'Indore Mandi',
    district: 'Indore',
    state: 'Madhya Pradesh',
    minPrice: 4200,
    maxPrice: 4780,
    modalPrice: 4560,
    priceChange: -1.5,
    lastUpdated: 'Today, 11:15 AM',
    historicalTrend: [
      { date: '22 Aug', price: 4680 },
      { date: '23 Aug', price: 4650 },
      { date: '24 Aug', price: 4620 },
      { date: '25 Aug', price: 4600 },
      { date: '26 Aug', price: 4580 },
      { date: '27 Aug', price: 4570 },
      { date: '28 Aug', price: 4560 },
    ],
  },
  {
    id: 'mandi-04',
    commodity: 'Chickpea (Chana)',
    variety: 'Desi Chana (JG 11)',
    marketName: 'Bhopal Krishi Mandi',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
    minPrice: 5350,
    maxPrice: 6100,
    modalPrice: 5850,
    priceChange: +2.4,
    lastUpdated: 'Today, 10:00 AM',
    historicalTrend: [
      { date: '22 Aug', price: 5650 },
      { date: '23 Aug', price: 5700 },
      { date: '24 Aug', price: 5720 },
      { date: '25 Aug', price: 5780 },
      { date: '26 Aug', price: 5800 },
      { date: '27 Aug', price: 5820 },
      { date: '28 Aug', price: 5850 },
    ],
  },
  {
    id: 'mandi-05',
    commodity: 'Cotton',
    variety: 'Medium Staple',
    marketName: 'Khandwa APMC',
    district: 'Khandwa',
    state: 'Madhya Pradesh',
    minPrice: 6800,
    maxPrice: 7650,
    modalPrice: 7320,
    priceChange: +0.8,
    lastUpdated: 'Yesterday',
    historicalTrend: [
      { date: '22 Aug', price: 7200 },
      { date: '23 Aug', price: 7240 },
      { date: '24 Aug', price: 7250 },
      { date: '25 Aug', price: 7290 },
      { date: '26 Aug', price: 7300 },
      { date: '27 Aug', price: 7310 },
      { date: '28 Aug', price: 7320 },
    ],
  },
];

export const mockDefaultProfitInputs = {
  farmArea: 5,
  seedCost: 6500, // for 5 acres total
  fertilizerCost: 14200,
  pesticideCost: 4800,
  laborCost: 18500,
  irrigationCost: 7200,
  machineryCost: 16000,
  otherExpenses: 3500,
  expectedYieldPerAcre: 22, // Quintals per acre
  expectedSellingPricePerQuintal: 3200, // Sharbati Wheat
};

export const calculateProfit = (inputs: typeof mockDefaultProfitInputs): ProfitCostBreakdown => {
  const totalCost =
    inputs.seedCost +
    inputs.fertilizerCost +
    inputs.pesticideCost +
    inputs.laborCost +
    inputs.irrigationCost +
    inputs.machineryCost +
    inputs.otherExpenses;

  const totalYieldQuintals = inputs.expectedYieldPerAcre * inputs.farmArea;
  const grossRevenue = totalYieldQuintals * inputs.expectedSellingPricePerQuintal;
  const netProfit = grossRevenue - totalCost;
  const profitPerAcre = inputs.farmArea > 0 ? netProfit / inputs.farmArea : 0;
  const roiPercentage = totalCost > 0 ? Math.round((netProfit / totalCost) * 100) : 0;

  return {
    seedCost: inputs.seedCost,
    fertilizerCost: inputs.fertilizerCost,
    pesticideCost: inputs.pesticideCost,
    laborCost: inputs.laborCost,
    irrigationCost: inputs.irrigationCost,
    machineryCost: inputs.machineryCost,
    otherExpenses: inputs.otherExpenses,
    totalCost,
    expectedYieldQuintals: totalYieldQuintals,
    expectedSellingPricePerQuintal: inputs.expectedSellingPricePerQuintal,
    grossRevenue,
    netProfit,
    profitPerAcre,
    roiPercentage,
  };
};

export const mockNotifications: FarmNotification[] = [
  {
    id: 'notif-1',
    title: '⚠️ Heavy Rainfall Expected Tomorrow',
    message: 'Sehore district has a 78% rainfall probability (25-35 mm). Delay scheduled wheat tube-well irrigation to save power and prevent waterlogging.',
    timestamp: '15 mins ago',
    priority: 'Critical',
    type: 'weather',
    read: false,
    actionUrl: '/weather',
    actionLabel: 'View Weather Advisory',
  },
  {
    id: 'notif-2',
    title: '🌾 Crown Root Irrigation (CRI) Milestone Approaching',
    message: 'Your Wheat crop is at Day 22. First irrigation and nitrogen top-dressing is due in 2 days (post-rain on 31 Aug).',
    timestamp: '2 hours ago',
    priority: 'Warning',
    type: 'calendar',
    read: false,
    actionUrl: '/calendar',
    actionLabel: 'Open Crop Calendar',
  },
  {
    id: 'notif-3',
    title: '📈 Sharbati Wheat Rate Rose by ₹60 / Quintal',
    message: 'Ashta APMC Mandi opened strong at ₹3,220 / quintal today (+3.8% weekly gain).',
    timestamp: '5 hours ago',
    priority: 'Informational',
    type: 'market',
    read: true,
    actionUrl: '/market',
    actionLabel: 'Check Mandi Prices',
  },
  {
    id: 'notif-4',
    title: '🔋 Sensor Probe Battery at 94%',
    message: 'Field sensor node #GG-0826 is communicating with strong LoRa signal and healthy solar battery reserves.',
    timestamp: '1 day ago',
    priority: 'Informational',
    type: 'sensor',
    read: true,
    actionUrl: '/sensors',
    actionLabel: 'Inspect Sensors',
  },
];
