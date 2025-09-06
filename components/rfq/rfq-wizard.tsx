'use client'

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Phone, Mail, CheckCircle, Info, Loader2, ArrowLeft, ArrowRight } from 'lucide-react'
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { uploadFile, submitRFQ } from '@/lib/service/rfqService'

interface RFQ {
  id?: string;
  name?: string;
  company?: string;
  mobile?: string;
  email?: string;
  address?: string;
  description?: string;
  specification?: string;
  quantity?: number;
  leadTime?: string;
  status?: 'Pending' | 'Approved' | 'Rejected';
  serviceType: 'Full turnkey' | 'Fabrication' | 'Assembly' | '';
  partNoProjectName?: string;
  termsAccepted: boolean;
  [key: string]: any;
}

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  url: string;
}

export default function RFQWizard() {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formErrors, setFormErrors] = useState<{
    [key: string]: string;
  }>({});
  const [rfq, setRfq] = useState<RFQ>({
    status: 'Pending',
    quantity: 1,
    name: "",
    email: "",
    company: "",
    mobile: "",
    address: "",
    description: "",
    specification: "",
    leadTime: "",
    serviceType: "",
    partNoProjectName: "",
    termsAccepted: false,
  })
  const [gerberFile, setGerberFile] = useState<File | null>(null);
  const [additionalFile, setAdditionalFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const [submissionProgress, setSubmissionProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setRfq(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const validateStep = (currentStep: number): boolean => {
    const newFormErrors: { [key: string]: string } = {};
    let isValid = true;

    switch (currentStep) {
      case 1:
        if (!rfq.name) {
          newFormErrors.name = "Name is required.";
          isValid = false;
        }
        if (!rfq.email) {
          newFormErrors.email = "Email is required.";
          isValid = false;
        } else {
          const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
          if (!emailRegex.test(rfq.email)) {
            newFormErrors.email = "Please enter a valid email address.";
            isValid = false;
          }
        }
        if (!rfq.company) {
          newFormErrors.company = "Company is required.";
          isValid = false;
        }
        if (!rfq.mobile) {
          newFormErrors.mobile = "Mobile number is required.";
          isValid = false;
        } else {
          const mobileRegex = /^[0-9]{10}$/;
          if (!mobileRegex.test(rfq.mobile)) {
            newFormErrors.mobile = "Please enter a valid mobile number.";
            isValid = false;
          }
        }
        if (!rfq.address) {
          newFormErrors.address = "Address is required.";
          isValid = false;
        }
        break;
      case 2:
        if (!rfq.serviceType) {
          newFormErrors.serviceType = "Service Type is required.";
          isValid = false;
        }
        if (!rfq.description) {
          newFormErrors.description = "Description is required.";
          isValid = false;
        }
        if (!rfq.specification) {
          newFormErrors.specification = "Specification is required.";
          isValid = false;
        }
        break;
      case 3:
        // File validation
        const maxFileSize = 50 * 1024 * 1024; // 50 MB
        if (gerberFile && gerberFile.size > maxFileSize) {
          newFormErrors.gerberFile = "Gerber file size exceeds 50MB limit.";
          isValid = false;
        }
        if (additionalFile && additionalFile.size > maxFileSize) {
          newFormErrors.additionalFile = "Additional file size exceeds 50MB limit.";
          isValid = false;
        }
        break;
      case 4:
        if (!rfq.termsAccepted) {
          newFormErrors.termsAccepted = "You must accept the terms and conditions.";
          isValid = false;
        }
        break;
    }

    setFormErrors(newFormErrors);
    return isValid;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      // Upload files
      const uploadedFiles: UploadedFile[] = [];
      
      if (gerberFile) {
        const gerberUpload = await uploadFile(gerberFile);
        uploadedFiles.push({
          name: gerberFile.name,
          size: gerberFile.size,
          type: gerberFile.type,
          url: gerberUpload.url
        });
        setUploadProgress(prev => ({ ...prev, gerber: 100 }));
      }

      if (additionalFile) {
        try {
          const additionalUpload = await uploadFile(additionalFile);
          uploadedFiles.push({
            name: additionalFile.name,
            size: additionalFile.size,
            type: additionalFile.type,
            url: additionalUpload.url
          });
          setUploadProgress(prev => ({ ...prev, additional: 100 }));
        } catch (error) {
          console.error('Error uploading additional file:', error);
        }
      }

      // Prepare RFQ data with file URLs
      const rfqData = {
        ...rfq,
        ...(uploadedFiles.length > 0 && { files: uploadedFiles })
      };

      // Submit RFQ
      const submissionResult = await submitRFQ(rfqData);
      setSubmissionProgress(100);

      console.log('RFQ submitted successfully:', submissionResult);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting RFQ:', error);
      setErrorMessage('An error occurred while submitting your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, fileType: 'gerber' | 'additional') => {
    const file = event.target.files?.[0];
    if (file) {
      if (fileType === 'gerber') {
        setGerberFile(file);
      } else {
        setAdditionalFile(file);
      }
    }
  };

  const renderStep = () => {
    const commonCardClasses = "w-full max-w-2xl mx-auto p-6 md:p-8 shadow-lg bg-white";
    const commonContentClasses = "space-y-6";

    switch (step) {
      case 1:
        return (
          <Card className={commonCardClasses}>
            <CardContent className={commonContentClasses}>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" value={rfq.name} placeholder="Enter your name" onChange={handleInputChange} />
                  {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" value={rfq.email} placeholder="Enter your email" onChange={handleInputChange} />
                  {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" name="company" value={rfq.company} placeholder="Enter your company name" onChange={handleInputChange} />
                  {formErrors.company && <p className="text-red-500 text-xs">{formErrors.company}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mobile">Mobile</Label>
                  <Input id="mobile" name="mobile" type="tel" value={rfq.mobile} placeholder="Enter your mobile number" onChange={handleInputChange} />
                  {formErrors.mobile && <p className="text-red-500 text-xs">{formErrors.mobile}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" name="address" value={rfq.address} placeholder="Enter your address" onChange={handleInputChange} />
                  {formErrors.address && <p className="text-red-500 text-xs">{formErrors.address}</p>}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      case 2:
        return (
          <Card className={commonCardClasses}>
            <CardContent className={commonContentClasses}>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="serviceType">Service Type</Label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={rfq.serviceType}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="">Select a service type</option>
                    <option value="Full turnkey">Full turnkey</option>
                    <option value="Fabrication">Fabrication</option>
                    <option value="Assembly">Assembly</option>
                  </select>
                  {formErrors.serviceType && <p className="text-red-500 text-xs">{formErrors.serviceType}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="partNoProjectName">Part No / Project Name (Optional)</Label>
                  <Input id="partNoProjectName" name="partNoProjectName" value={rfq.partNoProjectName} placeholder="Enter Part No or Project Name" onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity (Optional)</Label>
                  <Input id="quantity" name="quantity" type="number" value={rfq.quantity} placeholder="Enter quantity" onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="leadTime">Lead Time (Optional)</Label>
                  <Input id="leadTime" name="leadTime" value={rfq.leadTime} placeholder="Enter lead time" onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={rfq.description}
                    placeholder="Please provide a description of your request"
                    rows={4}
                    onChange={handleInputChange}
                  />
                  {formErrors.description && <p className="text-red-500 text-xs">{formErrors.description}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="specification">Specification</Label>
                  <Textarea
                    id="specification"
                    name="specification"
                    value={rfq.specification}
                    placeholder="Please provide specifications for your PCB"
                    rows={4}
                    onChange={handleInputChange}
                  />
                  {formErrors.specification && <p className="text-red-500 text-xs">{formErrors.specification}</p>}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      case 3:
        return (
          <Card className={commonCardClasses}>
            <CardContent className={commonContentClasses}>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Upload PCB Design</h3>
                  <p className="text-sm text-gray-600 mb-4">Upload your Gerber files and any additional documents.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="gerber-upload">Gerber Files (Optional)</Label>
                    <div className="flex items-center mt-2">
                      <label
                        htmlFor="gerber-upload"
                        className="w-32 py-2 px-4 bg-emerald-600 text-white rounded-md cursor-pointer hover:bg-emerald-700 transition-colors"
                      >
                        Choose File
                      </label>
                      <input
                        id="gerber-upload"
                        type="file"
                        onChange={(e) => handleFileChange(e, 'gerber')}
                        accept=".gerber,.gbr,.gbl,.gtl,.gbs,.gts,.gbo,.gto,.gm1,.gko,.gpt,.gpb,.ger,.zip,.rar,.7z"
                        className="hidden"
                      />
                      <span className="ml-4 text-sm text-gray-600">
                        {gerberFile ? gerberFile.name : "No file chosen"}
                      </span>
                    </div>
                    {formErrors.gerberFile && <p className="text-red-500 text-xs mt-1">{formErrors.gerberFile}</p>}
                    {gerberFile && (
                      <p className="text-xs text-gray-600 mt-2">
                        Selected file: {gerberFile.name} ({(gerberFile.size / 1024 / 1024).toFixed(2)} MB)
                      </p>
                    )}
                    {uploadProgress.gerber !== undefined && (
                      <motion.div
                        className="w-full bg-gray-200 rounded-full h-2.5 mt-2"
                        initial={{ width: 0 }}
                        animate={{ width: `${uploadProgress.gerber}%` }}
                        transition={{ duration: 0.5 }}
                      >
                        <div
                          className="bg-emerald-600 h-2.5 rounded-full"
                          style={{ width: `${uploadProgress.gerber}%` }}
                        ></div>
                      </motion.div>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="additional-upload">Additional Files (Optional)</Label>
                    <div className="flex items-center mt-2">
                      <label
                        htmlFor="additional-upload"
                        className="w-32 py-2 px-4 bg-emerald-600 text-white rounded-md cursor-pointer hover:bg-emerald-700 transition-colors"
                      >
                        Choose File
                      </label>
                      <input
                        id="additional-upload"
                        type="file"
                        onChange={(e) => handleFileChange(e, 'additional')}
                        accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.zip,.rar,.7z"
                        className="hidden"
                      />
                      <span className="ml-4 text-sm text-gray-600">
                        {additionalFile ? additionalFile.name : "No file chosen"}
                      </span>
                    </div>
                    {additionalFile && (
                      <p className="text-xs text-gray-600 mt-2">
                        Selected file: {additionalFile.name} ({(additionalFile.size / 1024 / 1024).toFixed(2)} MB)
                      </p>
                    )}
                    {uploadProgress.additional !== undefined && (
                      <motion.div
                        className="w-full bg-gray-200 rounded-full h-2.5 mt-2"
                        initial={{ width: 0 }}
                        animate={{ width: `${uploadProgress.additional}%` }}
                        transition={{ duration: 0.5 }}
                      >
                        <div
                          className="bg-emerald-600 h-2.5 rounded-full"
                          style={{ width: `${uploadProgress.additional}%` }}
                        ></div>
                      </motion.div>
                    )}
                  </div>
                </div>
                <div className="flex items-center mt-4 text-sm text-gray-600">
                  <Info className="h-4 w-4 mr-2" />
                  <p>To upload larger files, please register for an account.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      case 4:
        return (
          <Card className={commonCardClasses}>
            <CardContent className={commonContentClasses}>
              <div className="space-y-6">
                <h3 className="text-xl font-semibold">Review and Submit</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="font-semibold">Name:</p>
                    <p>{rfq.name}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Email:</p>
                    <p>{rfq.email}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Company:</p>
                    <p>{rfq.company}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Mobile:</p>
                    <p>{rfq.mobile}</p>
                  </div>
                  <div className="col-span-full">
                    <p className="font-semibold">Address:</p>
                    <p>{rfq.address}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Service Type:</p>
                    <p>{rfq.serviceType}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Part No / Project Name:</p>
                    <p>{rfq.partNoProjectName || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Quantity:</p>
                    <p>{rfq.quantity || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Lead Time:</p>
                    <p>{rfq.leadTime || 'N/A'}</p>
                  </div>
                  <div className="col-span-full">
                    <p className="font-semibold">Description:</p>
                    <p>{rfq.description}</p>
                  </div>
                  <div className="col-span-full">
                    <p className="font-semibold">Specification:</p>
                    <p>{rfq.specification}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Gerber File:</p>
                    <p>{gerberFile ? gerberFile.name : 'No file uploaded'}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Additional File:</p>
                    <p>{additionalFile ? additionalFile.name : 'No file uploaded'}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 mt-6">
                  <input
                    type="checkbox"
                    id="termsAccepted"
                    name="termsAccepted"
                    checked={rfq.termsAccepted}
                    onChange={handleInputChange}
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="termsAccepted" className="text-sm text-gray-700">
                    I accept the <a href="#" className="text-blue-600 hover:underline">terms and conditions</a>
                  </label>
                </div>
                {formErrors.termsAccepted && <p className="text-red-500 text-xs">{formErrors.termsAccepted}</p>}
              </div>
            </CardContent>
          </Card>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 relative overflow-hidden">
      <svg className="absolute top-0 left-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="circuit-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M10 10h80v80H10z" fill="none" stroke="rgba(16, 185, 129, 0.05)" strokeWidth="2"/>
            <circle cx="10" cy="10" r="2" fill="rgba(16, 185, 129, 0.1)"/>
            <circle cx="90" cy="90" r="2" fill="rgba(16, 185, 129, 0.1)"/>
            <path d="M10 50h80M50 10v80" stroke="rgba(16, 185, 129, 0.05)" strokeWidth="2"/>
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="100%" fill="url(#circuit-pattern)"/>
      </svg>

      <div className="max-w-6xl mx-auto px-4 pt-24 pb-8 sm:px-6 lg:px-8 relative z-10 mt-8">
        <div className="bg-white bg-opacity-95 shadow-xl rounded-lg overflow-hidden backdrop-filter backdrop-blur-sm">
          <div className="px-4 py-8 sm:p-10">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-10">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Request for Quote</h1>
                <p className="mt-2 text-lg text-gray-600">Fill in the details below to get your personalized quote.</p>
              </div>
              <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-emerald-600 mr-2" />
                  <span className="text-sm text-gray-600">(408) 943-8760</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-emerald-600 mr-2" />
                  <a
                    href="mailto:sales@networkpcb.com"
                    className="text-sm text-emerald-600 hover:underline"
                  >
                    sales@networkpcb.com
                  </a>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {!isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  {renderStep()}
                  <div className="flex justify-between mt-8">
                    {step > 1 && (
                      <Button onClick={handlePrevious} variant="outline">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Previous
                      </Button>
                    )}
                    {errorMessage && (
                      <div className="text-red-500 mb-4">
                        {errorMessage}
                        <Button
                          onClick={() => {
                            setErrorMessage(null);
                            setIsSubmitting(false);
                          }}
                          className="ml-4"
                          variant="outline"
                        >
                          Try Again
                        </Button>
                      </div>
                    )}
                    {step < 4 ? (
                      <Button onClick={handleNext} className="ml-auto">
                        Next <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    ) : (
                      <Button
                        onClick={handleSubmit}
                        className="ml-auto"
                        disabled={isSubmitting || !!errorMessage}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Submitting
                          </>
                        ) : (
                          <>
                            Submit RFQ
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
                  <h3 className="mt-4 text-xl font-semibold text-gray-900">RFQ Submitted Successfully!</h3>
                  <p className="mt-2 text-gray-600">Your request has been submitted. We will get back to you shortly.</p>
                  <div className="mt-6 text-sm text-gray-600">
                    <p>If you have any questions, please contact us:</p>
                    <p className="mt-2">
                      <Phone className="inline h-4 w-4 mr-2 text-gray-400" />
                      <span>(408) 943-8760</span>
                    </p>
                    <p className="mt-1">
                      <Mail className="inline h-4 w-4 mr-2 text-gray-400" />
                      <a href="mailto:sales@networkpcb.com" className="text-blue-600 hover:underline">
                        sales@networkpcb.com
                      </a>
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

