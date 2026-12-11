export function ProfileField({ label, value }) {
    return (
        <div className="min-w-0">
            <p className="text-sm text-gray-500">
                {label}
            </p>

            <p className="mt-1 break-words text-sm
                font-medium text-gray-900"
            >
                {value}
            </p>
        </div>
    );
}