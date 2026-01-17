import type { StepProps } from "./modal-assistant";

const FirstStep = ({ register, errors }: StepProps) => {
  return (
    <div className="w-full max-w-md mx-auto rounded-2xl bg-white p-8">
      <h2 className="mb-8 text-center text-3xl font-bold text-gray-800">
        Basic information
      </h2>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Name
        </label>
        <input
          {...register("name", {
            required: "El nombre es obligatorio",
            minLength: { value: 3, message: "Mínimo 3 caracteres" },
          })}
          className={`w-full rounded-xl border px-4 py-3 outline-none
            ${errors.name
              ? "border-red-500 focus:ring-2 focus:ring-red-200"
              : "border-gray-300 focus:ring-2 focus:ring-blue-200"
            }`}
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
        )}
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Language
        </label>
        <select
          {...register("language", { required: "Language is required" })}
          defaultValue=""
          className={`w-full rounded-xl border px-4 py-3 outline-none
            ${errors.language
              ? "border-red-500 focus:ring-2 focus:ring-red-200"
              : "border-gray-300 focus:ring-2 focus:ring-blue-200"
            }`}
        >
          <option value="" disabled>Select an option</option>
          <option value="es">Spanish</option>
          <option value="en">English</option>
          <option value="pt">Portuguese</option>
        </select>
        {errors.language && (
          <p className="mt-1 text-sm text-red-600">{errors.language.message}</p>
        )}
      </div>

      <div className="mb-2">
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Tone
        </label>
        <select
          {...register("tone", { required: "Tone is required" })}
          defaultValue=""
          className={`w-full rounded-xl border px-4 py-3 outline-none
            ${errors.tone
              ? "border-red-500 focus:ring-2 focus:ring-red-200"
              : "border-gray-300 focus:ring-2 focus:ring-blue-200"
            }`}
        >
          <option value="" disabled>Select an option</option>
          <option value="fo">Formal</option>
          <option value="ca">Casual</option>
          <option value="pr">Professional</option>
          <option value="fr">Friendly</option>
        </select>
        {errors.tone && (
          <p className="mt-1 text-sm text-red-600">{errors.tone.message}</p>
        )}
      </div>
    </div>
  );
};

export { FirstStep };
