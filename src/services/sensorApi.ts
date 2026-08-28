import { SensorTelemetry, SensorHistoricalPoint } from '../types';
import {
  mockSensorTelemetry,
  mockSensorHistory24h,
  mockSensorHistory7d,
  mockSensorHistory30d,
} from '../data/mockData';

export const sensorApi = {
  async getLatestTelemetry(): Promise<SensorTelemetry> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    // Add micro jitter to make live telemetry feel authentically real
    const jitterMoisture = +(mockSensorTelemetry.moisture + (Math.random() * 0.4 - 0.2)).toFixed(1);
    const jitterTemp = +(mockSensorTelemetry.temperature + (Math.random() * 0.3 - 0.15)).toFixed(1);

    return {
      ...mockSensorTelemetry,
      moisture: jitterMoisture,
      temperature: jitterTemp,
      lastUpdated: 'Just now',
    };
  },

  async getHistoricalData(timeframe: 'daily' | 'weekly' | 'monthly'): Promise<SensorHistoricalPoint[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (timeframe === 'weekly') return mockSensorHistory7d;
    if (timeframe === 'monthly') return mockSensorHistory30d;
    return mockSensorHistory24h;
  },
};
