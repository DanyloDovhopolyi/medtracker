import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Medication, MedicationLog, DailyChecklist } from '@/types/medication'

interface MedicationsState {
    medications: Medication[]
    logs: MedicationLog[]
    checklists: DailyChecklist[]
}

const loadFromStorage = <T>(key: string, defaultValue: T): T => {
    try {
        const item = localStorage.getItem(key)
        return item ? JSON.parse(item) : defaultValue
    } catch {
        return defaultValue
    }
}

const initialState: MedicationsState = {
    medications: loadFromStorage('med-tracker-medications', []),
    logs: loadFromStorage('med-tracker-logs', []),
    checklists: loadFromStorage('med-tracker-checklists', []),
}

const medicationsSlice = createSlice({
    name: 'medications',
    initialState,
    reducers: {
        addMedication: (
            state,
            action: PayloadAction<Omit<Medication, 'id' | 'createdAt'>>
        ) => {
            const newMedication: Medication = {
                ...action.payload,
                id: crypto.randomUUID(),
                createdAt: new Date().toISOString(),
            }
            state.medications.push(newMedication)
            localStorage.setItem(
                'med-tracker-medications',
                JSON.stringify(state.medications)
            )
        },

        updateMedication: (
            state,
            action: PayloadAction<{ id: string; updates: Partial<Medication> }>
        ) => {
            const index = state.medications.findIndex((m) => m.id === action.payload.id)
            if (index !== -1) {
                state.medications[index] = {
                    ...state.medications[index],
                    ...action.payload.updates,
                }
                localStorage.setItem(
                    'med-tracker-medications',
                    JSON.stringify(state.medications)
                )
            }
        },

        deleteMedication: (state, action: PayloadAction<string>) => {
            state.medications = state.medications.filter((m) => m.id !== action.payload)
            localStorage.setItem(
                'med-tracker-medications',
                JSON.stringify(state.medications)
            )
        },

        logMedication: (
            state,
            action: PayloadAction<{ medicationId: string; scheduledTime: string }>
        ) => {
            const now = new Date()
            const today = now.toISOString().split('T')[0]

            const log: MedicationLog = {
                id: crypto.randomUUID(),
                medicationId: action.payload.medicationId,
                takenAt: now.toISOString(),
                scheduledTime: action.payload.scheduledTime,
                date: today,
            }

            state.logs.push(log)
            localStorage.setItem('med-tracker-logs', JSON.stringify(state.logs))

            const checklistIndex = state.checklists.findIndex((c) => c.date === today)
            if (checklistIndex !== -1) {
                const medIndex = state.checklists[checklistIndex].medications.findIndex(
                    (m) =>
                        m.medicationId === action.payload.medicationId &&
                        m.scheduledTime === action.payload.scheduledTime
                )
                if (medIndex !== -1) {
                    state.checklists[checklistIndex].medications[medIndex] = {
                        ...state.checklists[checklistIndex].medications[medIndex],
                        completed: true,
                        completedAt: now.toISOString(),
                    }
                    localStorage.setItem(
                        'med-tracker-checklists',
                        JSON.stringify(state.checklists)
                    )
                }
            }
        },

        unlogMedication: (
            state,
            action: PayloadAction<{ medicationId: string; scheduledTime: string }>
        ) => {
            const today = new Date().toISOString().split('T')[0]

            state.logs = state.logs.filter(
                (log) =>
                    !(
                        log.medicationId === action.payload.medicationId &&
                        log.scheduledTime === action.payload.scheduledTime &&
                        log.date === today
                    )
            )
            localStorage.setItem('med-tracker-logs', JSON.stringify(state.logs))

            const checklistIndex = state.checklists.findIndex((c) => c.date === today)
            if (checklistIndex !== -1) {
                const medIndex = state.checklists[checklistIndex].medications.findIndex(
                    (m) =>
                        m.medicationId === action.payload.medicationId &&
                        m.scheduledTime === action.payload.scheduledTime
                )
                if (medIndex !== -1) {
                    state.checklists[checklistIndex].medications[medIndex] = {
                        ...state.checklists[checklistIndex].medications[medIndex],
                        completed: false,
                        completedAt: undefined,
                    }
                    localStorage.setItem(
                        'med-tracker-checklists',
                        JSON.stringify(state.checklists)
                    )
                }
            }
        },

        generateTodayChecklist: (state) => {
            const today = new Date().toISOString().split('T')[0]
            const existingChecklist = state.checklists.find((c) => c.date === today)

            if (!existingChecklist) {
                const todayMeds = state.medications.flatMap((med) =>
                    med.timeOfDay.map((time) => ({
                        medicationId: med.id,
                        scheduledTime: time,
                        completed: false,
                    }))
                )

                const newChecklist: DailyChecklist = {
                    date: today,
                    medications: todayMeds,
                }

                state.checklists.push(newChecklist)
                localStorage.setItem(
                    'med-tracker-checklists',
                    JSON.stringify(state.checklists)
                )
            }
        },
    },
})

export const {
    addMedication,
    updateMedication,
    deleteMedication,
    logMedication,
    unlogMedication,
    generateTodayChecklist,
} = medicationsSlice.actions

export default medicationsSlice.reducer
