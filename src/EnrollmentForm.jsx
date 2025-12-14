import React, { useState, useMemo } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { studentSchema } from './schemas/studentSchema';

import PersonalDetails from './components/PersonalDetails';
import AddressDetails from './components/AddressDetails';
import ParentGuardianDetails from './components/ParentGuardianDetails';
import AcademicDetails from './components/AcademicDetails';
import FinancialDetails from './components/FinancialDetails';
import ExtraInfo from './components/ExtraInfo';
import Declaration from './components/Declaration';
import DisplaySubmittedData from './components/DisplaySubmittedData';

export default function EnrollmentForm(){
  const methods = useForm({
    resolver: zodResolver(studentSchema),
    defaultValues: { sameAsPermanent: true, dateOfApplication: new Date().toISOString().split('T')[0]},
    mode: 'onTouched'
  });

  const { handleSubmit, trigger, formState: { isSubmitting } } = methods;

  const [step, setStep] = useState(0);
  const [submittedData, setSubmittedData] = useState(null);

  const steps = useMemo(() => [
    { key: 'personal', title: 'Personal', component: <PersonalDetails />, validate: [
      'firstName','lastName','dob','email','primaryMobile','gender','ethnicity','citizenshipNumber','emergencyContactName','emergencyContactRelation','emergencyContactNumber'
    ] },
    { key: 'address', title: 'Address', component: <AddressDetails />, validate: ['permanentProvince','permanentDistrict','permanentMunicipality'] },
    { key: 'parents', title: 'Parents', component: <ParentGuardianDetails />, validate: ['fatherFullName','fatherMobile','motherFullName','motherMobile'] },
    { key: 'academic', title: 'Academic', component: <AcademicDetails />, validate: ['currentProgramEnrollment','faculty','program','courseLevel','academicYear'] },
    { key: 'financial', title: 'Financial', component: <FinancialDetails />, validate: [] },
    { key: 'extra', title: 'Extra', component: <ExtraInfo />, validate: [] },
    { key: 'declaration', title: 'Declaration', component: <Declaration />, validate: ['declarationAccepted'] },
    
  ], []);

  const total = steps.length;

  async function handleNext(){
    const toValidate = steps[step].validate;
    // if this step has fields to validate, trigger them
    if (toValidate && toValidate.length){
      const ok = await trigger(toValidate);
      if (!ok) return;
    }
    setStep(s => Math.min(total-1, s+1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleBack(){
    setStep(s => Math.max(0, s-1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const onSubmit = (data) => {
    const serializable = { ...data };
    ['image','passportPhoto','signature','citizenshipCopy','characterCertificate'].forEach(k => {
      if (serializable[k]) serializable[k] = serializable[k].name || null;
    });
    setSubmittedData(serializable);
    // optionally: send to API here via fetch
  };

  const progressPercent = Math.round(((step) / (total - 1)) * 100);

  return (
    <div className="min-h-screen bg-gray-50 py-10 flex justify-center">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6 border border-gray-200">

        {/* Stepper */}
        <div className="mb-6">
          <div className="flex items-center">
            {steps.map((s, i) => (
              <div key={s.key} className="flex-1">
                <div className="relative flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${i <= step ? 'bg-sky-600 text-white' : 'bg-white text-gray-600 border border-gray-300'}`}>
                    {i+1}
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-3 ${i < step ? 'bg-sky-600' : 'bg-gray-200'}`} />
                  )}
                </div>
                <p className={`text-xs text-center mt-2 ${i <= step ? 'text-sky-600' : 'text-gray-500'}`}>{s.title}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 h-2 bg-gray-200 rounded-full">
            <div className="h-2 bg-sky-600 rounded-full" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-6">
              {/* render only current step component */}
              {steps[step].component}

              <div className="flex justify-between items-center">
                <div>
                  {step > 0 && (
                    <button type="button" onClick={handleBack} className="px-4 py-2 bg-white border border-gray-300 rounded-md mr-2">Back</button>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {step < total - 1 ? (
                    <button type="button" onClick={handleNext} className="px-5 py-2 bg-sky-600 hover:bg-blue-600 text-white rounded-md shadow">Next</button>
                  ) : (
                    <button type="submit" disabled={isSubmitting} className="px-5 py-2 bg-green-600 text-white rounded-md shadow">{isSubmitting ? 'Submitting...' : 'Submit'}</button>
                  )}
                </div>
              </div>
            </div>
          </form>
        </FormProvider>

        {submittedData && <div className="mt-6"><DisplaySubmittedData data={submittedData} /></div>}

      </div>
    </div>
  );
}