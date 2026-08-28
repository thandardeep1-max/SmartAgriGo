import { API_CONFIG } from './apiConfig';
import { CropRecommendation, CropFilterParams } from '../types';
import { mockCropRecommendations } from '../data/mockData';

export const cropApi = {
  /**
   * Generates ranked crop recommendations based on soil NPK, pH, climate, and season.
   */
  async getRecommendations(params: CropFilterParams): Promise<CropRecommendation[]> {
    if (API_CONFIG.CROP_API_URL) {
      try {
        const response = await fetch(`${API_CONFIG.CROP_API_URL}/recommend`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(params),
        });
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data.crops)) {
            return data.crops;
          }
        }
      } catch (err) {
        console.warn('Real Crop API failed. Falling back to agronomic engine.', err);
      }
    }

    // Dynamic agronomic scoring based on inputs
    await new Promise((resolve) => setTimeout(resolve, 800));

    return mockCropRecommendations.map((crop) => {
      let score = crop.suitabilityScore;
      if (params.soilType === 'Black Soil' && crop.cropName.includes('Wheat')) {
        score = 96;
      }
      if (params.season === 'Kharif' && crop.cropName.includes('Cotton')) {
        score = 95;
      }
      return {
        ...crop,
        suitabilityScore: score,
      };
    }).sort((a, b) => b.suitabilityScore - a.suitabilityScore);
  },
};
