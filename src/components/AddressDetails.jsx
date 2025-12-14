import React, { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import {
  PROVINCES,
  DISTRICTS_BY_PROVINCE,
  MUNICIPALITIES_BY_DISTRICT,
} from "../utils/locationData";

export default function AddressDetails() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const permanentProvince = watch("permanentProvince");
  const permanentDistrict = watch("permanentDistrict");
  const same = watch("sameAsPermanent");

  const perm = watch([
    "permanentProvince",
    "permanentDistrict",
    "permanentMunicipality",
    "permanentWard",
    "permanentTole",
    "permanentHouse",
  ]);

  // Auto-copy functionality
  useEffect(() => {
    if (same) {
      setValue("temporaryProvince", perm[0] || "");
      setValue("temporaryDistrict", perm[1] || "");
      setValue("temporaryMunicipality", perm[2] || "");
      setValue("temporaryWard", perm[3] || "");
      setValue("temporaryTole", perm[4] || "");
      setValue("temporaryHouse", perm[5] || "");
    }
  }, [same, perm, setValue]);

  return (
    <section className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold mb-6">2. Address Details</h3>

      {/* Permanent Address */}
      <div className=" p-4 mb-6">
        <h4 className="font-medium mb-3 text-gray-700">Permanent Address</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {/* Province */}
          <div>
            <label className="block text-sm font-medium">Province *</label>
            <select
              {...register("permanentProvince")}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            >
              <option value="">Select Province</option>
              {PROVINCES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            {errors.permanentProvince && (
              <p className="text-red-600 text-sm">
                {errors.permanentProvince.message}
              </p>
            )}
          </div>

          {/* District */}
          <div>
            <label className="block text-sm font-medium">District *</label>
            <select
              {...register("permanentDistrict")}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            >
              <option value="">Select District</option>
              {(DISTRICTS_BY_PROVINCE[permanentProvince] || []).map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            {errors.permanentDistrict && (
              <p className="text-red-600 text-sm">
                {errors.permanentDistrict.message}
              </p>
            )}
          </div>

          {/* Municipality */}
          <div>
            <label className="block text-sm font-medium">
              Municipality / VDC *
            </label>
            <select
              {...register("permanentMunicipality")}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            >
              <option value="">Select Municipality</option>
              {(MUNICIPALITIES_BY_DISTRICT[permanentDistrict] || []).map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
            {errors.permanentMunicipality && (
              <p className="text-red-600 text-sm">
                {errors.permanentMunicipality.message}
              </p>
            )}
          </div>

          {/* Permanent Ward */}
          <div>
            <label className="block text-sm font-medium">Ward Number</label>
            <input
              {...register("permanentWard")}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            />
          </div>

          {/* Permanent Tole */}
          <div>
            <label className="block text-sm font-medium">Tole / Street</label>
            <input
              {...register("permanentTole")}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            />
          </div>

          {/* Permanent House */}
          <div>
            <label className="block text-sm font-medium">House Number</label>
            <input
              {...register("permanentHouse")}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Same as Permanent */}
      <label className="inline-flex items-center mb-6">
        <input
          type="checkbox"
          {...register("sameAsPermanent")}
          className="mr-2"
        />
        <span className="text-sm">Same as Permanent Address</span>
      </label>

      {/* Temporary Address */}
      <div className=" rounded-lg p-4">
        <h4 className="font-medium mb-3 text-gray-700">Temporary Address</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Temp Province */}
          <div>
            <label className="block text-sm font-medium">Province</label>
            <select
              {...register("temporaryProvince")}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            >
              <option value="">Select Province</option>
              {PROVINCES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Temp District */}
          <div>
            <label className="block text-sm font-medium">District</label>
            <select
              {...register("temporaryDistrict")}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            >
              <option value="">Select District</option>
              {(DISTRICTS_BY_PROVINCE[watch("temporaryProvince")] || []).map(
                (d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                )
              )}
            </select>
          </div>

          {/* Temp Municipality */}
          <div>
            <label className="block text-sm font-medium">Municipality</label>
            <select
              {...register("temporaryMunicipality")}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            >
              <option value="">Select Municipality</option>
            </select>
          </div>

          {/* Temp Ward */}
          <div>
            <label className="block text-sm font-medium">Ward</label>
            <input
              {...register("temporaryWard")}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            />
          </div>

          {/* Temp Tole */}
          <div>
            <label className="block text-sm font-medium">Tole</label>
            <input
              {...register("temporaryTole")}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            />
          </div>

          {/* Temp House */}
          <div>
            <label className="block text-sm font-medium">House</label>
            <input
              {...register("temporaryHouse")}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
