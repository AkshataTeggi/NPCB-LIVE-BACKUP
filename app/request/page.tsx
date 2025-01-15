
// 'use client'

// import { Phone, Mail, CheckCircle, Info } from 'lucide-react'
// import { useState } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import {
//   Card,
//   CardContent,
// } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Separator } from "@/components/ui/separator"
// import { Label } from "@/components/ui/label"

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
//   quantity?: number;
//   layers?: number;
//   leadTime?: string;
//   status?: 'Pending' | 'Approved' | 'Rejected';
//   [key: string]: any;
// }

// interface UploadedFile {
//   name: string;
//   size: number;
//   type: string;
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
//     layers: 2,
//     quantity: 1,
//     name: "",
//     email: "",
//     company: "",
//     mobile: "",
//     address: "",
//     description: "",
//     specification: "",
//     leadTime: ""
//   })
//   const [gerberFile, setGerberFile] = useState<File | null>(null);
//   const [additionalFile, setAdditionalFile] = useState<File | null>(null);

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setRfq(prev => ({ ...prev, [name]: value }));
//   };


//   const validateForm = (): boolean => {
//     let valid = true;
//     const newFormErrors: { [key: string]: string } = {};

//     // Check required fields
//     if (!rfq.title) {
//       newFormErrors.title = "Title is required.";
//       valid = false;
//     }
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
//     if (!rfq.company) {
//       newFormErrors.company = "Company is required.";
//       valid = false;
//     }
//     if (!rfq.mobile) {
//       newFormErrors.mobile = "Mobile number is required.";
//       valid = false;
//     } else {
//       const mobileRegex = /^[0-9]{10}$/;
//       if (!mobileRegex.test(rfq.mobile)) {
//         newFormErrors.mobile = "Please enter a valid mobile number.";
//         valid = false;
//       }
//     }
//     if (!rfq.address) {
//       newFormErrors.address = "Address is required.";
//       valid = false;
//     }
//     if (!rfq.description) {
//       newFormErrors.description = "Description is required.";
//       valid = false;
//     }
//     if (!rfq.specification) {
//       newFormErrors.specification = "Specification is required.";
//       valid = false;
//     }
//     if (!rfq.quantity) {
//       newFormErrors.quantity = "Quantity is required.";
//       valid = false;
//     }
//     if (!rfq.leadTime) {
//       newFormErrors.leadTime = "Lead time is required.";
//       valid = false;
//     }

//     // Validate files
//     // Validate files
// const maxGerberFileSize = 50 * 1024 * 1024; // 50 MB
// const maxAdditionalFileSize = 50 * 1024 * 1024; // 50 MB

// // Gerber file validation
// if (!gerberFile) {
//   newFormErrors.gerberFile = "Gerber file is required.";
//   valid = false;
// } else if (gerberFile.size > maxGerberFileSize) {
//   newFormErrors.gerberFile = "Gerber file size exceeds 50MB limit.";
//   valid = false;
// }

// // Additional file validation
// if (!additionalFile) {
//   newFormErrors.additionalFile = "Additional file is required.";
//   valid = false;
// } else if (additionalFile.size > maxAdditionalFileSize) {
//   newFormErrors.additionalFile = "Additional file size exceeds 50MB limit.";
//   valid = false;
// }

//     setFormErrors(newFormErrors);
//     return valid;
//   };


//   const fetchStoredData = async () => {
//     try {
//       const response = await fetch('http://35.166.254.199:3000/rfq/public'); // Use the same base URL for GET request
  
//       if (!response.ok) {
//         const errorText = await response.text();
//         console.error('Error response from API:', errorText);
//         return;
//       }
  
//       const data = await response.json(); // Parse the response JSON
//       console.log('Stored data:', data); // Display the data in the console
//     } catch (error) {
//       console.error('Error fetching stored data:', error);
//     }
//   };
  

//   const handleSubmit = async () => {
//     if (!validateForm()) return;
//     setIsSubmitting(true);
//     setError(null);
//     console.log("Collected Form Data:", rfq);
  
//     const filesData = {
//       gerber: gerberFile ? {
//         name: gerberFile.name,
//         size: gerberFile.size,
//         type: gerberFile.type,
//       } : null,
//       additional: additionalFile ? {
//         name: additionalFile.name,
//         size: additionalFile.size,
//         type: additionalFile.type,
//       } : null
//     };
//     console.log("Uploaded Files:", filesData);
  
