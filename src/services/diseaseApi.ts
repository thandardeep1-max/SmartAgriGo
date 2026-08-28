import { API_CONFIG } from './apiConfig';
import { PlantDiseaseResult } from '../types';
import { mockDiseaseLibrary } from '../data/mockData';

export const diseaseApi = {
  /**
   * Diagnostic leaf scan using plant pathology CNN / vision model.
   */
  async analyzeLeafImage(imageFileOrBlob: File | Blob): Promise<PlantDiseaseResult> {
    if (API_CONFIG.DISEASE_API_URL) {
      try {
        const formData = new FormData();
        formData.append('file', imageFileOrBlob, 'leaf_sample.jpg');

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.DEFAULT_TIMEOUT_MS);

        const response = await fetch(`${API_CONFIG.DISEASE_API_URL}/predict-disease`, {
          method: 'POST',
          body: formData,
          signal: controller.signal,
        });
        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`Disease AI service error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return {
          id: `disease-${Date.now()}`,
          plant: data.plant || 'Wheat',
          disease: data.disease || 'Powdery Mildew',
          isHealthy: Boolean(data.is_healthy),
          confidence: data.confidence ? Math.round(data.confidence * 100) : 94.5,
          severity: data.severity || 'Moderate',
          imageUrl: URL.createObjectURL(imageFileOrBlob),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          farmerExplanation: data.farmer_explanation || 'Identified fungal pustules on the leaf blade.',
          symptoms: data.symptoms || [],
          immediateActions: data.immediate_actions || [],
          recommendedTreatments: data.treatments || [],
          expertAdvisoryNote: data.advisory_note || 'Recommendations are advisory in nature.',
        };
      } catch (err) {
        console.warn('Real Disease API failed or timed out. Falling back to Demo AI diagnostic library.', err);
      }
    }

    // Demo Mode Simulation with realistic latency for CNN processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const fileName = 'name' in imageFileOrBlob ? (imageFileOrBlob as File).name.toLowerCase() : '';
    let diseaseKey = 'powdery-mildew';

    if (fileName.includes('rust') || fileName.includes('yellow') || fileName.includes('stripe')) {
      diseaseKey = 'yellow-rust';
    } else if (fileName.includes('healthy') || fileName.includes('green') || fileName.includes('good')) {
      diseaseKey = 'healthy-leaf';
    } else {
      diseaseKey = 'powdery-mildew';
    }

    const template = mockDiseaseLibrary[diseaseKey];

    return {
      ...template,
      id: `leaf-scan-${Date.now()}`,
      imageUrl: URL.createObjectURL(imageFileOrBlob),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  },
};
