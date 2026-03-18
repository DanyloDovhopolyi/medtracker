import { useState, useMemo, type JSX } from 'react'
import { DayPicker, type Modifiers } from 'react-day-picker'
import { format } from 'date-fns'
import type { DailyChecklist } from '@/types/medication'
import Title from '@/components/Title/Title'
import 'react-day-picker/style.css'

interface CalendarViewProps {
    checklists: DailyChecklist[]
}

function CalendarView({ checklists }: CalendarViewProps) {
    const [month, setMonth] = useState<Date>(new Date())

    const getChecklistForDate = (date: Date): DailyChecklist | undefined => {
        const dateStr = date.toISOString().split('T')[0]
        return checklists.find((c) => c.date === dateStr)
    }

    const getCompletionRate = (date: Date): number => {
        const checklist = getChecklistForDate(date)
        if (!checklist || checklist.medications.length === 0) return 0

        const completed = checklist.medications.filter((m) => m.completed).length
        return (completed / checklist.medications.length) * 100
    }

    const { completeDays, partialDays, missedDays } = useMemo(() => {
        const complete: Date[] = []
        const partial: Date[] = []
        const missed: Date[] = []

        checklists.forEach((checklist) => {
            const date = new Date(checklist.date + 'T00:00:00')
            if (checklist.medications.length === 0) return

            const dateStr = date.toISOString().split('T')[0]
            const checklist2 = checklists.find((c) => c.date === dateStr)
            if (!checklist2 || checklist2.medications.length === 0) return

            const completed = checklist2.medications.filter((m) => m.completed).length
            const rate = (completed / checklist2.medications.length) * 100

            if (rate === 100) {
                complete.push(date)
            } else if (rate > 0) {
                partial.push(date)
            } else {
                missed.push(date)
            }
        })

        return {
            completeDays: complete,
            partialDays: partial,
            missedDays: missed,
        }
    }, [checklists])

    const goToToday = () => {
        setMonth(new Date())
    }

    function CustomDay(props: {
        day: { date: Date }
        modifiers: Modifiers
    }): JSX.Element {
        const { day, modifiers } = props
        const date = day.date
        const checklist = getChecklistForDate(date)
        const hasMedications = checklist && checklist.medications.length > 0

        if (!hasMedications) {
            return (
                <button
                    type="button"
                    className="w-full h-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700/30 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all cursor-pointer flex items-center justify-center text-gray-700 dark:text-gray-300"
                >
                    {format(date, 'd')}
                </button>
            )
        }

        const completionRate = getCompletionRate(date)
        const completed = checklist.medications.filter((m) => m.completed).length
        const total = checklist.medications.length

        let badgeColor = ''
        let bgClasses = ''

        if (completionRate === 100) {
            badgeColor = 'bg-green-500'
            bgClasses =
                'bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30 border-green-200 dark:border-green-800'
        } else if (completionRate > 0) {
            badgeColor = 'bg-amber-500'
            bgClasses =
                'bg-amber-50 dark:bg-amber-900/20 hover:bg-amber-100 dark:hover:bg-amber-900/30 border-amber-200 dark:border-amber-800'
        } else {
            badgeColor = 'bg-red-500'
            bgClasses =
                'bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 border-red-200 dark:border-red-800'
        }

        const todayClasses = modifiers.today
            ? 'ring-2 ring-blue-500 dark:ring-blue-400 ring-offset-2 dark:ring-offset-gray-800'
            : ''

        return (
            <button
                type="button"
                className={`w-full h-full rounded-lg border transition-all cursor-pointer flex items-center justify-center text-gray-700 dark:text-gray-300 ${bgClasses} ${todayClasses} relative group`}
            >
                <div className="flex flex-col items-center justify-center gap-1">
                    <span
                        className={`text-sm font-medium ${
                            modifiers.today ? 'font-bold' : ''
                        }`}
                    >
                        {format(date, 'd')}
                    </span>
                    <div className="flex items-center gap-1">
                        <div className={`w-1.5 h-1.5 rounded-full ${badgeColor}`} />
                        <span className="text-xs font-medium">
                            {Math.round(completionRate)}%
                        </span>
                    </div>
                </div>
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                    {completed}/{total} completed
                </div>
            </button>
        )
    }

    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 transition-colors overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <Title title={format(month, 'MMMM yyyy')} />
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                Track your medication adherence
                            </p>
                        </div>
                        <button
                            onClick={goToToday}
                            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                        >
                            Today
                        </button>
                    </div>
                </div>

                <div className="p-6 [&_.rdp]:m-0">
                    <DayPicker
                        month={month}
                        onMonthChange={setMonth}
                        modifiers={{
                            complete: completeDays,
                            partial: partialDays,
                            missed: missedDays,
                        }}
                        classNames={{
                            root: 'w-full',
                            month: 'w-full',
                            month_caption: 'flex justify-center items-center h-10 mb-4',
                            caption_label:
                                'text-lg font-semibold text-gray-900 dark:text-gray-100',
                            nav: 'flex gap-1',
                            button_previous:
                                'h-8 w-8 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors inline-flex items-center justify-center',
                            button_next:
                                'h-8 w-8 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors inline-flex items-center justify-center',
                            month_grid: 'w-full border-collapse',
                            weekdays: 'flex',
                            weekday:
                                'text-gray-600 dark:text-gray-400 font-semibold text-xs uppercase tracking-wide w-full text-center py-2',
                            week: 'flex w-full',
                            day: 'relative p-0 text-center flex-1 aspect-square',
                            outside: 'text-gray-400 dark:text-gray-600 opacity-50',
                            disabled: 'opacity-50 cursor-not-allowed',
                        }}
                        components={{
                            Day: CustomDay,
                        }}
                    />
                </div>

                <div className="px-6 pb-6">
                    <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                            Adherence Legend
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-green-500 rounded-full" />
                                <span className="text-xs text-gray-600 dark:text-gray-400">
                                    100% Complete
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-amber-500 rounded-full" />
                                <span className="text-xs text-gray-600 dark:text-gray-400">
                                    Partial
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-red-500 rounded-full" />
                                <span className="text-xs text-gray-600 dark:text-gray-400">
                                    Missed
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full" />
                                <span className="text-xs text-gray-600 dark:text-gray-400">
                                    No Schedule
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export { CalendarView }
