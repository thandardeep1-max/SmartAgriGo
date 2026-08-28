import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  SoilAnalysisResult,
  SensorTelemetry,
  CropRecommendation,
  PlantDiseaseResult,
  WeatherCurrent,
  HourlyForecastItem,
  DailyForecastItem,
  AgriAdvisory,
  CropLifecycleStage,
  MandiPriceItem,
  ProfitCostBreakdown,
  SoilType,
} from '../types';
import {
  mockSoilClassesData,
  mockSensorTelemetry,
  mockCropRecommendations,
  mockDiseaseLibrary,
  mockCurrentWeather,
  mockHourlyForecast,
  mockDailyForecast,
  mockAgriAdvisories,
  mockCropLifecycleStages,
  mockMandiPrices,
  mockDefaultProfitInputs,
  calculateProfit,
} from '../data/mockData';
import { sensorApi } from '../services/sensorApi';

interface FarmDataContextType {
  soilAnalysis: SoilAnalysisResult;
  setSoilAnalysis: (result: SoilAnalysisResult) => void;
  sensorTelemetry: SensorTelemetry;
  isSensorConnected: boolean;
  toggleSensorConnection: () => void;
  cropRecommendations: CropRecommendation[];
  setCropRecommendations: (crops: CropRecommendation[]) => void;
  latestDiseaseScan: PlantDiseaseResult | null;
  setLatestDiseaseScan: (scan: PlantDiseaseResult) => void;
  weather: WeatherCurrent;
  hourlyForecast: HourlyForecastItem[];
  dailyForecast: DailyForecastItem[];
  agriAdvisories: AgriAdvisory[];
  cropLifecycle: CropLifecycleStage[];
  toggleTaskCompletion: (stageId: number, taskId: string) => void;
  mandiPrices: MandiPriceItem[];
  profitInputs: typeof mockDefaultProfitInputs;
  setProfitInputs: React.Dispatch<React.SetStateAction<typeof mockDefaultProfitInputs>>;
  profitBreakdown: ProfitCostBreakdown;
  updateSoilType: (soilType: SoilType) => void;
}

const defaultSoilAnalysis: SoilAnalysisResult = {
  id: 'soil-default-01',
  detectedSoilType: 'Black Soil',
  confidence: 93.4,
  timestamp: 'Today, 08:30 AM',
  nutrients: mockSoilClassesData['Black Soil'].nutrients,
  characteristics: mockSoilClassesData['Black Soil'].characteristics,
  suitableCrops: mockSoilClassesData['Black Soil'].suitableCrops,
  recommendations: mockSoilClassesData['Black Soil'].recommendations,
  fertilizerAdvice: mockSoilClassesData['Black Soil'].fertilizerAdvice,
};

const FarmDataContext = createContext<FarmDataContextType | undefined>(undefined);

export const FarmDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [soilAnalysis, setSoilAnalysis] = useState<SoilAnalysisResult>(() => {
    const saved = localStorage.getItem('greengrid_soil');
    return saved ? JSON.parse(saved) : defaultSoilAnalysis;
  });

  const [sensorTelemetry, setSensorTelemetry] = useState<SensorTelemetry>(mockSensorTelemetry);
  const [isSensorConnected, setIsSensorConnected] = useState<boolean>(true);

  const [cropRecommendations, setCropRecommendations] = useState<CropRecommendation[]>(mockCropRecommendations);

  const [latestDiseaseScan, setLatestDiseaseScan] = useState<PlantDiseaseResult | null>(() => {
    return mockDiseaseLibrary['powdery-mildew'];
  });

  const [weather] = useState<WeatherCurrent>(mockCurrentWeather);
  const [hourlyForecast] = useState<HourlyForecastItem[]>(mockHourlyForecast);
  const [dailyForecast] = useState<DailyForecastItem[]>(mockDailyForecast);
  const [agriAdvisories] = useState<AgriAdvisory[]>(mockAgriAdvisories);

  const [cropLifecycle, setCropLifecycle] = useState<CropLifecycleStage[]>(() => {
    const saved = localStorage.getItem('greengrid_crop_lifecycle');
    return saved ? JSON.parse(saved) : mockCropLifecycleStages;
  });

  const [mandiPrices] = useState<MandiPriceItem[]>(mockMandiPrices);
  const [profitInputs, setProfitInputs] = useState(mockDefaultProfitInputs);

  // Profit breakdown recalculated automatically when inputs change
  const profitBreakdown = calculateProfit(profitInputs);

  // Periodic simulated micro-updates to live sensor readings
  useEffect(() => {
    if (!isSensorConnected) return;

    const interval = setInterval(async () => {
      try {
        const fresh = await sensorApi.getLatestTelemetry();
        setSensorTelemetry(fresh);
      } catch (err) {
        console.error('Error fetching live telemetry', err);
      }
    }, 12000);

    return () => clearInterval(interval);
  }, [isSensorConnected]);

  const toggleSensorConnection = () => {
    setIsSensorConnected((prev) => !prev);
    setSensorTelemetry((prev) => ({
      ...prev,
      status: !isSensorConnected ? 'Connected' : 'Disconnected',
    }));
  };

  const toggleTaskCompletion = (stageId: number, taskId: string) => {
    setCropLifecycle((prev) => {
      const updated = prev.map((stage) => {
        if (stage.id === stageId) {
          return {
            ...stage,
            tasks: stage.tasks.map((task) =>
              task.id === taskId ? { ...task, completed: !task.completed } : task
            ),
          };
        }
        return stage;
      });
      localStorage.setItem('greengrid_crop_lifecycle', JSON.stringify(updated));
      return updated;
    });
  };

  const updateSoilType = (soilType: SoilType) => {
    const template = mockSoilClassesData[soilType] || mockSoilClassesData['Black Soil'];
    const updated: SoilAnalysisResult = {
      id: `soil-${Date.now()}`,
      detectedSoilType: soilType,
      confidence: 94.0,
      timestamp: 'Just now',
      nutrients: template.nutrients,
      characteristics: template.characteristics,
      suitableCrops: template.suitableCrops,
      recommendations: template.recommendations,
      fertilizerAdvice: template.fertilizerAdvice,
    };
    setSoilAnalysis(updated);
    localStorage.setItem('greengrid_soil', JSON.stringify(updated));
  };

  return (
    <FarmDataContext.Provider
      value={{
        soilAnalysis,
        setSoilAnalysis,
        sensorTelemetry,
        isSensorConnected,
        toggleSensorConnection,
        cropRecommendations,
        setCropRecommendations,
        latestDiseaseScan,
        setLatestDiseaseScan,
        weather,
        hourlyForecast,
        dailyForecast,
        agriAdvisories,
        cropLifecycle,
        toggleTaskCompletion,
        mandiPrices,
        profitInputs,
        setProfitInputs,
        profitBreakdown,
        updateSoilType,
      }}
    >
      {children}
    </FarmDataContext.Provider>
  );
};

export const useFarmData = (): FarmDataContextType => {
  const context = useContext(FarmDataContext);
  if (!context) {
    throw new Error('useFarmData must be used within a FarmDataProvider');
  }
  return context;
};
