import React from 'react';
import { useFormContext } from 'react-hook-form';

export default function Declaration() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <section className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold mb-4">7. Declaration</h3>

      {/* Checkbox Declaration */}
      <div className="p-4 bg-gray-50 border rounded-lg">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            {...register("declarationAccepted")}
            className="mt-1 h-4 w-4"
          />
          <span className="text-sm leading-6">
            I hereby declare that all the information provided above is true and
            correct to the best of my knowledge. I understand that any false
            information may lead to cancellation of admission.
          </span>
        </label>

        {errors.declarationAccepted && (
          <p className="text-red-600 text-sm mt-1">
            {errors.declarationAccepted.message}
          </p>
        )}
      </div>

      {/* Date & Place */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium">Date of Application *</label>
          <input
            type="date"
            {...register("dateOfApplication")}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
          {errors.dateOfApplication && (
            <p className="text-red-600 text-sm">
              {errors.dateOfApplication.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium">Place *</label>
          <input
            {...register("place")}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
          {errors.place && (
            <p className="text-red-600 text-sm">
              {errors.place.message}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
