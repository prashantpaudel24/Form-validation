import React from 'react';
import { useFormContext, Controller } from 'react-hook-form';

export default function ExtraInfo() {
  const { register, control } = useFormContext();

  return (
    <section className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold mb-4">
        6. Extracurricular & Other Information
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Extracurricular Interests */}
        <div>
          <label className="block text-sm font-medium">
            Extracurricular Interests
          </label>

          <div className="mt-2 flex flex-wrap gap-3">
            {[
              'Sports',
              'Music',
              'Debate',
              'Coding',
              'Volunteering',
              'Arts',
              'Other',
            ].map((opt) => (
              <label key={opt} className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  value={opt}
                  {...register('interests')}
                  className="h-4 w-4"
                />
                <span className="text-sm">{opt}</span>
              </label>
            ))}
          </div>

          <label className="block text-sm font-medium mt-3">
            If Other, specify
          </label>
          <input
            {...register('otherInterest')}
            className="mt-1 w-full rounded-md border border-gray-300 shadow-sm p-2 text-sm"
          />
        </div>

        {/* Achievements */}
        <div>
          <label className="block text-sm font-medium">
            Previous Achievements / Awards
          </label>

          <Controller
            name="achievements"
            control={control}
            render={({ field }) => (
              <div>
                {(field.value || []).map((a, i) => (
                  <div key={i} className="flex flex-col md:flex-row gap-2 mt-2">

                    <input
                      value={a.title || ""}
                      onChange={(e) => {
                        const copy = [...(field.value || [])];
                        copy[i] = { ...copy[i], title: e.target.value };
                        field.onChange(copy);
                      }}
                      placeholder="Title"
                      className="rounded-md border border-gray-300 shadow-sm p-2 text-sm w-full"
                    />

                    <input
                      value={a.organization || ""}
                      onChange={(e) => {
                        const copy = [...(field.value || [])];
                        copy[i] = { ...copy[i], organization: e.target.value };
                        field.onChange(copy);
                      }}
                      placeholder="Organization"
                      className="rounded-md border border-gray-300 shadow-sm p-2 text-sm w-full"
                    />

                    <input
                      value={a.year || ""}
                      onChange={(e) => {
                        const copy = [...(field.value || [])];
                        copy[i] = { ...copy[i], year: e.target.value };
                        field.onChange(copy);
                      }}
                      placeholder="Year"
                      className="rounded-md border border-gray-300 shadow-sm p-2 text-sm w-24"
                    />
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    field.onChange([
                      ...(field.value || []),
                      { title: '', organization: '', year: '' },
                    ])
                  }
                  className="mt-3 px-3 py-2 bg-blue-600 text-white rounded-md text-sm"
                >
                  + Add Another Award
                </button>
              </div>
            )}
          />

          {/* Hosteller or Day Scholar */}
          <label className="block text-sm font-medium mt-4">
            Are you a hosteller or day scholar?
          </label>
          <select
            {...register('hostellerOrDay')}
            className="mt-1 w-full rounded-md border-gray-300 shadow-sm p-2 text-sm"
          >
            <option value="">Select</option>
            <option>Hosteller</option>
            <option>Day Scholar</option>
          </select>

          {/* Transportation Method */}
          <label className="block text-sm font-medium mt-3">
            Transportation Method
          </label>
          <select
            {...register('transportation')}
            className="mt-1 w-full rounded-md border-gray-300 shadow-sm p-2 text-sm"
          >
            <option value="">Select</option>
            <option>Walk</option>
            <option>Bicycle</option>
            <option>Bus</option>
            <option>Private Vehicle</option>
          </select>
        </div>
      </div>
    </section>
  );
}
