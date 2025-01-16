

// 'use client'

// import { Phone, Mail, CheckCircle } from 'lucide-react'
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
//   quantity?: string;
//   layers?: number;
//   leadTime?: string;
//   status?: 'Pending' | 'Approved' | 'Rejected';
//   partnumber?: string;
//   servicetype?: string;
//   [key: string]: any;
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
//     name: "",
//     email: "",
//     company: "",
//     mobile: "",
//     address: "",
//     description: "",
//     specification: "",
//     partnumber: "",
//     servicetype: "",
//     quantity: ""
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
//     if (!rfq.quantity) {
//       newFormErrors.quantity = "Quantity is required.";
//       valid = false;
//     }
//     if (!rfq.partnumber) {
//       newFormErrors.partnumber = "Part number is required.";
//       valid = false;
//     }
//     if (!rfq.servicetype) {
//       newFormErrors.servicetype = "Service type is required.";
//       valid = false;
//     }

//     setFormErrors(newFormErrors);
//     return valid;
//   };

//   const fetchStoredData = async () => {
//     try {
//       const response = await fetch('http://192.168.0.101:3000/rfq/public');

//       if (!response.ok) {
//         const errorText = await response.text();
//         console.error('Error response from API:', errorText);
//         return;
//       }

//       const data = await response.json();
//       console.log('Stored data:', data);
//     } catch (error) {
//       console.error('Error fetching stored data:', error);
//     }
//   };

//   const handleSubmit = async () => {
//     if (!validateForm()) return;

//     setIsSubmitting(true);
//     setError(null);
//     console.log("Collected Form Data:", rfq);

//     try {
//       const rfqResponse = await fetch('http://192.168.0.101:3000/rfq/public', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(rfq),
//       });

//       if (!rfqResponse.ok) {
//         const rfqErrorText = await rfqResponse.text();
//         console.error('Error response from RFQ API:', rfqErrorText);
//         setError('Failed to submit RFQ');
//         return;
//       }

//       const rfqData = await rfqResponse.json();
//       console.log('RFQ submitted successfully:', rfqData);
//       setIsSubmitted(true);
//     } catch (error) {
//       console.error('Error submitting RFQ:', error);
//       setError('An unexpected error occurred. Please try again.');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

//   // Handle file selection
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
//                               <Label htmlFor="partnumber">Part Number</Label>
//                               <Input id="partnumber" name="partnumber" placeholder="Enter the part number" onChange={handleInputChange} />
//                               {formErrors.partnumber && <p className="text-red-500 text-xs">{formErrors.partnumber}</p>}
//                             </div>

//                             <div className="grid gap-2">
//                               <Label htmlFor="servicetype">Service Type</Label>
//                               <select
//                                 id="servicetype"
//                                 name="servicetype"
//                                 onChange={handleInputChange}
//                                 value={rfq.servicetype}
//                                 className="px-3 py-2 border rounded-md text-sm"
//                               >
//                                 <option value="">Select Service Type</option>
//                                 <option value="quick-turn-pcbs">Quick Turn PCBs</option>
//                                 <option value="multilayer-pcbs">Multilayer PCBs</option>
//                                 <option value="high-volume-production">High Volume Production</option>
//                                 <option value="pcb-assembly">PCB Assembly</option>
//                               </select>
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
//                                           ×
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
//                     <button
//                       className="py-2 px-4 bg-gray-600 text-white rounded-md disabled:bg-blue-300 ml-[1200px] -mt-10 mb-4"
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
  quantity?: string;
  layers?: number;
  leadTime?: string;
  status?: 'Pending' | 'Approved' | 'Rejected';
  partnumber?: string;
  servicetype?: string;
  [key: string]: any;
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
    name: "",
    email: "",
    company: "",
    mobile: "",
    address: "",
    description: "",
    specification: "",
    partnumber: "",
    servicetype: "",
    quantity: ""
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
    if (!rfq.quantity) {
      newFormErrors.quantity = "Quantity is required.";
      valid = false;
    }
    if (!rfq.partnumber) {
      newFormErrors.partnumber = "Part number is required.";
      valid = false;
    }
    if (!rfq.servicetype) {
      newFormErrors.servicetype = "Service type is required.";
      valid = false;
    }

    setFormErrors(newFormErrors);
    return valid;
  };

  const fetchStoredData = async () => {
    try {
      const response = await fetch('http://192.168.0.101:3000/rfq/public');

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response from API:', errorText);
        return;
      }

      const data = await response.json();
      console.log('Stored data:', data);
    } catch (error) {
      console.error('Error fetching stored data:', error);
    }
  };

  





  const handleSubmit = async () => {
    if (!validateForm()) return;
  
    setIsSubmitting(true);
    setError(null);
    console.log("Collected Form Data:", rfq);
  
    const formData = new FormData();
    
    // Append RFQ data to FormData
    for (const [key, value] of Object.entries(rfq)) {
      formData.append(key, value);
    }
  
    // Append files to FormData
    selectedFiles.forEach((file) => {
      formData.append("files", file);
    });
  
    try {
      const rfqResponse = await fetch('http://192.168.0.101:3000/rfq/public', {
        method: 'POST',
        body: formData, // Send form data including files
      });
  
      if (!rfqResponse.ok) {
        const rfqErrorText = await rfqResponse.text();
        console.error('Error response from RFQ API:', rfqErrorText);
        setError(`Failed to submit RFQ: ${rfqErrorText || 'Unknown error'}`);
        return;
      }
  
      const rfqData = await rfqResponse.json();
      console.log('RFQ submitted successfully:', rfqData);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting RFQ:', error);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };


  



  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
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
                              <Label htmlFor="partnumber">Part Number</Label>
                              <Input id="partnumber" name="partnumber" placeholder="Enter the part number" onChange={handleInputChange} />
                              {formErrors.partnumber && <p className="text-red-500 text-xs">{formErrors.partnumber}</p>}
                            </div>

                            <div className="grid gap-2">
                              <Label htmlFor="servicetype">Service Type</Label>
                              <select
                                id="servicetype"
                                name="servicetype"
                                onChange={handleInputChange}
                                value={rfq.servicetype}
                                className="px-3 py-2 border rounded-md text-sm"
                              >
                                <option value="">Select Service Type</option>
                                <option value="quick-turn-pcbs">Quick Turn PCBs</option>
                                <option value="multilayer-pcbs">Multilayer PCBs</option>
                                <option value="high-volume-production">High Volume Production</option>
                                <option value="pcb-assembly">PCB Assembly</option>
                              </select>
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
                                          ×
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
                    <button
                      className="py-2 px-4 bg-gray-600 text-white rounded-md disabled:bg-blue-300 ml-[1200px] -mt-10 mb-4"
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


