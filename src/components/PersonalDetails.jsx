import React from 'react';
import { useFormContext, Controller } from 'react-hook-form';

export default function PersonalDetails() {
  const { register, control, formState: { errors } } = useFormContext();

  const inputClass =
    "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition";

  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  const errorClass = "text-red-600 text-sm mt-1";

  return (
    <section className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
      <h3 className="text-xl font-semibold mb-6 text-gray-800">
        1. Personal & Biometric Details
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-6">

        {/* Image Upload */}
        <div>
          <label className={labelClass}>Image (PNG/JPG, &lt;1MB)</label>
          <Controller
            name="image"
            control={control}
            render={({ field }) => (
              <input
                type="file"
                accept="image/png,image/jpeg"
                onChange={(e) => field.onChange(e.target.files[0])}
                className="mt-2"
              />
            )}
          />
          {errors.image && <p className={errorClass}>{errors.image.message}</p>}
        </div>

        {/* First Name */}
        <div>
          <label className={labelClass}>First Name *</label>
          <input {...register("firstName")} className={inputClass} />
          {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
        </div>

        {/* Middle Name */}
        <div>
          <label className={labelClass}>Middle Name</label>
          <input {...register("middleName")} className={inputClass} />
        </div>

        {/* Last Name */}
        <div>
          <label className={labelClass}>Last Name *</label>
          <input {...register("lastName")} className={inputClass} />
          {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
        </div>

        {/* Date of Birth */}
        <div>
          <label className={labelClass}>Date of Birth *</label>
          <input type="date" {...register("dob")} className={inputClass} />
          {errors.dob && <p className={errorClass}>{errors.dob.message}</p>}
        </div>

        {/* Place of Birth */}
        <div>
          <label className={labelClass}>Place of Birth</label>
          <input {...register("placeOfBirth")} className={inputClass} />
        </div>

        {/* Nationality */}
        <div>
          <label className={labelClass}>Nationality *</label>
          <select {...register("nationality")} className={inputClass}>
            <option>Nepali</option>
            <option>Other</option>
          </select>
        </div>

        {/* Citizenship Number */}
        <div>
          <label className={labelClass}>Citizenship Number *</label>
          <input {...register("citizenshipNumber")} className={inputClass} />
          {errors.citizenshipNumber && (
            <p className={errorClass}>{errors.citizenshipNumber.message}</p>
          )}
        </div>

        {/* Citizenship Issue Date */}
        <div>
          <label className={labelClass}>Citizenship Issue Date</label>
          <input type="date" {...register("citizenshipIssueDate")} className={inputClass} />
        </div>

        {/* Citizenship Issue District */}
        <div>
          <label className={labelClass}>Citizenship Issue District</label>
          <input {...register("citizenshipIssueDistrict")} className={inputClass} />
        </div>

        {/* Email */}
        <div>
          <label className={labelClass}>Email *</label>
          <input type="email" {...register("email")} className={inputClass} />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>

        {/* Alternate Email */}
        <div>
          <label className={labelClass}>Alternate Email</label>
          <input type="email" {...register("altEmail")} className={inputClass} />
        </div>

        {/* Primary Mobile */}
        <div>
          <label className={labelClass}>Primary Mobile *</label>
          <input {...register("primaryMobile")} className={inputClass} />
          {errors.primaryMobile && (
            <p className={errorClass}>{errors.primaryMobile.message}</p>
          )}
        </div>

        {/* Secondary Mobile */}
        <div>
          <label className={labelClass}>Secondary Mobile</label>
          <input {...register("secondaryMobile")} className={inputClass} />
        </div>

        {/* Emergency Contact */}
        <div>
          <label className={labelClass}>Emergency Contact Name *</label>
          <input {...register("emergencyContactName")} className={inputClass} />
          {errors.emergencyContactName && (
            <p className={errorClass}>{errors.emergencyContactName.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>Emergency Contact Relation *</label>
          <input {...register("emergencyContactRelation")} className={inputClass} />
          {errors.emergencyContactRelation && (
            <p className={errorClass}>{errors.emergencyContactRelation.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>Emergency Contact Number *</label>
          <input {...register("emergencyContactNumber")} className={inputClass} />
          {errors.emergencyContactNumber && (
            <p className={errorClass}>{errors.emergencyContactNumber.message}</p>
          )}
        </div>

        {/* Gender */}
        <div>
          <label className={labelClass}>Gender *</label>
          <select {...register("gender")} className={inputClass}>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          {errors.gender && <p className={errorClass}>{errors.gender.message}</p>}
        </div>

        {/* Blood Group */}
        <div>
          <label className={labelClass}>Blood Group</label>
          <select {...register("bloodGroup")} className={inputClass}>
            <option value="">Select</option>
            {["A+","A-","B+","B-","O+","O-","AB+","AB-"].map(bg => (
              <option key={bg}>{bg}</option>
            ))}
          </select>
        </div>

        {/* Marital Status */}
        <div>
          <label className={labelClass}>Marital Status</label>
          <select {...register("maritalStatus")} className={inputClass}>
            <option value="">Select</option>
            <option>Single</option>
            <option>Married</option>
            <option>Divorced</option>
          </select>
        </div>

        {/* Religion */}
        <div>
          <label className={labelClass}>Religion</label>
          <input {...register("religion")} className={inputClass} />
        </div>

        {/* Ethnicity - full row */}
        <div className="md:col-span-3">
          <label className={labelClass}>Ethnicity / Caste *</label>
          <input {...register("ethnicity")} className={inputClass} />
          {errors.ethnicity && <p className={errorClass}>{errors.ethnicity.message}</p>}
        </div>

        {/* Disability */}
        <div>
          <label className={labelClass}>Disability Status</label>
          <select {...register("disabilityStatus")} className={inputClass}>
            <option>None</option>
            <option>Physical</option>
            <option>Visual</option>
            <option>Hearing</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>If yes, specify disability type</label>
          <input {...register("disabilityType")} className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>Disability Percentage</label>
          <input {...register("disabilityPercentage")} className={inputClass} />
        </div>
      </div>
    </section>
  );
}
