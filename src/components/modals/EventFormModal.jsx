import { Modal, ModalHeader, ModalBody } from "flowbite-react";
import { useState, useEffect } from "react";
import { EventTypeSelector } from "./eventForms/EventTypeSelector.jsx";
import { FeedingForm} from "./eventForms/FeedingForm.jsx";
import { SleepForm } from "./eventForms/SleepForm.jsx";
import { DiaperForm } from "./eventForms/DiaperForm.jsx";
import { ENDPOINTS } from "../../config/endpoints.js"

export function EventFormModal({mode = "create", babyId, event = null, open, onClose}) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [step, setStep] = useState(1);
    const [eventType, setEventType] = useState(null)

    useEffect(() => {
        if (open) {
            if (mode === "edit" && event) {
                const uiType = event.eventType === "FEED" ? "FEEDING" : event.eventType;
                setEventType(uiType);
                setStep(2); // Edit Flow: Skip Step 1 to prohibit user from selecting event type
            } else {
                setStep(1); // Creation Flow
                setEventType(null);
            }
        }
    }, [open, mode, event]);


    // Extract initial form values safely from structural payload
    const getInitialValues = () => {
        if (!event || mode !== "edit") return {};
        const payload = event.payload || {};

        return {
            amount: payload.feedingAmount ?? payload.sleepDuration ?? payload.sleepDurationMin ?? "",
            notes: payload.notes ?? "",
            diaperType: payload.diaperType ?? "",
            startTime: payload.startTime ?? event.eventTime ?? "",
            endTime: payload.endTime ?? "",
            eventTime: event.eventTime ?? "",
        };
    };

    const validateEventTimestamp = (timestamp) => {
        if (!timestamp) {
            throw new Error("Event time is required.");
        }

        const parsedTimestamp = timestamp instanceof Date
            ? timestamp
            : new Date(timestamp);

        if (Number.isNaN(parsedTimestamp.getTime())) {
            throw new Error("Event time is invalid.");
        }

        if (parsedTimestamp > new Date()) {
            throw new Error("Event time cannot be in the future.");
        }

        return parsedTimestamp.toISOString();
    };

    async function handleSave(data) {
        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);

        try {
            const finalTimestamp =
                validateEventTimestamp(data.eventTime);

            const finalNotes =
                data.notes.trim() === '' ? null : data.notes;

            let request;
            switch(eventType) {
                case "FEEDING":
                    request = {
                        eventType: "FEED",
                        eventTime: finalTimestamp,
                        payload: {
                            feedingAmount: parseFloat(data.amount),
                            notes: finalNotes,
                        }
                    };
                    break;
                case "SLEEP":
                    request = {
                        eventType: "SLEEP",
                        eventTime: finalTimestamp,
                        payload: {
                            sleepDurationMin: parseInt(data.amount, 10),
                            notes: finalNotes,
                            startTime: data.startTime,
                            endTime: data.endTime,
                        }
                    };
                    break;
                case "DIAPER":
                    request = {
                        eventType: "DIAPER",
                        eventTime: finalTimestamp,
                        payload: {
                            diaperType: data.diaperType?.trim().toUpperCase(),
                            notes: finalNotes,
                        }
                    };
                    break;
        }

            // Determine HTTP method and construct target API endpoint
            const isEdit = mode === "edit";
            const requestBody = isEdit
                ? {
                    eventTime: request.eventTime,
                    payload: request.payload
                }
                : {
                    eventType: request.eventType,
                    eventTime: request.eventTime,
                    payload: request.payload
                };

            const url = isEdit
                ? `${ENDPOINTS.events(babyId)}/${event.id}`
                : ENDPOINTS.events(babyId);
            const method = isEdit ? "PATCH" : "POST";

            const response = await fetch(
                url, {
                    method: method,
                    headers: {
                        'Content-Type': 'application/json'
                    },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                throw new Error(await response.text());
            }

            console.log("Dispatching eventDataChanged");
            window.dispatchEvent(new Event("eventDataChanged"));

            setStep(1);
            setEventType(null);
            onClose();
        } catch (error) {
            console.error("Failed to save session:", error);
        } finally {
            setIsSubmitting(false);
        }
    }

    const initialValues = getInitialValues();

    const editCancelHandler = mode === "edit" ? onClose : null;

    return(
        <Modal show={open} size="md" popup onClose={onClose}>
            <ModalHeader />
            <ModalBody>
                { step === 1 && (
                    <EventTypeSelector
                        eventType={eventType}
                        setEventType={setEventType}
                        onContinue={() => setStep(2)}
                        onCancel={onClose}
                    />
                )}

                {step === 2 && eventType === "FEEDING" && (
                    <FeedingForm
                        initialValues={initialValues}
                        onSave={handleSave}
                        isSubmitting={isSubmitting}
                        setStep={setStep}
                        showBackButton={mode === "create"}
                        onCancelEdit={editCancelHandler}
                    />
                )}

                {open && step === 2 && eventType === "SLEEP" && (
                    <SleepForm
                        key={mode === "edit" ? `sleep-${event?.id}` : "sleep-create"}
                        initialValues={initialValues}
                        onSave={handleSave}
                        isSubmitting={isSubmitting}
                        setStep={setStep}
                        showBackButton={mode === "create"}
                        onCancelEdit={editCancelHandler}
                    />
                )}

                { step === 2 && eventType === "DIAPER" && (
                    <DiaperForm
                        initialValues={initialValues}
                        onSave={handleSave}
                        isSubmitting={isSubmitting}
                        setStep={setStep}
                        showBackButton={mode === "create"}
                        onCancelEdit={editCancelHandler}
                    />
                )}
            </ModalBody>
        </Modal>

    );
}

export default EventFormModal;
