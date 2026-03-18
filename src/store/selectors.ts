import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from './store.ts'
import type { DailyChecklist, Medication } from '@/types/medication'

export const selectMedications = (state: RootState) => state.medications.medications
export const selectLogs = (state: RootState) => state.medications.logs
export const selectChecklists = (state: RootState) => state.medications.checklists
export const selectTheme = (state: RootState) => state.theme.theme

export const selectTodayChecklist = createSelector(
    [selectChecklists, selectMedications],
    (checklists: DailyChecklist[], medications: Medication[]): DailyChecklist => {
        const today = new Date().toISOString().split('T')[0]
        const existingChecklist = checklists.find((c: DailyChecklist) => c.date === today)

        if (existingChecklist) {
            return existingChecklist
        }

        const todayMeds = medications.flatMap((med: Medication) =>
            med.timeOfDay.map((time: string) => ({
                medicationId: med.id,
                scheduledTime: time,
                completed: false,
            }))
        )

        return {
            date: today,
            medications: todayMeds,
        }
    }
)

export const selectStreak = createSelector(
    [selectChecklists],
    (checklists: DailyChecklist[]): number => {
        const sortedChecklists = [...checklists].sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        )

        let streak = 0
        const today = new Date().toISOString().split('T')[0]

        for (let i = 0; i < sortedChecklists.length; i++) {
            const checklist = sortedChecklists[i]
            const expectedDate = new Date(today)
            expectedDate.setDate(expectedDate.getDate() - i)

            if (checklist.date !== expectedDate.toISOString().split('T')[0]) {
                break
            }

            const allCompleted =
                checklist.medications.length > 0 &&
                checklist.medications.every(
                    (m: DailyChecklist['medications'][0]) => m.completed
                )

            if (allCompleted) {
                streak++
            } else if (i === 0 && checklist.date === today) {
                continue
            } else {
                break
            }
        }

        return streak
    }
)