//     try {
//       const response = await fetch('http://35.166.254.199:3000/rfq/public', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ ...rfq, files: filesData }),
//       });
  
//       // Check if the response is okay (status 200–299)
//       if (!response.ok) {
//         const errorText = await response.text();
//         console.error('Error response from API:', errorText);
//         setError('Failed to submit RFQ');
//         return;
//       }
  
//       // Parse the response body if it's in JSON format
//       const data = await response.json();
//       console.log('Form submitted successfully:', data);  // Log the response data
  
//       // Optionally, update the UI based on the response (e.g., mark form as submitted)
//       setIsSubmitted(true);
//     } catch (error) {
//       console.error('Error submitting RFQ:', error);
//       setError('An unexpected error occurred. Please try again.');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };
  
  
  
  
  
  


//   const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, fileType: 'gerber' | 'additional') => {
//     const file = event.target.files?.[0];
//     if (file) {
//       if (fileType === 'gerber') {
//         setGerberFile(file);
//       } else {
//         setAdditionalFile(file);
//       }
//     }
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
//                     <Card className="w-full p-4 md:p-8 mx-auto">
//                       <CardContent>
//                         <div className="grid gap-4 md:gap-6">
//                           <div className="flex flex-col md:flex-row md:items-center md:justify-between text-xs md:text-sm text-muted-foreground">
//                           </div>
//                           <Separator />

//                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                             <div className="grid gap-2">
//                               <Label htmlFor="title">Title</Label>
//                               <Input id="title" name="title" placeholder="Enter RFQ title" onChange={handleInputChange} />
//                               {formErrors.title && <p className="text-red-500 text-xs">{formErrors.title}</p>}
//                             </div>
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
//                           </div>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   </motion.div>

//                   <motion.div
//                     initial={{ opacity: 0, x: 20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ duration: 0.5, delay: 0.6 }}
//                   >
//                     <Card className="w-full p-4 md:p-8 mx-auto ">
//                       <CardContent>
//                         <div className="grid gap-6">
//                           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
//                             <div className="grid gap-2">
//                               <Label htmlFor="description">Description</Label>
//                               <Textarea
//                                 id="description"
//                                 name="description"
//                                 placeholder="Please provide a description of your request"
//                                 rows={4}
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                             <div className="grid gap-2">
//                               <Label htmlFor="specification">Specification</Label>
//                               <Textarea
//                                 id="specification"
//                                 name="specification"
//                                 placeholder="Please provide specifications for your PCB"
//                                 rows={4}
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                           </div>
//                           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             <div className="grid gap-2">
//                               <Label htmlFor="quantity">Quantity</Label>
//                               <Input id="quantity" name="quantity" type="number" placeholder="Enter quantity" onChange={handleInputChange} />
//                             </div>
//                             <div className="grid gap-2">
//                               <Label htmlFor="leadTime">Lead Time</Label>
//                               <Input id="leadTime" name="leadTime" placeholder="Enter lead time" onChange={handleInputChange} />
//                             </div>
//                           </div>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   </motion.div>



//                       <motion.div
//                     initial={{ opacity: 0, x: 20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ duration: 0.5, delay: 0.8 }}
//                   >
//                     <Card className="w-full p-4 md:p-8 mx-auto">
//                       <CardContent>
//                         <div className="grid gap-4">
//                           <div className="mb-4">
//                             <h3 className="text-sm font-semibold">Upload PCB Design</h3>
//                           </div>

//                           <div className="flex gap-4 mt-4">
//                             <div className="flex-1">
//                               <Label htmlFor="gerber-upload">Gerber Files</Label>
//                               <div className="flex items-center gap-2">
//                                 <label
//                                   htmlFor="gerber-upload"
//                                   className="w-32 py-1 text-gray-700 bg-gray-300 rounded-md text-center cursor-pointer hover:bg-gray-400 hover:text-white"
//                                 >
//                                   Choose File
//                                 </label>
//                                 <input
//                                   id="gerber-upload"
//                                   type="file"
//                                   onChange={(e) => handleFileChange(e, 'gerber')}
//                                   accept=".gerber,.gbr,.gbl,.gtl,.gbs,.gts,.gbo,.gto,.gm1,.gko,.gpt,.gpb,.ger,.zip,.rar,.7z"
//                                   className="hidden"
//                                 />
//                                 <span className="text-sm text-muted-foreground border border-gray-200 py-1 w-64">
//                                   {gerberFile ? gerberFile.name : "No file chosen"}
//                                 </span>
//                                 {formErrors.gerberFile && <p className="text-red-500 text-xs">{formErrors.gerberFile}</p>}
//                               </div>
//                               {gerberFile && (
//                                 <p className="text-xs md:text-sm text-muted-foreground mt-2">
//                                   Selected file: {gerberFile.name} ({(gerberFile.size / 1024 / 1024).toFixed(2)} MB)
//                                 </p>
//                               )}
//                             </div>

