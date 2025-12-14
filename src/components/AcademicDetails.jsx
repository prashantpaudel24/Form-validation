import React from 'react';
import { useFormContext, useFieldArray, Controller } from 'react-hook-form';

export default function AcademicDetails() {
  const { register, control, formState: { errors } } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'previousHistory'
  });

  return (
    <section className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold mb-4">4. Academic Details</h3>

      {/* BASIC ACADEMIC INFORMATION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Current Program Enrollment */}
        <div>
          <label className="block text-sm font-medium">Current Program Enrollment *</label>
          <input
            {...register('currentProgramEnrollment')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
          {errors.currentProgramEnrollment && (
            <p className="text-red-600 text-sm">{errors.currentProgramEnrollment.message}</p>
          )}
        </div>

        {/* Faculty / School */}
        <div>
          <label className="block text-sm font-medium">Faculty / School *</label>
          <input
            {...register('faculty')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
          {errors.faculty && <p className="text-red-600 text-sm">{errors.faculty.message}</p>}
        </div>

        {/* Select Program */}
        <div>
          <label className="block text-sm font-medium">Select Program *</label>
          <input
            {...register('program')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
          {errors.program && <p className="text-red-600 text-sm">{errors.program.message}</p>}
        </div>

        {/* Course Level */}
        <div>
          <label className="block text-sm font-medium">Course / Level *</label>
          <input
            {...register('courseLevel')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
          {errors.courseLevel && <p className="text-red-600 text-sm">{errors.courseLevel.message}</p>}
        </div>

        {/* Academic Year */}
        <div>
          <label className="block text-sm font-medium">Academic Year *</label>
          <input
            {...register('academicYear')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
          {errors.academicYear && <p className="text-red-600 text-sm">{errors.academicYear.message}</p>}
        </div>

        {/* Semester */}
        <div>
          <label className="block text-sm font-medium">Semester / Class</label>
          <input
            {...register('semester')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
        </div>

        {/* Section */}
        <div>
          <label className="block text-sm font-medium">Section</label>
          <input
            {...register('section')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
        </div>

        {/* Roll Number */}
        <div>
          <label className="block text-sm font-medium">Roll Number</label>
          <input
            {...register('rollNumber')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
        </div>

        {/* Registration Number */}
        <div>
          <label className="block text-sm font-medium">Registration Number</label>
          <input
            {...register('registrationNumber')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
        </div>

        {/* Enroll Date */}
        <div>
          <label className="block text-sm font-medium">Enroll Date</label>
          <input
            type="date"
            {...register('enrollDate')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
        </div>

        {/* Academic Status */}
        <div>
          <label className="block text-sm font-medium">Academic Status</label>
          <select
            {...register('academicStatus')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            <option value="">Select</option>
            <option>Active</option>
            <option>On Hold</option>
            <option>Completed</option>
            <option>Dropped Out</option>
          </select>
        </div>
      </div>

      {/* PREVIOUS HISTORY */}
      <div className="mt-6">
        <h4 className="font-medium mb-2">Previous Academic History</h4>

        {fields.map((f, idx) => (
          <div key={f.id} className="border rounded-lg p-4 mb-3 bg-gray-50">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">

              <input
                {...register(`previousHistory.${idx}.qualification`)}
                placeholder="Qualification*"
                className="block w-full rounded-md border-gray-300 shadow-sm"
              />

              <input
                {...register(`previousHistory.${idx}.board`)}
                placeholder="Board / University"
                className="block w-full rounded-md border-gray-300 shadow-sm"
              />

              <input
                {...register(`previousHistory.${idx}.institution`)}
                placeholder="Institution"
                className="block w-full rounded-md border-gray-300 shadow-sm"
              />

              <input
                {...register(`previousHistory.${idx}.passedYear`)}
                placeholder="Passed Year"
                className="block w-full rounded-md border-gray-300 shadow-sm"
              />
            </div>

            <button
              type="button"
              onClick={() => remove(idx)}
              className="mt-3 px-3 py-1 bg-red-500 text-white rounded"
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => append({ qualification: '', board: '', institution: '', passedYear: '' })}
          className="px-3 py-2 bg-blue-600 text-white rounded"
        >
          + Add Another Qualification
        </button>
      </div>

      {/* FILE UPLOAD SECTION */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Passport Photo */}
        <Controller
          name="passportPhoto"
          control={control}
          render={({ field }) => (
            <div>
              <label className="text-sm font-medium">Photo (JPG/PNG, &lt;2MB)</label>
              <input
                type="file"
                accept="image/png, image/jpeg"
                onChange={(e) => field.onChange(e.target.files[0])}
                className="mt-2 block w-full"
              />
            </div>
          )}
        />

        {/* Signature */}
        <Controller
          name="signature"
          control={control}
          render={({ field }) => (
            <div>
              <label className="text-sm font-medium">Signature (JPG/PNG, &lt;1MB)</label>
              <input
                type="file"
                accept="image/png, image/jpeg"
                onChange={(e) => field.onChange(e.target.files[0])}
                className="mt-2 block w-full"
              />
            </div>
          )}
        />

        {/* Citizenship */}
        <Controller
          name="citizenshipCopy"
          control={control}
          render={({ field }) => (
            <div>
              <label className="text-sm font-medium">Citizenship Copy (PDF/JPG, &lt;5MB)</label>
              <input
                type="file"
                accept="application/pdf, image/*"
                onChange={(e) => field.onChange(e.target.files[0])}
                className="mt-2 block w-full"
              />
            </div>
          )}
        />

        {/* Character Certificate */}
        <Controller
          name="characterCertificate"
          control={control}
          render={({ field }) => (
            <div>
              <label className="text-sm font-medium">Character Certificate (PDF, &lt;2MB)</label>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => field.onChange(e.target.files[0])}
                className="mt-2 block w-full"
              />
            </div>
          )}
        />
      </div>
    </section>
  );
}
