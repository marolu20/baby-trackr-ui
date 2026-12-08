import { Button, Label, TextInput, Textarea } from "flowbite-react"
import { useState } from "react"
import DateTimeSelector from "../../DateTimePicker.jsx";

export function FeedingForm({ initialValues, onSave, isSubmitting, setStep, showBackButton, onCancelEdit  }) {
    const [amount, setAmount] = useState(initialValues?.amount ?? "");
    const [notes, setNotes] = useState(initialValues?.notes ?? "");
    const [eventTime, setEventTime] = useState(
        initialValues?.eventTime
            ? new Date(initialValues.eventTime)
            : new Date()
    );

    const validateFeedingAmount = (amount) => {
        const numericAmount = Number(amount);

        if (!Number.isFinite(numericAmount) || numericAmount < 0.1) {
            return "Feeding amount must be at least 0.1 oz.";
        }

        if (Math.abs(numericAmount * 10 - Math.round(numericAmount * 10)) > 1e-9) {
            return "Feeding amount must be in 0.1 oz increments.";
        }

        return null;
    };

    const validateEventTime = (eventTime) => {
        if (
            !(eventTime instanceof Date) ||
            Number.isNaN(eventTime.getTime())
        ) {
            return "A valid date and time are required.";
        }

        if (eventTime > new Date()) {
            return "Feeding date and time cannot be in the future.";
        }

        return null;
    };

    const amountError = validateFeedingAmount(amount);
    const timestampError = validateEventTime(eventTime);

    const canSave =
        !amountError &&
        !timestampError &&
        !isSubmitting;

    const handleSave = (e) => {
        e.preventDefault();

        if (
            validateFeedingAmount(amount) ||
            validateEventTime(eventTime) ||
            isSubmitting
        ) {
            return;
        }

        onSave({
            amount: Number(amount),
            notes,
            eventTime
        });
    };

    return (
        <form
            onSubmit={handleSave}
            className="mx-auto max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-gray-100"
        >
            <div className="mb-6 text-center">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Log Feeding</h1>
                <p className="text-sm text-gray-500 mt-1">Record your baby's nutrition details</p>
            </div>

            <div className="space-y-4 mb-6 text-left">

                <div>
                    <DateTimeSelector
                        value={eventTime}
                        onChange={setEventTime}
                    />

                    {timestampError && (
                        <p className="mt-2 text-sm text-red-600">
                            {timestampError}
                        </p>
                    )}
                </div>

                <div>
                    <Label htmlFor="amountInput" className="mb-1.5 block text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Amount in Ounces
                    </Label>
                    <TextInput
                        id="amountInput"
                        type="number"
                        step="0.1"
                        min="0.1"
                        placeholder="0"
                        required
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />

                    {amount !== "" && amountError && (
                        <p className="mt-2 text-sm text-red-600">
                            {amountError}
                        </p>
                    )}

                </div>

                <div>
                    <Label htmlFor="notesInput" className="mb-1.5 block text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Notes
                    </Label>
                    <Textarea
                        id="notesInput"
                        placeholder="Any spitting up, fussiness, etc..."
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
export default FeedingForm;
