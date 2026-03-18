import { useState, useEffect } from 'react'
import { Header } from './components/Header/Header'
import { DailyChecklist } from './components/DailyChecklist/DailyChecklist'
import { AddMedication } from './components/AddMedication/AddMedication'
import { MedicationList } from './components/MedicationList/MedicationList'
import { CalendarView } from './components/CalendarView/CalendarView'
import { MedicationHistory } from './components/MedicationHistory/MedicationHistory'
import { useAppDispatch, useAppSelector } from './store/hooks'
import {
    addMedication,
    deleteMedication,
    logMedication,
    unlogMedication,
    generateTodayChecklist,
} from './store/medicationsSlice'
import { toggleTheme } from './store/themeSlice'
import {
    selectMedications,
    selectLogs,
    selectChecklists,
    selectTodayChecklist,
    selectStreak,
    selectTheme,
} from './store/selectors'

type Tab = 'today' | 'add' | 'list' | 'calendar' | 'history'

function App() {
    const [activeTab, setActiveTab] = useState<Tab>('today')
    const dispatch = useAppDispatch()

    const medications = useAppSelector(selectMedications)
    const logs = useAppSelector(selectLogs)
    const checklists = useAppSelector(selectChecklists)
    const todayChecklist = useAppSelector(selectTodayChecklist)
    const streak = useAppSelector(selectStreak)
    const theme = useAppSelector(selectTheme)

    useEffect(() => {
        dispatch(generateTodayChecklist())
    }, [dispatch])

    const handleToggleMedication = (
        medicationId: string,
        scheduledTime: string,
        isCompleted: boolean
    ) => {
        if (isCompleted) {
            dispatch(unlogMedication({ medicationId, scheduledTime }))
        } else {
            dispatch(logMedication({ medicationId, scheduledTime }))
        }
    }

    const handleAddMedication = (medication: Parameters<typeof addMedication>[0]) => {
        dispatch(addMedication(medication))
    }

    const handleDeleteMedication = (id: string) => {
        dispatch(deleteMedication(id))
    }

    const handleToggleTheme = () => {
        dispatch(toggleTheme())
    }

    const tabs = [
        { id: 'today' as Tab, label: 'Today', icon: '📋' },
        { id: 'add' as Tab, label: 'Add', icon: '➕' },
        { id: 'list' as Tab, label: 'Medications', icon: '💊' },
        { id: 'calendar' as Tab, label: 'Calendar', icon: '📅' },
        { id: 'history' as Tab, label: 'History', icon: '📊' },
    ]

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
            <Header streak={streak} theme={theme} onToggleTheme={handleToggleTheme} />

            {/* Navigation Tabs */}
            <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10 shadow-sm transition-colors">
                <div className="container mx-auto px-4">
                    <nav className="flex overflow-x-auto">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-4 sm:px-6 py-4 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                                    activeTab === tab.id
                                        ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                                        : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:border-gray-300 dark:hover:border-gray-600'
                                }`}
                            >
                                <span className="text-lg">{tab.icon}</span>
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                {activeTab === 'today' && (
                    <DailyChecklist
                        checklist={todayChecklist}
                        medications={medications}
                        onToggle={handleToggleMedication}
                    />
                )}
                {activeTab === 'add' && <AddMedication onAdd={handleAddMedication} />}
                {activeTab === 'list' && (
                    <MedicationList
                        medications={medications}
                        onDelete={handleDeleteMedication}
                    />
                )}
                {activeTab === 'calendar' && <CalendarView checklists={checklists} />}
                {activeTab === 'history' && (
                    <MedicationHistory logs={logs} medications={medications} />
                )}
            </main>
        </div>
    )
}

export default App
