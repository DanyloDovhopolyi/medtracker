import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { medicationSchema, type MedicationFormData } from '@/schemas/medicationSchema'
import Title from '@/components/Title/Title'
import type { Medication, FrequencyType } from '@/types/medication'
import { Frequency, FrequencyLabels } from '@/types/medication'

interface AddMedicationProps {
    onAdd: (medication: Omit<Medication, 'id' | 'createdAt'>) => void
    onCancel?: () => void
}

const frequencyOptions: { value: FrequencyType; label: string }[] = [
    { value: Frequency.DAILY, label: FrequencyLabels[Frequency.DAILY] },
    {
        value: Frequency.TWICE_DAILY,
        label: FrequencyLabels[Frequency.TWICE_DAILY],
    },
    {
        value: Frequency.THREE_TIMES_DAILY,
        label: FrequencyLabels[Frequency.THREE_TIMES_DAILY],
    },
    { value: Frequency.WEEKLY, label: FrequencyLabels[Frequency.WEEKLY] },
    { value: Frequency.AS_NEEDED, label: FrequencyLabels[Frequency.AS_NEEDED] },
]

function AddMedication({ onAdd, onCancel }: AddMedicationProps) {
    const methods = useForm<MedicationFormData>({
        resolver: zodResolver(medicationSchema),
        defaultValues: {
            name: '',
            dosage: '',
            frequency: Frequency.DAILY,
            timeOfDay: ['08:00'],
            notes: '',
        },
    })

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        control,
        formState: { errors },
    } = methods

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { fields, append, remove } = useFieldArray<any>({
        control,
        name: 'timeOfDay',
    })

    const frequency = watch('frequency')

    const handleFrequencyChange = (newFrequency: FrequencyType) => {
        setValue('frequency', newFrequency)

        let defaultTimes: string[] = []
        switch (newFrequency) {
            case Frequency.DAILY:
                defaultTimes = ['08:00']
                break
            case Frequency.TWICE_DAILY:
                defaultTimes = ['08:00', '20:00']
                break
            case Frequency.THREE_TIMES_DAILY:
                defaultTimes = ['08:00', '14:00', '20:00']
                break
            case Frequency.WEEKLY:
            case Frequency.AS_NEEDED:
                defaultTimes = ['08:00']
                break
        }

        setValue('timeOfDay', defaultTimes)
    }

    const onSubmit = (data: MedicationFormData) => {
        onAdd(data)
        reset()
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors">
            <Title title="Add New Medication" />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Medication Name *
                    </label>
                    <input
                        type="text"
                        {...register('name')}
                        className={`w-full px-4 py-2.5 border ${
                            errors.name
                                ? 'border-red-500 dark:border-red-400'
                                : 'border-gray-300 dark:border-gray-600'
                        } bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        placeholder="e.g., Aspirin"
                    />
                    {errors.name && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                            {errors.name.message}
                        </p>
                    )}
                </div>

                {/* Dosage */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Dosage *
                    </label>
                    <input
                        type="text"
                        {...register('dosage')}
                        className={`w-full px-4 py-2.5 border ${
                            errors.dosage
                                ? 'border-red-500 dark:border-red-400'
                                : 'border-gray-300 dark:border-gray-600'
                        } bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        placeholder="e.g., 100mg"
                    />
                    {errors.dosage && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                            {errors.dosage.message}
                        </p>
                    )}
                </div>

                {/* Frequency */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Frequency
                    </label>
                    <select
                        value={frequency}
                        onChange={(e) =>
                            handleFrequencyChange(e.target.value as FrequencyType)
                        }
                        className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        {frequencyOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    {errors.frequency && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                            {errors.frequency.message}
                        </p>
                    )}
                </div>

                {/* Time of Day */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Time(s) of Day
                    </label>
                    <div className="space-y-2">
                        {fields.map((field, index) => (
                            <div key={field.id} className="flex gap-2">
                                <input
                                    type="time"
                                    {...register(`timeOfDay.${index}`)}
                                    className={`flex-1 px-4 py-2.5 border ${
                                        errors.timeOfDay?.[index]
                                            ? 'border-red-500 dark:border-red-400'
                                            : 'border-gray-300 dark:border-gray-600'
                                    } bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                                />
                                {fields.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => remove(index)}
                                        className="px-3 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                    {errors.timeOfDay && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                            {errors.timeOfDay.message}
                        </p>
                    )}
                    <button
                        type="button"
                        onClick={() => append('12:00')}
                        className="mt-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                    >
                        + Add Another Time
                    </button>
                </div>

                {/* Notes */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Notes (Optional)
                    </label>
                    <textarea
                        {...register('notes')}
                        className={`w-full px-4 py-2.5 border ${
                            errors.notes
                                ? 'border-red-500 dark:border-red-400'
                                : 'border-gray-300 dark:border-gray-600'
                        } bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        placeholder="Any special instructions..."
                        rows={3}
                    />
                    {errors.notes && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                            {errors.notes.message}
                        </p>
                    )}
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4">
                    <button
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 dark:hover:from-blue-600 dark:hover:to-indigo-600 transition-all shadow-md hover:shadow-lg"
                    >
                        Add Medication
                    </button>
                    {onCancel && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    )
}

export { AddMedication }
