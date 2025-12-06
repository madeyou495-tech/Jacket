export interface UserInput {
  incomeLevel: number; // 1-10 scale
  messiness: number; // 1-10 scale
  monthsStored: number;
  inflationPerception: 'low' | 'medium' | 'high' | 'hyper';
}

export interface AnalysisResult {
  probability: number;
  currencyValue: number; // Adjusted value of 100 rub due to inflation
  foundItems: string[];
  aiComment: string;
}

export enum InflationLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  HYPER = 'hyper'
}