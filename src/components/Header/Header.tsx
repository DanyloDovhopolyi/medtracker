import { ClipboardCheckIcon } from '@/icons/ClipboardCheckIcon'
import { MoonIcon } from '@/icons/MoonIcon'
import { SunIcon } from '@/icons/SunIcon'

interface HeaderProps {
    streak?: number
    theme: 'light' | 'dark'
    onToggleTheme: () => void
}

function Header({ streak = 0, theme, onToggleTheme }: HeaderProps) {
    return (
        <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 dark:from-gray-800 dark:via-gray-900 dark:to-black text-white shadow-lg transition-colors">
            <div className="container mx-auto px-4 py-4 sm:py-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 sm:p-3">
                            <ClipboardCheckIcon className="w-6 h-6 sm:w-8 sm:h-8" />
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                            Med Tracker
                        </h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={onToggleTheme}
                            className="p-2 sm:p-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 hover:bg-white/20 transition-all"
                            aria-label="Toggle theme"
                        >
                            {theme === 'light' ? (
                                <MoonIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                            ) : (
                                <SunIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                            )}
                        </button>

                        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-2 sm:px-5 sm:py-3 border border-white/20">
                            <div className="text-xl sm:text-2xl">🔥</div>
                            <div className="flex flex-col items-start">
                                <span className="text-xs sm:text-sm font-medium text-white/80">
                                    Streak
                                </span>
                                <span className="text-lg sm:text-2xl font-bold leading-none">
                                    {streak} {streak === 1 ? 'day' : 'days'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export { Header }
