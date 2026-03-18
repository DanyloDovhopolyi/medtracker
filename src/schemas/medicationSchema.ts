import { z } from 'zod'
import { Frequency } from '@/types/medication'

export const medicationSchema = z.object({
    name: z
        .string()
        .min(1, 'Medication name is required')
        .min(2, 'Medication name must be at least 2 characters')
        .max(100, 'Medication name must be less than 100 characters'),
    dosage: z
        .string()
        .min(1, 'Dosage is required')
        .min(2, 'Dosage must be at least 2 characters')
        .max(50, 'Dosage must be less than 50 characters'),
    frequency: z.enum([
        Frequency.DAILY,
        Frequency.TWICE_DAILY,
        Frequency.THREE_TIMES_DAILY,
        Frequency.WEEKLY,
        Frequency.AS_NEEDED,
    ]),
    timeOfDay: z
        .array(z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format'))
        .min(1, 'At least one time is required')
        .max(10, 'Maximum 10 times allowed'),
    notes: z.string().max(500, 'Notes must be less than 500 characters'),
})

export type MedicationFormData = z.infer<typeof medicationSchema>
