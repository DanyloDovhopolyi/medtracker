import Title from '@/components/Title/Title'
import type { Medication } from '@/types/medication'
import { FrequencyLabels } from '@/types/medication'
import { useState } from 'react'

interface MedicationListProps {
    medications: Medication[]
    onDelete: (id: string) => void
}

function MedicationList({ medications, onDelete }: MedicationListProps) {
    const [expandedId, setExpandedId] = useState<string | null>(null)

    const toggleExpand = (id: string) => {
        setExpandedId(expandedId === id ? null : id)
    }

    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors">
                <Title title="All Medications" />

                {medications.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">📋</div>
                        <p className="text-gray-500 dark:text-gray-400 text-lg">
                            No medications added yet
                        </p>
                        <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                            Add your first medication to get started
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {medications.map((med) => {
                            const isExpanded = expandedId === med.id

                            return (
                                <div
                                    key={med.id}
                                    className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
                                >
                                    <div
                                        className="p-4 bg-gradient-to-r from-gray-50 to-white dark:from-gray-700 dark:to-gray-750 cursor-pointer"
                                        onClick={() => toggleExpand(med.id)}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg">
                                                        {med.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                                                            {med.name}
                                                        </h3>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                                            {med.dosage} •{' '}
                                                            {
                                                                FrequencyLabels[
                                                                    med.frequency
                                                                ]
                                                            }
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            <svg
                                                className={`w-5 h-5 text-gray-400 dark:text-gray-500 transition-transform ${
                                                    isExpanded ? 'rotate-180' : ''
                                                }`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M19 9l-7 7-7-7"
                                                />
                                            </svg>
                                        </div>
                                    </div>

                                    {isExpanded && (
                                        <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
                                            <div className="space-y-4">
                                                <div>
                                                    <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                                                        Schedule Times
                                                    </label>
                                                    <div className="flex flex-wrap gap-2 mt-2">
                                                        {med.timeOfDay.map(
                                                            (time, idx) => (
                                                                <span
                                                                    key={idx}
                                                                    className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-sm font-medium"
                                                                >
                                                                    {time}
                                                                </span>
                                                            )
                                                        )}
                                                    </div>
                                                </div>

                                                {med.notes && (
                                                    <div>
                                                        <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                                                            Notes
                                                        </label>
                                                        <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                                                            {med.notes}
                                                        </p>
                                                    </div>
                                                )}

                                                <div>
                                                    <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                                                        Added
                                                    </label>
                                                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                                                        {new Date(
                                                            med.createdAt
                                                        ).toLocaleDateString(undefined, {
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric',
                                                        })}
                                                    </p>
                                                </div>

                                                <div className="flex gap-2 pt-3 border-t border-gray-100 dark:border-gray-700">
                                                    <button
                                                        onClick={() => {
                                                            if (
                                                                confirm(
                                                                    `Are you sure you want to delete ${med.name}? This action cannot be undone.`
                                                                )
                                                            ) {
                                                                onDelete(med.id)
                                                            }
                                                        }}
                                                        className="flex-1 px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors font-medium"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}

export { MedicationList }
