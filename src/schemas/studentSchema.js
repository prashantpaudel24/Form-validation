import { z } from 'zod';

const MAX = {
  PHOTO: 2 * 1024 * 1024, // 2MB
  SIGN: 1 * 1024 * 1024, // 1MB
  CITIZEN: 5 * 1024 * 1024, // 5MB
  CHAR_CERT: 2 * 1024 * 1024, // 2MB
  IMAGE_1MB: 1 * 1024 * 1024,
};

const fileTypeCheck = (file, allowedTypes) => {
  if (!file) return true; // optional handled elsewhere
  return allowedTypes.includes(file.type);
};

const fileSizeCheck = (file, maxSize) => {
  if (!file) return true;
  return file.size <= maxSize;
};

const FileOptional = (maxSize, types) =>
  z
    .any()
    .optional()
    .refine((f) => f === undefined || f === null || (f && fileTypeCheck(f, types)), { message: 'Invalid file type' })
    .refine((f) => f === undefined || f === null || (f && fileSizeCheck(f, maxSize)), { message: `File must be <= ${Math.round(maxSize / 1024 / 1024)}MB` });

export const studentSchema = z.object({
  // PERSONAL
  image: FileOptional(1 * 1024 * 1024, ['image/png', 'image/jpeg']),
  firstName: z.string().min(1, 'First name required'),
  middleName: z.string().optional(),
  lastName: z.string().min(1, 'Last name required'),
  dob: z.string().min(1, 'Date of birth required'),
  placeOfBirth: z.string().optional(),
  nationality: z.string().min(1).default('Nepali'),
  citizenshipNumber: z.string().min(1, 'Citizenship number required'),
  citizenshipIssueDate: z.string().optional(),
  citizenshipIssueDistrict: z.string().optional(),
  email: z.string().email('Invalid email'),
  altEmail: z.string().email('Invalid alternate email').optional().or(z.literal('').optional()),
  primaryMobile: z.string().min(7, 'Primary mobile required'),
  secondaryMobile: z.string().optional(),
  emergencyContactName: z.string().min(1, 'Required'),
  emergencyContactRelation: z.string().min(1, 'Required'),
  emergencyContactNumber: z.string().min(1, 'Required'),
  gender: z.enum(['Male', 'Female', 'Other']),
  bloodGroup: z.enum(['A+','A-','B+','B-','O+','O-','AB+','AB-']).optional(),
  maritalStatus: z.enum(['Single','Married','Divorced']).optional(),
  religion: z.string().optional(),
  ethnicity: z.string().min(1, 'Select ethnicity'),
  disabilityStatus: z.enum(['None','Physical','Visual','Hearing','Other']).optional().default('None'),
  disabilityType: z.string().optional(),
  disabilityPercentage: z.union([z.string(), z.number()]).optional(),

  // ADDRESS
  permanentProvince: z.string().min(1, 'Province required'),
  permanentDistrict: z.string().min(1, 'District required'),
  permanentMunicipality: z.string().min(1, 'Municipality required'),
  permanentWard: z.string().optional(),
  permanentTole: z.string().optional(),
  permanentHouse: z.string().optional(),
  sameAsPermanent: z.boolean().optional().default(true),
  temporaryProvince: z.string().optional(),
  temporaryDistrict: z.string().optional(),
  temporaryMunicipality: z.string().optional(),
  temporaryWard: z.string().optional(),
  temporaryTole: z.string().optional(),
  temporaryHouse: z.string().optional(),

  // PARENTS
  fatherFullName: z.string().min(1,'Father name required'),
  fatherOccupation: z.string().optional(),
  fatherDesignation: z.string().optional(),
  fatherOrganization: z.string().optional(),
  fatherMobile: z.string().min(1,'Father mobile required'),
  fatherEmail: z.string().email('Invalid email').optional().or(z.literal('').optional()),

  motherFullName: z.string().min(1,'Mother name required'),
  motherOccupation: z.string().optional(),
  motherDesignation: z.string().optional(),
  motherOrganization: z.string().optional(),
  motherMobile: z.string().min(1,'Mother mobile required'),
  motherEmail: z.string().email('Invalid email').optional().or(z.literal('').optional()),

  guardianIsContact: z.boolean().optional().default(false),
  guardianFullName: z.string().optional(),
  guardianRelation: z.string().optional(),
  guardianOccupation: z.string().optional(),
  guardianMobile: z.string().optional(),
  guardianEmail: z.string().optional(),
  annualFamilyIncome: z.enum(['<5 Lakh','5-10 Lakh','10-20 Lakh','>20 Lakh']).optional(),

  // ACADEMIC
  currentProgramEnrollment: z.string().min(1,'Enrollment required'),
  faculty: z.string().min(1,'Faculty required'),
  program: z.string().min(1,'Program required'),
  courseLevel: z.string().min(1,'Course level required'),
  academicYear: z.string().min(1,'Academic year required'),
  semester: z.string().optional(),
  section: z.string().optional(),
  rollNumber: z.string().optional(),
  registrationNumber: z.string().optional(),
  enrollDate: z.string().optional(),
  academicStatus: z.enum(['Active','On Hold','Completed','Dropped Out']).optional(),

  previousHistory: z.array(z.object({
    qualification: z.string().min(1),
    board: z.string().optional(),
    institution: z.string().optional(),
    passedYear: z.string().optional(),
    divisionOrGPA: z.string().optional(),
    marksheet: z.any().optional(),
  })).optional(),

  passportPhoto: FileOptional(MAX.PHOTO, ['image/png','image/jpeg']).optional(),
  signature: FileOptional(MAX.SIGN, ['image/png','image/jpeg']).optional(),
  citizenshipCopy: FileOptional(MAX.CITIZEN, ['application/pdf','image/png','image/jpeg']).optional(),
  characterCertificate: FileOptional(MAX.CHAR_CERT, ['application/pdf']).optional(),

  // FINANCIAL
  feeCategory: z.enum(['Regular','Self-Financed','Scholarship','Quota']).optional(),
  scholarshipType: z.string().optional(),
  scholarshipProvider: z.string().optional(),
  scholarshipAmount: z.string().optional(),
  accountHolderName: z.string().optional(),
  bankName: z.string().optional(),
  accountNumber: z.string().optional(),
  branch: z.string().optional(),

  // EXTRA
  interests: z.array(z.string()).optional(),
  otherInterest: z.string().optional(),
  achievements: z.array(z.object({ title: z.string(), organization: z.string().optional(), year: z.string().optional() })).optional(),
  hostellerOrDay: z.enum(['Hosteller','Day Scholar']).optional(),
  transportation: z.enum(['Walk','Bicycle','Bus','Private Vehicle']).optional(),

  // DECLARATION
  declarationAccepted: z.boolean().refine(v => v === true, { message: 'You must accept declaration' }),
  dateOfApplication: z.string().optional(),
  place: z.string().optional(),
});