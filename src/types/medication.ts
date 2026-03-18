export const Frequency = {
  DAILY: "daily",
  TWICE_DAILY: "twice-daily",
  THREE_TIMES_DAILY: "three-times-daily",
  WEEKLY: "weekly",
  AS_NEEDED: "as-needed",
} as const;

export type FrequencyType = (typeof Frequency)[keyof typeof Frequency];

export const FrequencyLabels: Record<FrequencyType, string> = {
  [Frequency.DAILY]: "Once Daily",
  [Frequency.TWICE_DAILY]: "Twice Daily",
  [Frequency.THREE_TIMES_DAILY]: "Three Times Daily",
  [Frequency.WEEKLY]: "Weekly",
  [Frequency.AS_NEEDED]: "As Needed",
};

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: FrequencyType;
  timeOfDay: string[];
  notes?: string;
  createdAt: string;
}

export interface MedicationLog {
  id: string;
  medicationId: string;
  takenAt: string;
  scheduledTime: string;
  date: string;
}

export interface DailyChecklist {
  date: string;
  medications: {
    medicationId: string;
    scheduledTime: string;
    completed: boolean;
    completedAt?: string;
  }[];
}