//                             <div className="flex-1">
//                               <Label htmlFor="additional-upload">Additional Files</Label>
//                               <div className="flex items-center gap-2">
//                                 <label
//                                   htmlFor="additional-upload"
//                                   className="w-32 py-1 text-gray-700 bg-gray-300 rounded-md text-center cursor-pointer hover:bg-gray-400 hover:text-white"
//                                 >
//                                   Choose File
//                                 </label>
//                                 <input
//                                   id="additional-upload"
//                                   type="file"
//                                   onChange={(e) => handleFileChange(e, 'additional')}
//                                   accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.zip,.rar,.7z"
//                                   className="hidden"
//                                 />
//                                 <span className="text-sm text-muted-foreground border border-gray-200 py-1 w-64">
//                                   {additionalFile ? additionalFile.name : "No file chosen"}
//                                 </span>
//                                 {formErrors.additionalFile && <p className="text-red-500 text-xs">{formErrors.additionalFile}</p>}
//                               </div>
//                               {additionalFile && (
//                                 <p className="text-xs md:text-sm text-muted-foreground mt-2">
//                                   Selected file: {additionalFile.name} ({(additionalFile.size / 1024 / 1024).toFixed(2)} MB)
//                                 </p>
//                               )}
//                             </div>
//                           </div>
//                           <div className="flex items-center mt-2 text-xs md:text-sm text-muted-foreground">
//                             <Info className="h-3 w-3 md:h-4 md:w-4 mr-2" />
//                             <p>To upload larger files, please register for an account.</p>
//                           </div>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   </motion.div>

//                   <div className="grid gap-4 md:flex md:justify-between md:flex-row mt-6 mb-4 ">
//                     <button
//                       type="button"
//                       onClick={handleSubmit}
//                       className="bg-gray-500 hover:bg-black text-white py-2 px-4 rounded-md ml-[1200px]"
//                       disabled={isSubmitting}
//                     >
//                       {isSubmitting ? 'Submitting...' : 'Submit RFQ'}
//                     </button>
//                   </div>
//                 </div>
//               </motion.div>
//             ) : (
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//               >
//                 <div className="p-6 text-center">
//                   <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
//                   <h3 className="mt-4 text-lg font-semibold">RFQ Submitted Successfully!</h3>
//                   <p>Your request has been submitted. We will get back to you shortly.</p>
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </section>
//       </div>
//     </div>
//   );
// }























'use client'

import { Phone, Mail, CheckCircle, Info } from 'lucide-react'
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"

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
  quantity?: number;
  layers?: number;
  leadTime?: string;
  status?: 'Pending' | 'Approved' | 'Rejected';
  [key: string]: any;
}

