export type LanguageCode = 'en' | 'hi' | 'gu' | 'mr' | 'pa' | 'bn' | 'ta' | 'te' | 'kn' | 'ml';

export type SoilType = 'Alluvial Soil' | 'Black Soil' | 'Cinder Soil' | 'Red Soil' | 'Clayey Soil' | 'Sandy Soil' | 'Loamy Soil';

export interface FarmerUser {
  id: string;
  name: string;
  username: string;
  phone?: string;
  location: {
    village?: string;
    district: string;
    state: string;
    pincode?: string;
    latitude?: number;
    longitude?: number;
  };
  farmArea: number; // in acres
  farmAreaUnit: 'acres' | 'hectares' | 'bigha';
  primaryCrop: string;
  soilType: SoilType;
  preferredLanguage: LanguageCode;
  joinedDate: string;
  isDemo?: boolean;
}

export interface SoilNutrients {
  nitrogen: number; // mg/kg or N rating
  phosphorus: number; // mg/kg
  potassium: number; // mg/kg
  ph: number; // 0-14
  moisture: number; // %
  organicMatter?: number; // %
  electricalConductivity?: number; // dS/m
}

export interface SoilAnalysisResult {
  id: string;
  detectedSoilType: SoilType;
  confidence: number; // 0 - 100
  timestamp: string;
  imageUrl?: string;
  nutrients: SoilNutrients;
  characteristics: {
    texture: string;
    waterRetention: 'Low' | 'Moderate' | 'High' | 'Very High';
    drainage: 'Poor' | 'Moderate' | 'Good' | 'Excessive';
    aeration: 'Low' | 'Moderate' | 'High';
  };
  suitableCrops: string[];
  recommendations: string[];
  fertilizerAdvice: string[];
}

export interface SensorTelemetry {
  moisture: number; // %
  temperature: number; // °C
  ph: number;
  nitrogen: number; // mg/kg
  phosphorus: number; // mg/kg
  potassium: number; // mg/kg
  batteryLevel: number; // %
  signalStrength: 'Excellent' | 'Good' | 'Fair' | 'Weak';
  lastUpdated: string;
  status: 'Connected' | 'Disconnected' | 'Calibrating';
}

export interface SensorHistoricalPoint {
  time: string;
  moisture: number;
  temperature: number;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
}

export interface CropRecommendation {
  id: string;
  cropName: string;
  scientificName?: string;
  suitabilityScore: number; // 0 - 100
  growingPeriodDays: string; // e.g. "110-130 Days"
  waterRequirement: 'Low' | 'Moderate' | 'High' | 'Very High';
  soilCompatibility: string;
  expectedYield: string; // e.g. "20-25 Quintals/Acre"
  estimatedProfitPerAcre: number; // in INR
  recommendedSowingPeriod: string; // e.g. "Oct - Nov (Rabi)"
  keyBenefits: string[];
  explanation: string;
  riskFactors: string[];
  iconEmoji: string;
}

export interface CropFilterParams {
  soilType?: SoilType;
  nitrogen?: number;
  phosphorus?: number;
  potassium?: number;
  ph?: number;
  temperature?: number;
  humidity?: number;
  rainfall?: number;
  season?: 'Kharif' | 'Rabi' | 'Zaid' | 'All Year';
  location?: string;
}

export interface PlantDiseaseResult {
  id: string;
  plant: string;
  disease: string;
  isHealthy: boolean;
  confidence: number; // 0 - 100
  severity: 'Mild' | 'Moderate' | 'Severe' | 'None';
  imageUrl?: string;
  timestamp?: string;
  farmerExplanation: string;
  symptoms: string[];
  immediateActions: string[];
  recommendedTreatments: {
    type: 'Organic' | 'Chemical' | 'Preventive';
    name: string;
    dosage: string;
    applicationMethod: string;
  }[];
  expertAdvisoryNote: string;
}

export interface WeatherCurrent {
  temperature: number;
  feelsLike: number;
  humidity: number;
  rainProbability: number;
  windSpeed: number;
  windDirection: string;
  condition: 'Sunny' | 'Partly Cloudy' | 'Cloudy' | 'Light Rain' | 'Heavy Rain' | 'Thunderstorm';
  icon: string;
  uvIndex: number;
  sunrise: string;
  sunset: string;
  pressure: number;
  airQualityIndex: number;
  location: string;
  lastUpdated: string;
}

export interface HourlyForecastItem {
  time: string;
  temperature: number;
  rainProbability: number;
  condition: string;
  icon: string;
}

export interface DailyForecastItem {
  day: string;
  date: string;
  tempMax: number;
  tempMin: number;
  rainProbability: number;
  condition: string;
  icon: string;
}

export interface AgriAdvisory {
  id: string;
  category: 'Irrigation' | 'Spraying' | 'Fertilization' | 'Harvest' | 'Severe Weather';
  title: string;
  advice: string;
  severity: 'info' | 'warning' | 'alert';
  actionPrompt: string;
}

export interface CropLifecycleStage {
  id: number;
  name: string;
  dayRange: string; // e.g. "Day 1 - 10"
  status: 'Completed' | 'In Progress' | 'Upcoming';
  description: string;
  tasks: {
    id: string;
    title: string;
    dueInDays?: number;
    dueDate?: string;
    completed: boolean;
    priority: 'Low' | 'Medium' | 'High';
  }[];
}

export interface MandiPriceItem {
  id: string;
  commodity: string;
  variety: string;
  marketName: string;
  district: string;
  state: string;
  minPrice: number; // Rs per quintal
  maxPrice: number;
  modalPrice: number;
  priceChange: number; // % change (+ or -)
  lastUpdated: string;
  historicalTrend: { date: string; price: number }[];
}

export interface ProfitCostBreakdown {
  seedCost: number;
  fertilizerCost: number;
  pesticideCost: number;
  laborCost: number;
  irrigationCost: number;
  machineryCost: number;
  otherExpenses: number;
  totalCost: number;
  expectedYieldQuintals: number;
  expectedSellingPricePerQuintal: number;
  grossRevenue: number;
  netProfit: number;
  profitPerAcre: number;
  roiPercentage: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  contextSourcesUsed?: string[];
  audioPlaying?: boolean;
}

export interface FarmNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  priority: 'Informational' | 'Warning' | 'Critical';
  type: 'weather' | 'disease' | 'irrigation' | 'market' | 'sensor' | 'calendar';
  read: boolean;
  actionUrl?: string;
  actionLabel?: string;
}
