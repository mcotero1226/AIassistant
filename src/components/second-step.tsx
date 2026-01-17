import type { StepTwoProps } from "./modal-assistant";

const SecondStep = ({ register, errors, watch }: StepTwoProps) => {
    const short = watch("short") || 0;
    const medium = watch("medium") || 0;
    const long = watch("long") || 0;
    const total = short + medium + long;

    return (
        <div className="w-full max-w-md mx-auto rounded-2xl bg-white p-8">
            <h2 className="mb-8 text-center text-3xl font-bold text-gray-800">
                Response configuration
            </h2>

            <div className="mb-5">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Short
                </label>
                <input
                    type="number"
                    {...register("short", {
                        required: "Short is required",
                        min: 0,
                        max: 100,
                        valueAsNumber: true,
                    })}
                    className={`w-full rounded-xl border px-4 py-3 outline-none
            ${errors.short
                            ? "border-red-500 focus:ring-2 focus:ring-red-200"
                            : "border-gray-300 focus:ring-2 focus:ring-blue-200"
                        }`}
                />
                {errors.short && (
                    <p className="mt-1 text-sm text-red-600">{errors.short.message}</p>
                )}
            </div>

            <div className="mb-5">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Medium
                </label>
                <input
                    type="number"
                    {...register("medium", {
                        required: "Medium is required",
                        valueAsNumber: true,
                    })}
                    className={`w-full rounded-xl border px-4 py-3 outline-none
            ${errors.medium
                            ? "border-red-500 focus:ring-2 focus:ring-red-200"
                            : "border-gray-300 focus:ring-2 focus:ring-blue-200"
                        }`}
                />
                {errors.medium && (
                    <p className="mt-1 text-sm text-red-600">{errors.medium.message}</p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Long
                </label>
                <input
                    type="number"
                    {...register("long", {
                        required: "Long is required",
                        min: 0,
                        max: 100,
                        valueAsNumber: true,
                        validate: () =>
                            total === 100 || "The total percentage must be exactly 100%",


                    })}
                    className={`w-full rounded-xl border px-4 py-3 outline-none
            ${errors.long
                            ? "border-red-500 focus:ring-2 focus:ring-red-200"
                            : "border-gray-300 focus:ring-2 focus:ring-blue-200"
                        }`}
                />
                {errors.long && (
                    <p className="mt-1 text-sm text-red-600">{errors.long.message}</p>
                )}
            </div>
            <p
                className={`mt-4 font-semibold ${total === 100 ? "text-green-600" : "text-red-600"
                    }`}
            >
                Total: {total}%
            </p>
        </div>
    );
};

export { SecondStep };