interface UploadedFile {
  name: string;
  size: number;
  type: string;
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
    layers: 2,
    quantity: 1,
    name: "",
    email: "",
    company: "",
    mobile: "",
    address: "",
    description: "",
    specification: "",
    leadTime: ""
  })
  const [gerberFile, setGerberFile] = useState<File | null>(null);
  const [additionalFile, setAdditionalFile] = useState<File | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setRfq(prev => ({ ...prev, [name]: value }));
  };


  const validateForm = (): boolean => {
    let valid = true;
    const newFormErrors: { [key: string]: string } = {};

    // Check required fields
    if (!rfq.title) {
      newFormErrors.title = "Title is required.";
      valid = false;
    }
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
    if (!rfq.company) {
      newFormErrors.company = "Company is required.";
      valid = false;
    }
    if (!rfq.mobile) {
      newFormErrors.mobile = "Mobile number is required.";
      valid = false;
    } else {
      const mobileRegex = /^[0-9]{10}$/;
      if (!mobileRegex.test(rfq.mobile)) {
        newFormErrors.mobile = "Please enter a valid mobile number.";
        valid = false;
      }
    }
    if (!rfq.address) {
      newFormErrors.address = "Address is required.";
      valid = false;
    }
    if (!rfq.description) {
      newFormErrors.description = "Description is required.";
      valid = false;
    }
    if (!rfq.specification) {
      newFormErrors.specification = "Specification is required.";
      valid = false;
    }
    if (!rfq.quantity) {
      newFormErrors.quantity = "Quantity is required.";
      valid = false;
    }
    if (!rfq.leadTime) {
      newFormErrors.leadTime = "Lead time is required.";
      valid = false;
    }

    // Validate files
    // Validate files
const maxGerberFileSize = 50 * 1024 * 1024; // 50 MB
const maxAdditionalFileSize = 50 * 1024 * 1024; // 50 MB

// Gerber file validation
if (!gerberFile) {
  newFormErrors.gerberFile = "Gerber file is required.";
  valid = false;
} else if (gerberFile.size > maxGerberFileSize) {
  newFormErrors.gerberFile = "Gerber file size exceeds 50MB limit.";
  valid = false;
}

// Additional file validation
if (!additionalFile) {
  newFormErrors.additionalFile = "Additional file is required.";
  valid = false;
} else if (additionalFile.size > maxAdditionalFileSize) {
  newFormErrors.additionalFile = "Additional file size exceeds 50MB limit.";
  valid = false;
}

    setFormErrors(newFormErrors);
    return valid;
  };


  const fetchStoredData = async () => {
    try {
      const response = await fetch('http://35.166.254.199:3000/rfq/public'); // Use the same base URL for GET request
  
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response from API:', errorText);
        return;
      }
  
      const data = await response.json(); // Parse the response JSON
      console.log('Stored data:', data); // Display the data in the console
    } catch (error) {
      console.error('Error fetching stored data:', error);
    }
  };
  

  

  const handleSubmit = async () => {
    // Validate the form before submitting
    if (!validateForm()) return;
  
    // Indicate that submission is in progress
    setIsSubmitting(true);
    setError(null);
    console.log("Collected Form Data:", rfq);
  
    // Prepare form data for the upload API
    const formData = new FormData();
    if (gerberFile) {
      formData.append('file', gerberFile);  // Use a unique key for Gerber file
    }
    if (additionalFile) {
      formData.append('file', additionalFile);  // Use a unique key for Additional file
    }
  
    try {
      // First, upload files to the upload API
      const uploadResponse = await fetch('http://35.166.254.199:3000/upload', {
        method: 'POST',
        body: formData,  // Send the form data (multipart/form-data)
      });
  
      // Check if the file upload was successful
      if (!uploadResponse.ok) {
        const uploadErrorText = await uploadResponse.text();
        console.error('Error uploading files:', uploadErrorText);
        setError('Failed to upload files');
        return;
      }
  
      // Parse the response from the upload API (you can log it if needed)
      const uploadData = await uploadResponse.json().catch(() => null);
      if (uploadData) {
        console.log('Files uploaded successfully:', uploadData);
      } else {
        console.error('Failed to parse upload response as JSON');
        setError('Failed to upload files');
        return;
      }
  
      // Prepare file metadata for RFQ submission
      const filesData = {
        gerber: gerberFile ? {
          name: gerberFile.name,
          size: gerberFile.size,
          type: gerberFile.type,
        } : null,
        additional: additionalFile ? {
          name: additionalFile.name,
          size: additionalFile.size,
          type: additionalFile.type,
        } : null,
      };
  
      console.log("Uploaded Files:", filesData);
  
      // Submit RFQ data to the rfq/public API
      const rfqResponse = await fetch('http://35.166.254.199:3000/rfq/public', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...rfq, files: filesData }),
      });
  
      // Check if the RFQ submission is successful
      if (!rfqResponse.ok) {
        const rfqErrorText = await rfqResponse.text();
        console.error('Error response from RFQ API:', rfqErrorText);
        setError('Failed to submit RFQ');
        return;
      }
  
      // Parse the response from the RFQ API
      const rfqData = await rfqResponse.json();
      console.log('RFQ submitted successfully:', rfqData);
  
      // Optionally, update UI to indicate that the RFQ was successfully submitted
      setIsSubmitted(true);
    } catch (error) {
      // Catch any errors during the entire submission process
      console.error('Error submitting RFQ:', error);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      // Reset the submitting state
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
                    <Card className="w-full p-4 md:p-8 mx-auto">
                      <CardContent>
                        <div className="grid gap-4 md:gap-6">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between text-xs md:text-sm text-muted-foreground">
                          </div>
                          <Separator />

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="title">Title</Label>
                              <Input id="title" name="title" placeholder="Enter RFQ title" onChange={handleInputChange} />
                              {formErrors.title && <p className="text-red-500 text-xs">{formErrors.title}</p>}
                            </div>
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
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                  >
                    <Card className="w-full p-4 md:p-8 mx-auto ">
                      <CardContent>
                        <div className="grid gap-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                            <div className="grid gap-2">
                              <Label htmlFor="description">Description</Label>
                              <Textarea
                                id="description"
                                name="description"
                                placeholder="Please provide a description of your request"
                                rows={4}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="specification">Specification</Label>
                              <Textarea
                                id="specification"
                                name="specification"
                                placeholder="Please provide specifications for your PCB"
                                rows={4}
                                onChange={handleInputChange}
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="quantity">Quantity</Label>
                              <Input id="quantity" name="quantity" type="number" placeholder="Enter quantity" onChange={handleInputChange} />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="leadTime">Lead Time</Label>
                              <Input id="leadTime" name="leadTime" placeholder="Enter lead time" onChange={handleInputChange} />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>



                      <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                  >
                    <Card className="w-full p-4 md:p-8 mx-auto">
                      <CardContent>
                        <div className="grid gap-4">
                          <div className="mb-4">
                            <h3 className="text-sm font-semibold">Upload PCB Design</h3>
                          </div>

                          <div className="flex gap-4 mt-4">
                            <div className="flex-1">
                              <Label htmlFor="gerber-upload">Gerber Files</Label>
                              <div className="flex items-center gap-2">
                                <label
                                  htmlFor="gerber-upload"
                                  className="w-32 py-1 text-gray-700 bg-gray-300 rounded-md text-center cursor-pointer hover:bg-gray-400 hover:text-white"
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
                                <span className="text-sm text-muted-foreground border border-gray-200 py-1 w-64">
                                  {gerberFile ? gerberFile.name : "No file chosen"}
                                </span>
                                {formErrors.gerberFile && <p className="text-red-500 text-xs">{formErrors.gerberFile}</p>}
                              </div>
                              {gerberFile && (
                                <p className="text-xs md:text-sm text-muted-foreground mt-2">
                                  Selected file: {gerberFile.name} ({(gerberFile.size / 1024 / 1024).toFixed(2)} MB)
                                </p>
                              )}
                            </div>

                            <div className="flex-1">
                              <Label htmlFor="additional-upload">Additional Files</Label>
                              <div className="flex items-center gap-2">
                                <label
                                  htmlFor="additional-upload"
                                  className="w-32 py-1 text-gray-700 bg-gray-300 rounded-md text-center cursor-pointer hover:bg-gray-400 hover:text-white"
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
                                <span className="text-sm text-muted-foreground border border-gray-200 py-1 w-64">
                                  {additionalFile ? additionalFile.name : "No file chosen"}
                                </span>
                                {formErrors.additionalFile && <p className="text-red-500 text-xs">{formErrors.additionalFile}</p>}
                              </div>
                              {additionalFile && (
                                <p className="text-xs md:text-sm text-muted-foreground mt-2">
                                  Selected file: {additionalFile.name} ({(additionalFile.size / 1024 / 1024).toFixed(2)} MB)
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center mt-2 text-xs md:text-sm text-muted-foreground">
                            <Info className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                            <p>To upload larger files, please register for an account.</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <div className="grid gap-4 md:flex md:justify-between md:flex-row mt-6 mb-4 ">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="bg-gray-500 hover:bg-black text-white py-2 px-4 rounded-md ml-[1200px]"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit RFQ'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="p-6 text-center">
                  <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
                  <h3 className="mt-4 text-lg font-semibold">RFQ Submitted Successfully!</h3>
                  <p>Your request has been submitted. We will get back to you shortly.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}

