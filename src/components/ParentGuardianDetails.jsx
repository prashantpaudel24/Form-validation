import React from 'react';
import { useFormContext } from 'react-hook-form';

export default function ParentGuardianDetails() {
  const { register, watch, formState: { errors } } = useFormContext();
  const guardianIs = watch("guardianIsContact");

  const inputClass =
    "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition";

  const labelClass = "block text-sm font-medium text-gray-700 mb-1";
  const errorClass = "text-red-600 text-sm mt-1";

  return (
    <section className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
      <h3 className="text-xl font-semibold mb-6 text-gray-800">
        3. Parent / Guardian Details
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">

        {/* Father's Name */}
        <div>
          <label className={labelClass}>Father's Full Name *</label>
          <input {...register("fatherFullName")} className={inputClass} />
          {errors.fatherFullName && (
            <p className={errorClass}>{errors.fatherFullName.message}</p>
          )}
        </div>

        {/* Father Occupation */}
        <div>
          <label className={labelClass}>Occupation</label>
          <input {...register("fatherOccupation")} className={inputClass} />
        </div>

        {/* Father Designation */}
        <div>
          <label className={labelClass}>Designation</label>
          <input {...register("fatherDesignation")} className={inputClass} />
        </div>

        {/* Father Organization */}
        <div>
          <label className={labelClass}>Organization</label>
          <input {...register("fatherOrganization")} className={inputClass} />
        </div>

        {/* Father Mobile */}
        <div>
          <label className={labelClass}>Mobile Number *</label>
          <input {...register("fatherMobile")} className={inputClass} />
          {errors.fatherMobile && (
            <p className={errorClass}>{errors.fatherMobile.message}</p>
          )}
        </div>

        {/* Father Email */}
        <div>
          <label className={labelClass}>Email</label>
          <input {...register("fatherEmail")} className={inputClass} />
        </div>

        {/* Mother's Name */}
        <div>
          <label className={labelClass}>Mother's Full Name *</label>
          <input {...register("motherFullName")} className={inputClass} />
          {errors.motherFullName && (
            <p className={errorClass}>{errors.motherFullName.message}</p>
          )}
        </div>

        {/* Mother Mobile */}
        <div>
          <label className={labelClass}>Mother Mobile *</label>
          <input {...register("motherMobile")} className={inputClass} />
          {errors.motherMobile && (
            <p className={errorClass}>{errors.motherMobile.message}</p>
          )}
        </div>

        {/* Checkbox: Guardian Contact */}
        <div className="md:col-span-2">
          <label className="inline-flex items-center text-sm font-medium text-gray-700">
            <input
              type="checkbox"
              {...register("guardianIsContact")}
              className="mr-2 h-4 w-4"
            />
            Is legal guardian the primary contact?
          </label>
        </div>

        {/* Conditional Guardian Fields */}
        {guardianIs && (
          <>
            <div>
              <label className={labelClass}>Guardian Full Name *</label>
              <input {...register("guardianFullName")} className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>Relation to Student *</label>
              <input {...register("guardianRelation")} className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>Guardian Mobile *</label>
              <input {...register("guardianMobile")} className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>Guardian Email</label>
              <input {...register("guardianEmail")} className={inputClass} />
            </div>
          </>
        )}

        {/* Annual Income — full row */}
        <div className="md:col-span-2">
          <label className={labelClass}>Annual Family Income</label>
          <select {...register("annualFamilyIncome")} className={inputClass}>
            <option value="">Select</option>
            <option>&lt;5 Lakh</option>
            <option>5–10 Lakh</option>
            <option>10–20 Lakh</option>
            <option>&gt;20 Lakh</option>
          </select>
        </div>

      </div>
    </section>
  );
}
