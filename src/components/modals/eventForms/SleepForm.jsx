import { Button, Label, TextInput, Textarea } from "flowbite-react"
import { useState } from "react"
import { DateTimeRangePicker } from "../../../components/DateTimeRangePicker.jsx"
import { formatDuration } from "../../../utils/DateUtils.js"

export function SleepForm({
    initialValues,
    onSave,
    isSubmitting,
    setStep,
    showBackButton,
    onCancelEdit
}) {
    const [notes, setNotes] = useState(initialValues?.notes ?? "")
    const [selectedDates, setSelectedDates] = useState(() => {
        const now = new Date();

        return {
            start: initialValues?.startTime
                ? new Date(initialValues.startTime)
                : new Date(now.getTime() - 60 * 60 * 1000),

            end: initialValues?.endTime
                ? new Date(initialValues.endTime)
                : now
        };
    });

    const validateSleepRange = (start, end) => {
        const now = new Date();

        if (
            !(start instanceof Date) ||
            !(end instanceof Date) ||
            Number.isNaN(start.getTime()) ||
            Number.isNaN(end.getTime())
        ) {
            return "A valid start and end date are required.";
        }

        if (start > now || end > now) {
            return "Sleep timestamps cannot be in the future.";
        }

        if (end <= start) {
            return "End date and time must be after the start date and time.";
        }

        const durationMinutes = Math.round(
            (end - start) / (1000 * 60)
        );

        if (durationMinutes <= 0) {
            return "Sleep duration must be greater than zero minutes.";
        }

        return null;
    };

    const validationError = validateSleepRange(
        selectedDates.start,
        selectedDates.end
    );

    const durationMinutes = Math.round(
        (selectedDates.end - selectedDates.start) / (1000 * 60)
    );

    const canSave = !validationError && !isSubmitting;

    const handleSave = (e) => {
        e.preventDefault();

        const error = validateSleepRange(
            selectedDates.start,
            selectedDates.end
        );

        if (error || isSubmitting) {
            return;
        }

        onSave({
            amount: durationMinutes,
            notes,
            eventTime: selectedDates.start,
            startTime: selectedDates.start,
            endTime: selectedDates.end
        });
    };

    return (
        <form
            onSubmit={handleSave}
            className="mx-auto max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-gray-100"
        >
            <div className="mb-6 text-center">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Log Sleep Session</h1>
                <p className="text-sm text-gray-500 mt-1">Record your baby's sleep sessions</p>
            </div>

            <div>
                <DateTimeRangePicker
                    startDate={selectedDates.start}
                    endDate={selectedDates.end}
                    onDateTimeChange={setSelectedDates}
                />

                {validationError && (
                    <p className="mt-2 text-sm text-red-600">
                        {validationError}
                    </p>
                )}
            </div>

            <div className="space-y-4 mb-6 text-left">
                <div>
                    <Label htmlFor="amountInput" className="mb-1.5 block text-xs font-semibold text-gray-600 uppercase tracking-wider pt-4">
                        Sleep Duration
                    </Label>
                    <TextInput
                        id="durationInput"
                        type="text"
                        value={validationError ? "—" : formatDuration(durationMinutes)}
                        readOnly
                        disabled
                    />
                </div>

                <div>
                    <Label htmlFor="notesInput" className="mb-1.5 block text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Notes
                    </Label>
                    <Textarea
                        id="notesInput"
                        placeholder="Any waking up, fussiness, etc..."
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="text-sm"
                    />
                </div>

            </div>

            <div className="flex flex-col gap-2">
                <Button
                    type="submit"
                    color="blue"
                    disabled={!canSave}
                    className="w-full"
                >
                    {isSubmitting ? 'Saving...' : 'Save'}
                </Button>
                {showBackButton && (
                    <Button
                        type="button"
                        color="gray"
                        onClick={() => setStep(1)}
                        className="w-full"
                    >
                        Back
                    </Button>
                )}

                {onCancelEdit && (
                    <Button color="gray" type="button" onClick={onCancelEdit} disabled={isSubmitting}>
                        Cancel
                    </Button>
                )}
            </div>
        </form>
    );
}
