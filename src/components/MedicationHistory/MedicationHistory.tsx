import Title from '@/components/Title/Title'
import type { MedicationLog, Medication } from '@/types/medication'

interface MedicationHistoryProps {
    logs: MedicationLog[]
    medications: Medication[]
}

function MedicationHistory({ logs, medications }: MedicationHistoryProps) {
    const getMedicationById = (id: string) => medications.find((m) => m.id === id)

    const logsByDate = logs.reduce((acc, log) => {
        if (!acc[log.date]) {
            acc[log.date] = []
        }
        acc[log.date].push(log)
        return acc
    }, {} as Record<string, MedicationLog[]>)

    const sortedDates = Object.keys(logsByDate).sort((a, b) => b.localeCompare(a))

    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors">
                <Title title="Medication History" />

                {logs.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">📊</div>
                        <p className="text-gray-500 dark:text-gray-400 text-lg">
                            No history yet
                        </p>
                        <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                            Start taking your medications to see your history
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {sortedDates.map((date) => {
                            const dateLogs = logsByDate[date]
                            const dateObj = new Date(date)
                            const isToday =
                                date === new Date().toISOString().split('T')[0]

                            return (
                                <div
                                    key={date}
                                    className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
                                >
                                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                                        <h3 className="font-semibold text-gray-900 dark:text-white">
                                            {isToday
                                                ? 'Today'
                                                : dateObj.toLocaleDateString(undefined, {
                                                      weekday: 'long',
                                                      year: 'numeric',
                                                      month: 'long',
                                                      day: 'numeric',
                                                  })}
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                            {dateLogs.length} medication
                                            {dateLogs.length !== 1 ? 's' : ''} taken
                                        </p>
                                    </div>

                                    <div className="divide-y divide-gray-100 dark:divide-gray-700">
                                        {dateLogs
                                            .sort(
                                                (a, b) =>
                                                    new Date(b.takenAt).getTime() -
                                                    new Date(a.takenAt).getTime()
                                            )
                                            .map((log) => {
                                                const medication = getMedicationById(
                                                    log.medicationId
                                                )
                                                if (!medication) return null

                                                const takenTime = new Date(log.takenAt)
                                                const scheduledTimeParts =
                                                    log.scheduledTime.split(':')
                                                const scheduledTime = new Date(log.date)
                                                scheduledTime.setHours(
                                                    parseInt(scheduledTimeParts[0]),
                                                    parseInt(scheduledTimeParts[1])
                                                )

                                                const timeDiff =
                                                    takenTime.getTime() -
                                                    scheduledTime.getTime()
                                                const minutesDiff = Math.round(
                                                    timeDiff / 60000
                                                )
                                                const isLate = minutesDiff > 30
                                                const isEarly = minutesDiff < -30

                                                return (
                                                    <div
                                                        key={log.id}
                                                        className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                                                    >
                                                        <div className="flex items-start justify-between">
                                                            <div className="flex-1">
                                                                <div className="flex items-center gap-2">
                                                                    <h4 className="font-semibold text-gray-900 dark:text-white">
                                                                        {medication.name}
                                                                    </h4>
                                                                    <span className="text-sm text-gray-500 dark:text-gray-400">
                                                                        {
                                                                            medication.dosage
                                                                        }
                                                                    </span>
                                                                </div>
                                                                <div className="flex items-center gap-3 mt-2 text-sm text-gray-600 dark:text-gray-400">
                                                                    <div className="flex items-center gap-1">
                                                                        <svg
                                                                            className="w-4 h-4"
                                                                            fill="none"
                                                                            stroke="currentColor"
                                                                            viewBox="0 0 24 24"
                                                                        >
                                                                            <path
                                                                                strokeLinecap="round"
                                                                                strokeLinejoin="round"
                                                                                strokeWidth={
                                                                                    2
                                                                                }
                                                                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                                                            />
                                                                        </svg>
                                                                        <span>
                                                                            Taken at{' '}
                                                                            {takenTime.toLocaleTimeString(
                                                                                [],
                                                                                {
                                                                                    hour: '2-digit',
                                                                                    minute: '2-digit',
                                                                                }
                                                                            )}
                                                                        </span>
                                                                    </div>
                                                                    <div className="text-gray-400">
                                                                        •
                                                                    </div>
                                                                    <span>
                                                                        Scheduled:{' '}
                                                                        {
                                                                            log.scheduledTime
                                                                        }{' '}
                                                                    </span>
                                                                </div>
                                                                {(isLate || isEarly) && (
                                                                    <div className="mt-1">
                                                                        <span
                                                                            className={`text-xs px-2 py-1 rounded-full ${
                                                                                isLate
                                                                                    ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400'
                                                                                    : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                                                                            }`}
                                                                        >
                                                                            {isLate
                                                                                ? `${minutesDiff} min late`
                                                                                : `${Math.abs(
                                                                                      minutesDiff
                                                                                  )} min early`}
                                                                        </span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                            <div className="text-green-500 dark:text-green-400">
                                                                <svg
                                                                    className="w-6 h-6"
                                                                    fill="currentColor"
                                                                    viewBox="0 0 20 20"
                                                                >
                                                                    <path
                                                                        fillRule="evenodd"
                                                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                                                        clipRule="evenodd"
                                                                    />
                                                                </svg>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )
                                            })}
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

export { MedicationHistory }
