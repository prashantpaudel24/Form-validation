import React from "react";

export default function DisplaySubmittedData({ data }) {
  if (!data) return null;

  return (
    <section className="mt-10">
      <h3 className="text-xl font-semibold mb-4">Submitted Data</h3>

      {/* Card-style Display */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h4 className="font-semibold text-lg mb-4">Summary</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.keys(data).map((key) => (
            <div key={key} className="border rounded-lg p-3 bg-gray-50">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {key.replace(/([A-Z])/g, " $1")}
              </p>

              {/* Render arrays nicely */}
              {Array.isArray(data[key]) ? (
                <ul className="ml-4 list-disc text-sm mt-1">
                  {data[key].map((val, index) => (
                    <li key={index}>{JSON.stringify(val)}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm mt-1">{data[key] || "—"}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* JSON Raw Output */}
      <h4 className="text-lg font-semibold mb-2">Raw  Data</h4>
      <div className="bg-black text-green-400 rounded-lg shadow p-4 overflow-auto text-sm max-h-96">
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </div>
    </section>
  );
}
