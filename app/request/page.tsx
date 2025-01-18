


// 'use client'

// import { Phone, Mail, CheckCircle } from 'lucide-react'
// import { useEffect, useState } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import { useRouter } from 'next/navigation';

// import {
//   Card,
//   CardContent,
// } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Separator } from "@/components/ui/separator"
// import { Label } from "@/components/ui/label"
// import { API_URL } from '../constants/api'

// interface RFQ {
//   id?: string;
//   title?: string;
//   name?: string;
//   company?: string;
//   mobile?: string;
//   email?: string;
//   address?: string;
//   description?: string;
//   specification?: string;
//   quantity?: string;
//   layers?: number;
//   leadTime?: string;
//   status?: 'Pending' | 'Approved' | 'Rejected';
//   partNumber?: string;
//   servicetype?: string;
//   [key: string]: any;
//   projectName?: string
// }

// export default function Component() {
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [isSubmitted, setIsSubmitted] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [formErrors, setFormErrors] = useState<{
//     [key: string]: string;
//   }>({});
//   const [rfq, setRfq] = useState<RFQ>({
//     status: 'Pending',
//     name: "",
//     email: "",
//     company: "",
//     mobile: "",
//     address: "",
//     description: "",
//     partNumber: "",
//     servicetype: "",
//     quantity: "",
//     projectName: ""
//   });

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setRfq(prev => ({ ...prev, [name]: value }));
//   };

//   const validateForm = (): boolean => {
//     let valid = true;
//     const newFormErrors: { [key: string]: string } = {};

//     // Check required fields
//     if (!rfq.name) {
//       newFormErrors.name = "Name is required.";
//       valid = false;
//     }
//     if (!rfq.email) {
//       newFormErrors.email = "Email is required.";
//       valid = false;
//     } else {
//       const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//       if (!emailRegex.test(rfq.email)) {
//         newFormErrors.email = "Please enter a valid email address.";
//         valid = false;
//       }
//     }
//     if (!rfq.terms) {
//       newFormErrors.terms = "You must accept the Terms & Conditions to submit.";
//       valid = false;
//     }




//     setFormErrors(newFormErrors);
//     return valid;
//   };






//   const router = useRouter();



//   const handleSubmit = async () => {
//     if (!validateForm()) return;

//     setIsSubmitting(true);
//     setError(null);
//     console.log("Collected Form Data:", rfq);

//     try {
//       // Prepare the form data for file upload
//       const formDataToUpload = new FormData();
//       console.log('Files to upload:', selectedFiles);

//       selectedFiles.forEach((file) => {
//         formDataToUpload.append("file", file); // Use 'file' as the expected field name
//       });

//       for (let [key, value] of Array.from(formDataToUpload.entries())) {
//         console.log(key, value);// Log the FormData content
//       }

//       console.log('Uploading files to API URL:', 'https://server.networkpcb.com/upload');

//       // Send the files to the upload API
//       const fileResponse = await fetch('https://server.networkpcb.com/upload', {
//         method: 'POST',
//         body: formDataToUpload, // Send the FormData containing the files
//       });

//       if (!fileResponse.ok) {
//         const fileErrorText = await fileResponse.text();
//         console.log('Error response from file upload API:', fileErrorText);
//         setError(`Failed to upload files: ${fileErrorText || 'Unknown error'}`);
//         return;
//       }

//       const fileUploadData = await fileResponse.json();
//       console.log('Files uploaded successfully:', fileUploadData);

//       // Extract the filename from the upload response
//       const uploadedFileName = fileUploadData.filename;
//       console.log('Uploaded file filename:', uploadedFileName);

//       // Prepare the form data to submit along with the uploaded file's filename
//       const requestData = {
//         ...rfq,
//         files: [
//           {
//             filename: uploadedFileName, // Attach the uploaded filename here
//           },
//         ],
//       };

//       // Log the request data before sending it
//       console.log('Submitting form data to API URL:', 'https://server.networkpcb.com/rfq/public');
//       console.log('Request Data:', JSON.stringify(requestData));

//       const formResponse = await fetch('https://server.networkpcb.com/rfq/public', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(requestData),
//       });

//       if (!formResponse.ok) {
//         const formErrorText = await formResponse.text();
//         console.log('Error response from RFQ API:', formErrorText);
//         setError(`Failed to submit RFQ form: ${formErrorText || 'Unknown error'}`);
//         return;
//       }

//       const formData = await formResponse.json();
//       console.log('Form submitted successfully:', formData);
//       setIsSubmitted(true);  // Set success state to true

//       router.push('/form-data');

//     } catch (error) {
//       console.error('Error submitting RFQ:', error);
//       setError('An unexpected error occurred. Please try again.');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };




//   const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

//   // Handle file selection
//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = e.target.files ? Array.from(e.target.files) : [];
//     setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
//   };

//   // Remove a file
//   const removeFile = (index: number) => {
//     setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
//   };


//   return (
//     <div className="min-h-screen mt-16">
//       <div className="mt-6">
//         <section className="container mt-[100px] mb-[60px] bg-gradient-to-br from-gray-50 to-gray-100">
//           <div className="flex items-center justify-start">
//             <h1 className="mt-5 ml-4 mb-[-10px] font-bold text-2xl">Request for Quote</h1>
//           </div>

//           <div className="flex items-center justify-end mb-2 md:mb-0 mr-16">
//             <Phone className="h-3 w-3 md:h-4 md:w-4 mr-2 mt-[-80px] text-sm" />
//             <span className="mt-[-80px] text-sm">(408) 943-8760</span>
//             <Mail className="h-3 w-3 md:h-4 md:w-4 mb-[70px] ml-4 mt-[-10px] text-lg" />
//             <a
//               href="mailto:sales@networkpcb.com"
//               className="hover:underline mb-[70px] mr-[-30px] ml-2 mt-[-10px] text-sm"
//             >
//               sales@networkpcb.com
//             </a>
//           </div>

//           <AnimatePresence>
//             {!isSubmitted ? (
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 className="py-1"
//               >
//                 <div className="grid gap-2 mt-[-50px]">
//                   <motion.div
//                     initial={{ opacity: 0, x: 20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ duration: 0.5, delay: 0.4 }}
//                   >
//                     <Card className="w-full p-4 md:p-8 mx-auto mb-10">
//                       <CardContent>
//                         <div className="grid gap-4 md:gap-6">
//                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                             <div className="grid gap-2">
//                               <Label htmlFor="name">Name</Label>
//                               <Input id="name" name="name" placeholder="Enter your name" onChange={handleInputChange} />
//                               {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                             </div>

//                             <div className="grid gap-2">
//                               <Label htmlFor="email">Email</Label>
//                               <Input id="email" name="email" type="email" placeholder="Enter your email" onChange={handleInputChange} />
//                               {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
//                             </div>

//                             <div className="grid gap-2">
//                               <Label htmlFor="company">Company</Label>
//                               <Input id="company" name="company" placeholder="Enter your company name" onChange={handleInputChange} />
//                               {formErrors.company && <p className="text-red-500 text-xs">{formErrors.company}</p>}
//                             </div>

//                             <div className="grid gap-2">
//                               <Label htmlFor="mobile">Mobile</Label>
//                               <Input id="mobile" name="mobile" type="tel" placeholder="Enter your mobile number" onChange={handleInputChange} />
//                               {formErrors.mobile && <p className="text-red-500 text-xs">{formErrors.mobile}</p>}
//                             </div>

//                             <div className="grid gap-2">
//                               <Label htmlFor="address">Address</Label>
//                               <Input id="address" name="address" placeholder="Enter your address" onChange={handleInputChange} />
//                               {formErrors.address && <p className="text-red-500 text-xs">{formErrors.address}</p>}
//                             </div>

//                             <div className="grid gap-2">
//                               <Label htmlFor="partNumber">Part Number</Label>
//                               <Input id="partNumber" name="partNumber" placeholder="Enter the part number" onChange={handleInputChange} />
//                               {formErrors.partNumber && <p className="text-red-500 text-xs">{formErrors.partNumber}</p>}
//                             </div>

//                             <div className="grid gap-2">
//                               <Label htmlFor="projectName">Project Name</Label>
//                               <Input id="projectName" name="projectName" placeholder="Enter the project Name" onChange={handleInputChange} />
//                               {formErrors.projectName && <p className="text-red-500 text-xs">{formErrors.projectName}</p>}
//                             </div>

//                             <div className="grid gap-2">
//                               <Label>Service Type</Label>
//                               <div className="flex flex-wrap gap-4">
//                                 {["Fab", "Consignment", "Labor Assembly", "Parts"].map((type) => (
//                                   <div key={type} className="flex items-center gap-2">
//                                     <input
//                                       type="checkbox"
//                                       id={type}
//                                       name="servicetype"
//                                       value={type}
//                                       checked={rfq.servicetype.includes(type)}
//                                       onChange={(e) => {
//                                         const { value, checked } = e.target;
//                                         setRfq((prev) => ({
//                                           ...prev,
//                                           servicetype: checked
//                                             ? [...prev.servicetype, value]
//                                             : prev.servicetype.filter((t) => t !== value),
//                                         }));
//                                       }}
//                                       className="accent-gray-600"
//                                     />
//                                     <Label htmlFor={type}>{type}</Label>
//                                   </div>
//                                 ))}
//                               </div>
//                               {formErrors.servicetype && <p className="text-red-500 text-xs">{formErrors.servicetype}</p>}
//                             </div>


//                             <div className="grid gap-2">
//                               <Label htmlFor="quantity">Quantity</Label>
//                               <Input id="quantity" name="quantity" placeholder="Enter the quantity" onChange={handleInputChange} />
//                               {formErrors.quantity && <p className="text-red-500 text-xs">{formErrors.quantity}</p>}
//                             </div>
//                           </div>

//                           <div className="grid gap-2 mt-4">
//                             <Label htmlFor="description">Description</Label>
//                             <Textarea
//                               id="description"
//                               name="description"
//                               placeholder="Enter a description of the part or service"
//                               rows={4}
//                               onChange={handleInputChange}
//                             />
//                             {formErrors.description && <p className="text-red-500 text-xs">{formErrors.description}</p>}
//                           </div>

//                           <div className="flex justify-between mt-4 gap-4">
//                             {/* File Upload Input */}
//                             <div className="flex items-center flex-col">
//                               <Label htmlFor="upload-file" className="mb-2 mr-60">Upload Files</Label>
//                               <input
//                                 type="file"
//                                 id="upload-file"
//                                 name="upload-file"
//                                 multiple
//                                 className="px-2 py-1 border rounded-md text-sm"
//                                 onChange={handleFileChange}
//                               />


//                               {/* Display list of selected files */}
//                               {selectedFiles.length > 0 && (
//                                 <div className="mt-2 w-full">
//                                   <h4 className="text-sm font-medium">Selected Files:</h4>
//                                   <ul className="list-disc pl-5">
//                                     {selectedFiles.map((file, index) => (
//                                       <li
//                                         key={index}
//                                         className="text-sm flex justify-between items-center gap-4 border-b py-2"
//                                       >
//                                         <span>{file.name}</span>
//                                         {/* Remove File Button */}
//                                         <button
//                                           className="text-red-500 hover:text-red-700 text-lg font-bold"
//                                           onClick={() => removeFile(index)}
//                                         >
                                          
//                                         </button>
//                                       </li>
//                                     ))}
//                                   </ul>
//                                 </div>
//                               )}
//                             </div>





//                           </div>
//                         </div>
//                       </CardContent>
//                     </Card>

//                     <div className="flex items-center gap-4 mt-4">
//                       <input
//                         type="checkbox"
//                         id="terms"
//                         name="terms"
//                         checked={rfq.terms || false}
//                         onChange={(e) =>
//                           setRfq((prev) => ({ ...prev, terms: e.target.checked }))
//                         }
//                         className="accent-gray-600"
//                       />
//                       <Label htmlFor="terms">
//                         I accept the <a href="/terms" className="text-blue-600 underline">Terms & Conditions</a>
//                       </Label>
//                     </div>
//                     {!rfq.terms && formErrors.terms && (
//                       <p className="text-red-500 text-xs">You must accept the Terms & Conditions to submit.</p>
//                     )}

//                     <div className="flex items-center gap-4 mt-2">
//                       <input
//                         type="checkbox"
//                         id="newsletter"
//                         name="newsletter"
//                         checked={rfq.newsletter || false}
//                         onChange={(e) =>
//                           setRfq((prev) => ({ ...prev, newsletter: e.target.checked }))
//                         }
//                         className="accent-gray-600"
//                       />
//                       <Label htmlFor="newsletter">
//                         Subscribe to NPCB Newsletter
//                       </Label>
//                     </div>



//                     <button
//                       className="py-2 px-4 bg-gray-600 text-white rounded-md  ml-[1200px] -mt-10 mb-4"
//                       onClick={handleSubmit}
//                       disabled={isSubmitting}
//                     >
//                       {isSubmitting ? 'Submitting...' : 'Submit RFQ'}
//                     </button>
//                   </motion.div>
//                 </div>
//               </motion.div>
//             ) : (
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 className="text-center"
//               >
//                 <CheckCircle className="text-green-500 mx-auto h-16 w-16 mb-4" />
//                 <h2 className="text-xl font-bold text-green-600">Your request has been successfully submitted!</h2>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </section>
//       </div>
//     </div>
//   );

// }















'use client'

import { Phone, Mail, CheckCircle } from 'lucide-react'
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from 'next/navigation';

import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { API_URL } from '../constants/api'

interface RFQ {
  id?: string;
  title?: string;
  name?: string;
  company?: string;
  mobile?: string;
  email?: string;
  address?: string;
  description?: string;
  specification?: string;
  quantity?: string;
  layers?: number;
  leadTime?: string;
  status?: 'Pending' | 'Approved' | 'Rejected';
  partNumber?: string;
  servicetype?: string[];
  [key: string]: any;
  projectName?: string
}

export default function Component() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formErrors, setFormErrors] = useState<{
    [key: string]: string;
  }>({});
  const [rfq, setRfq] = useState<RFQ>({
    status: 'Pending',
    name: "",
    email: "",
    company: "",
    mobile: "",
    address: "",
    description: "",
    partNumber: "",
    servicetype: [],
    quantity: "",
    projectName: ""
  });



  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setRfq(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = (): boolean => {
    let valid = true;
    const newFormErrors: { [key: string]: string } = {};

    // Check required fields
    if (!rfq.name) {
      newFormErrors.name = "Name is required.";
      valid = false;
    }
    if (!rfq.email) {
      newFormErrors.email = "Email is required.";
      valid = false;
    } else {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(rfq.email)) {
        newFormErrors.email = "Please enter a valid email address.";
        valid = false;
      }
    }
    if (!rfq.terms) {
      newFormErrors.terms = "You must accept the Terms & Conditions to submit.";
      valid = false;
    }




    setFormErrors(newFormErrors);
    return valid;
  };






  const router = useRouter();



  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    setError(null);
    console.log("Collected Form Data:", rfq);

    try {
      // Prepare the form data for file upload
      const formDataToUpload = new FormData();
      console.log('Files to upload:', selectedFiles);

      selectedFiles.forEach((file) => {
        formDataToUpload.append("file", file); // Use 'file' as the expected field name
      });

      for (let [key, value] of Array.from(formDataToUpload.entries())) {
        console.log(key, value);// Log the FormData content
      }

      console.log('Uploading files to API URL:', 'https://server.networkpcb.com/upload');

      // Send the files to the upload API
      const fileResponse = await fetch('https://server.networkpcb.com/upload', {
        method: 'POST',
        body: formDataToUpload, // Send the FormData containing the files
      });

      if (!fileResponse.ok) {
        const fileErrorText = await fileResponse.text();
        console.log('Error response from file upload API:', fileErrorText);
        setError(`Failed to upload files: ${fileErrorText || 'Unknown error'}`);
        return;
      }

      const fileUploadData = await fileResponse.json();
      console.log('Files uploaded successfully:', fileUploadData);

      // Extract the filename from the upload response
      const uploadedFileName = fileUploadData.filename;
      console.log('Uploaded file filename:', uploadedFileName);

      // Prepare the form data to submit along with the uploaded file's filename
      const requestData = {
        ...rfq,
        files: [
          {
            filename: uploadedFileName, // Attach the uploaded filename here
          },
        ],
      };

      // Log the request data before sending it
      console.log('Submitting form data to API URL:', 'https://server.networkpcb.com/rfq/public');
      console.log('Request Data:', JSON.stringify(requestData));

      const formResponse = await fetch('https://server.networkpcb.com/rfq/public', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      if (!formResponse.ok) {
        const formErrorText = await formResponse.text();
        console.log('Error response from RFQ API:', formErrorText);
        setError(`Failed to submit RFQ form: ${formErrorText || 'Unknown error'}`);
        return;
      }

      const formData = await formResponse.json();
      console.log('Form submitted successfully:', formData);
      setIsSubmitted(true);  // Set success state to true

      router.push('/form-data');

    } catch (error) {
      console.error('Error submitting RFQ:', error);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };




  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

 // Supported file extensions
const acceptedFileExtensions = [
  "zip", "rar", "xls", "doc", "csv", "pdf", "txt",
  "sch", "schdoc", "cam", "brd", "pcb", "pcbdoc", "dxf",
  "dwg", "hpgl", "step", "stp", "prjpcb", "dsn", "asc", "job"
];

// Handle file validation
const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const files = e.target.files ? Array.from(e.target.files) : [];
  const validFiles: File[] = [];
  const invalidFiles: string[] = [];

  files.forEach((file) => {
    const fileExtension = file.name.split(".").pop()?.toLowerCase();
    if (fileExtension && acceptedFileExtensions.includes(fileExtension)) {
      validFiles.push(file);
    } else {
      invalidFiles.push(file.name);
    }
  });

  if (invalidFiles.length > 0) {
    alert(
      `The following files are not supported : ${invalidFiles.join(
        ", "
      )}`
    );
  }

  setSelectedFiles((prevFiles) => [...prevFiles, ...validFiles]);
};

  // Remove a file
  const removeFile = (index: number) => {
    setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };


  return (
    <div className="min-h-screen mt-16">
      <div className="mt-6">
        <section className="container mt-[100px] mb-[60px] bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="flex items-center justify-start">
            <h1 className="mt-5 ml-4 mb-[-10px] font-bold text-2xl">Request for Quote</h1>
          </div>

          <div className="flex items-center justify-end mb-2 md:mb-0 mr-16">
            <Phone className="h-3 w-3 md:h-4 md:w-4 mr-2 mt-[-80px] text-sm" />
            <span className="mt-[-80px] text-sm">(408) 943-8760</span>
            <Mail className="h-3 w-3 md:h-4 md:w-4 mb-[70px] ml-4 mt-[-10px] text-lg" />
            <a
              href="mailto:sales@networkpcb.com"
              className="hover:underline mb-[70px] mr-[-30px] ml-2 mt-[-10px] text-sm"
            >
              sales@networkpcb.com
            </a>
          </div>

          <AnimatePresence>
            {!isSubmitted ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-1"
              >
                <div className="grid gap-2 mt-[-50px]">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <Card className="w-full p-4 md:p-8 mx-auto mb-10">
                      <CardContent>
                        <div className="grid gap-4 md:gap-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="name">Name</Label>
                              <Input id="name" name="name" placeholder="Enter your name" onChange={handleInputChange} />
                              {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
                            </div>

                            <div className="grid gap-2">
                              <Label htmlFor="email">Email</Label>
                              <Input id="email" name="email" type="email" placeholder="Enter your email" onChange={handleInputChange} />
                              {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
                            </div>

                            <div className="grid gap-2">
                              <Label htmlFor="company">Company</Label>
                              <Input id="company" name="company" placeholder="Enter your company name" onChange={handleInputChange} />
                              {formErrors.company && <p className="text-red-500 text-xs">{formErrors.company}</p>}
                            </div>

                            <div className="grid gap-2">
                              <Label htmlFor="mobile">Mobile</Label>
                              <Input id="mobile" name="mobile" type="tel" placeholder="Enter your mobile number" onChange={handleInputChange} />
                              {formErrors.mobile && <p className="text-red-500 text-xs">{formErrors.mobile}</p>}
                            </div>

                            <div className="grid gap-2">
                              <Label htmlFor="address">Address</Label>
                              <Input id="address" name="address" placeholder="Enter your address" onChange={handleInputChange} />
                              {formErrors.address && <p className="text-red-500 text-xs">{formErrors.address}</p>}
                            </div>

                            <div className="grid gap-2">
                              <Label htmlFor="partNumber">Part Number</Label>
                              <Input id="partNumber" name="partNumber" placeholder="Enter the part number" onChange={handleInputChange} />
                              {formErrors.partNumber && <p className="text-red-500 text-xs">{formErrors.partNumber}</p>}
                            </div>

                            <div className="grid gap-2">
                              <Label htmlFor="projectName">Project Name</Label>
                              <Input id="projectName" name="projectName" placeholder="Enter the project Name" onChange={handleInputChange} />
                              {formErrors.projectName && <p className="text-red-500 text-xs">{formErrors.projectName}</p>}
                            </div>










                            <div className="grid gap-2">
                              <Label>Service Type</Label>
                              <div className="flex flex-wrap gap-4">
                                {["Fab", "Consignment", "Labor Assembly", "Parts"].map((type) => (
                                  <div key={type} className="flex items-center gap-2">
                                    <input
                                      type="checkbox"
                                      id={type}
                                      name="servicetype"
                                      value={type}
                                      checked={rfq.servicetype?.includes(type) ?? false}
                                      onChange={(e) => {
                                        const { value, checked } = e.target;
                                        setRfq((prev) => ({
                                          ...prev,
                                          servicetype: checked
                                            ? [...(prev.servicetype || []), value]
                                            : (prev.servicetype || []).filter((t) => t !== value),
                                        }));
                                      }}
                                      className="accent-gray-600"
                                    />
                                    <Label htmlFor={type}>{type}</Label>
                                  </div>
                                ))}
                              </div>
                              {formErrors.servicetype && <p className="text-red-500 text-xs">{formErrors.servicetype}</p>}
                            </div>








                            <div className="grid gap-2">
                              <Label htmlFor="quantity">Quantity</Label>
                              <Input id="quantity" name="quantity" placeholder="Enter the quantity" onChange={handleInputChange} />
                              {formErrors.quantity && <p className="text-red-500 text-xs">{formErrors.quantity}</p>}
                            </div>
                          </div>

                          <div className="grid gap-2 mt-4">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                              id="description"
                              name="description"
                              placeholder="Enter a description of the part or service"
                              rows={4}
                              onChange={handleInputChange}
                            />
                            {formErrors.description && <p className="text-red-500 text-xs">{formErrors.description}</p>}
                          </div>

                          <div className="flex justify-between mt-4 gap-4">
                            {/* File Upload Input */}
                            <div className="flex items-center flex-col">
                              <Label htmlFor="upload-file" className="mb-2 mr-60">Upload Files</Label>
                              <input
                                type="file"
                                id="upload-file"
                                name="upload-file"
                                multiple
                                className="px-2 py-1 border rounded-md text-sm"
                                onChange={handleFileChange}
                              />


                              {/* Display list of selected files */}
                              {selectedFiles.length > 0 && (
                                <div className="mt-2 w-full">
                                  <h4 className="text-sm font-medium">Selected Files:</h4>
                                  <ul className="list-disc pl-5">
                                    {selectedFiles.map((file, index) => (
                                      <li
                                        key={index}
                                        className="text-sm flex justify-between items-center gap-4 border-b py-2"
                                      >
                                        <span>{file.name}</span>
                                        {/* Remove File Button */}
                                        <button
                                          className="text-red-500 hover:text-red-700 text-lg font-bold"
                                          onClick={() => removeFile(index)}
                                        >
                                          
                                        </button>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>





                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="flex items-center gap-4 mt-4">
                      <input
                        type="checkbox"
                        id="terms"
                        name="terms"
                        checked={rfq.terms || false}
                        onChange={(e) =>
                          setRfq((prev) => ({ ...prev, terms: e.target.checked }))
                        }
                        className="accent-gray-600"
                      />
                      <Label htmlFor="terms">
                        I accept the <a href="/terms" className="text-blue-600 underline">Terms & Conditions</a>
                      </Label>
                    </div>
                    {!rfq.terms && formErrors.terms && (
                      <p className="text-red-500 text-xs">You must accept the Terms & Conditions to submit.</p>
                    )}

                    <div className="flex items-center gap-4 mt-2">
                      <input
                        type="checkbox"
                        id="newsletter"
                        name="newsletter"
                        checked={rfq.newsletter || false}
                        onChange={(e) =>
                          setRfq((prev) => ({ ...prev, newsletter: e.target.checked }))
                        }
                        className="accent-gray-600"
                      />
                      <Label htmlFor="newsletter">
                        Subscribe to NPCB Newsletter
                      </Label>
                    </div>



                    <button
                      className="py-2 px-4 bg-gray-600 text-white rounded-md  ml-[1200px] -mt-10 mb-4"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit RFQ'}
                    </button>
                  </motion.div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <CheckCircle className="text-green-500 mx-auto h-16 w-16 mb-4" />
                <h2 className="text-xl font-bold text-green-600">Your request has been successfully submitted!</h2>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );

}








