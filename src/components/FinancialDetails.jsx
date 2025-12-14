import React from "react";
import { useFormContext } from "react-hook-form";

export default function FinancialDetails() {
  const { register, watch } = useFormContext();
  const feeCategory = watch("feeCategory");

  const inputClass =
    "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition";

  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <section className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
      <h3 className="text-xl font-semibold mb-6 text-gray-800">
        5. Financial Details
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">

        {/* Fee Category */}
        <div>
          <label className={labelClass}>Fee Category *</label>
          <select {...register("feeCategory")} className={inputClass}>
            <option value="">Select</option>
            <option>Regular</option>
            <option>Self-Financed</option>
            <option>Scholarship</option>
            <option>Quota</option>
          </select>
        </div>

        {/* Scholarship Fields */}
        {feeCategory === "Scholarship" && (
          <div className="md:col-span-2 bg-gray-50 p-5 rounded-xl border border-gray-200">
            <h4 className="font-medium text-gray-800 mb-3">Scholarship Details</h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
              <div>
                <label className={labelClass}>Scholarship Type</label>
                <input {...register("scholarshipType")} className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>Provider</label>
                <input
                  {...register("scholarshipProvider")}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Amount</label>
                <input
                  {...register("scholarshipAmount")}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* Bank Details */}
        <div className="md:col-span-2 bg-gray-50 p-5 rounded-xl border border-gray-200">
          <h4 className="font-medium text-gray-800 mb-3">
            Bank Details for Reimbursement
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <label className={labelClass}>Account Holder Name</label>
              <input {...register("accountHolderName")} className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>Bank Name</label>
              <input {...register("bankName")} className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>Account Number</label>
              <input {...register("accountNumber")} className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>Branch</label>
              <input {...register("branch")} className={inputClass} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
