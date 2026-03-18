import Title from '@/components/Title/Title'
import type { Medication, DailyChecklist as DailyChecklistType } from '@/types/medication'

interface DailyChecklistProps {
    checklist: DailyChecklistType
    medications: Medication[]
    onToggle: (medicationId: string, scheduledTime: string, completed: boolean) => void
}

function DailyChecklist({ checklist, medications, onToggle }: DailyChecklistProps) {
    const getMedicationById = (id: string) => medications.find((m) => m.id === id)

    const sortedMeds = [...checklist.medications].sort((a, b) =>
        a.scheduledTime.localeCompare(b.scheduledTime)
    )

    const completedCount = checklist.medications.filter((m) => m.completed).length
    const totalCount = checklist.medications.length
    const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <Title title="Today's Medications" />
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {completedCount} of {totalCount} completed
                        </p>
                    </div>
                    <div className="text-right">
                        <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                            {Math.round(progress)}%
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                            Progress
                        </div>
                    </div>
                </div>

                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-6">
                    <div
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-blue-600 dark:to-indigo-700 h-2.5 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {totalCount === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">💊</div>
                        <p className="text-gray-500 dark:text-gray-400 text-lg">
                            No medications scheduled for today
                        </p>
                        <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                            Add medications to get started
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {sortedMeds.map((item) => {
                            const medication = getMedicationById(item.medicationId)
                            if (!medication) return null

                            return (
                                <div
                                    key={`${item.medicationId}-${item.scheduledTime}`}
                                    className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${
                                        item.completed
                                            ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                                            : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-600'
                                    }`}
                                >
                                    <button
                                        onClick={() =>
                                            onToggle(
                                                item.medicationId,
                                                item.scheduledTime,
                                                item.completed
                                            )
                                        }
                                        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                                            item.completed
                                                ? 'bg-green-500 dark:bg-green-600 border-green-500 dark:border-green-600'
                                                : 'border-gray-300 dark:border-gray-500 hover:border-blue-500 dark:hover:border-blue-400'
                                        }`}
                                    >
                                        {item.completed && (
                                            <svg
                                                className="w-4 h-4 text-white"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        )}
                                    </button>

                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <h3
                                                className={`font-semibold ${
                                                    item.completed
                                                        ? 'text-green-700 dark:text-green-500 line-through'
                                                        : 'text-gray-900 dark:text-white'
                                                }`}
                                            >
                                                {medication.name}
                                            </h3>
                                            <span className="text-sm text-gray-500 dark:text-gray-400">
                                                {medication.dosage}
                                            </span>
                                        </div>
                                        {medication.notes && (
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                                {medication.notes}
                                            </p>
                                        )}
                                    </div>

                                    <div className="text-right">
                                        <div className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                                            {item.scheduledTime}
                                        </div>
                                        {item.completed && item.completedAt && (
                                            <div className="text-xs text-green-600 dark:text-green-400">
                                                ✓ Taken at{' '}
                                                {new Date(
                                                    item.completedAt
                                                ).toLocaleTimeString([], {
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                })}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}

export { DailyChecklist }
