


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
//   quantity?: string;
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
//     name: "",
//     email: "",
//     company: "",
//     mobile: "",
//     address: "",
//     description: "",
//     specification: "",
//     partnumber: "",  
//     servicetype: "" ,
//     quantity:""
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
//     if (!rfq.project) {
//       newFormErrors.project = "Project name is required.";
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
//     // Validate the form before submitting
//     if (!validateForm()) return;

//     // Indicate that submission is in progress
//     setIsSubmitting(true);
//     setError(null);
//     console.log("Collected Form Data:", rfq);

//     // Prepare form data for the upload API
//     const formData = new FormData();
//     if (gerberFile) {
//       formData.append('file', gerberFile);  // Use a unique key for Gerber file
//     }
//     if (additionalFile) {
//       formData.append('file', additionalFile);  // Use a unique key for Additional file
//     }

//     try {
//       // First, upload files to the upload API
//       const uploadResponse = await fetch('http://35.166.254.199:3000/upload', {
//         method: 'POST',
//         body: formData,  // Send the form data (multipart/form-data)
//       });

//       // Check if the file upload was successful
//       if (!uploadResponse.ok) {
//         const uploadErrorText = await uploadResponse.text();
//         console.error('Error uploading files:', uploadErrorText);
//         setError('Failed to upload files');
//         return;
//       }

//       // Parse the response from the upload API (you can log it if needed)
//       const uploadData = await uploadResponse.json().catch(() => null);
//       if (uploadData) {
//         console.log('Files uploaded successfully:', uploadData);
//       } else {
//         console.error('Failed to parse upload response as JSON');
//         setError('Failed to upload files');
//         return;
//       }

//       // Prepare file metadata for RFQ submission
//       const filesData = {
//         gerber: gerberFile ? {
//           name: gerberFile.name,
//           size: gerberFile.size,
//           type: gerberFile.type,
//         } : null,
//         additional: additionalFile ? {
//           name: additionalFile.name,
//           size: additionalFile.size,
//           type: additionalFile.type,
//         } : null,
//       };

//       console.log("Uploaded Files:", filesData);

//       // Submit RFQ data to the rfq/public API
//       const rfqResponse = await fetch('http://35.166.254.199:3000/rfq/public', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ ...rfq, files: filesData }),
//       });

//       // Check if the RFQ submission is successful
//       if (!rfqResponse.ok) {
//         const rfqErrorText = await rfqResponse.text();
//         console.error('Error response from RFQ API:', rfqErrorText);
//         setError('Failed to submit RFQ');
//         return;
//       }

//       // Parse the response from the RFQ API
//       const rfqData = await rfqResponse.json();
//       console.log('RFQ submitted successfully:', rfqData);

//       // Optionally, update UI to indicate that the RFQ was successfully submitted
//       setIsSubmitted(true);
//     } catch (error) {
//       // Catch any errors during the entire submission process
//       console.error('Error submitting RFQ:', error);
//       setError('An unexpected error occurred. Please try again.');
//     } finally {
//       // Reset the submitting state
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
//                               <Label htmlFor="project">Project Name</Label>
//                               <Input id="project" name="project" placeholder="Enter Project Name" onChange={handleInputChange} />
//                               {formErrors.project && <p className="text-red-500 text-xs">{formErrors.project}</p>}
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


//                           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             <div className="grid gap-2">
//                               <Label htmlFor="quantity">Quantity</Label>
//                               <Input id="quantity" name="quantity" type="number" placeholder="Enter quantity" onChange={handleInputChange} />
//                               {formErrors.quantity && <p className="text-red-500 text-xs">{formErrors.quantity}</p>}
//                             </div>
//                             <div className="grid gap-2">
//                               <Label htmlFor="partnumber">Part Number</Label>
//                               <Input id="partnumber" name="partnumber" placeholder="Enter Part Number" onChange={handleInputChange} />
//                               {formErrors.partnumber && <p className="text-red-500 text-xs">{formErrors.partnumber}</p>}
//                             </div>
//                             <div className="grid gap-2">
//                               <Label htmlFor="servicetype">Service Types</Label>
//                               <select
//                                 id="servicetype"
//                                 name="servicetype"
//                                 onChange={handleInputChange}
//                                 className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-black focus:border-primary sm:text-sm"
//                               >
//                                 <option value="">Select Service Type</option> 
// <option value="quick-turn-pcbs">Quick Turn PCBs</option>
// <option value="multilayer-pcbs">Multilayer PCBs</option>
// <option value="high-volume-production">High Volume Production</option>
// <option value="pcb-assembly">PCB Assembly</option>
//                               </select>
//                               {formErrors.servicetype && <p className="text-red-500 text-xs">{formErrors.servicetype}</p>}
//                             </div>
//                           </div>



//                           <div className="grid grid-cols-1  gap-6 mt-4">
//                             <div className="grid gap-2">
//                               <Label htmlFor="description">Description</Label>
//                               <Textarea
//                                 id="description"
//                                 name="description"
//                                 placeholder="Please provide a description of your request"
//                                 rows={4}
//                                 onChange={handleInputChange}
//                                 className='w-full h-32'
//                               />
//                             </div>
//                           </div>






//                         </div>
//                       </CardContent>
//                     </Card>
//                   </motion.div>



//                   <motion.div
//                     initial={{ opacity: 0, x: 20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ duration: 0.5, delay: 0.8 }}
//                   >
//                     <Card className="w-full p-4 md:p-8 mx-auto">
//                       <CardContent>
//                         <div className="grid gap-4">
//                           <div className="flex gap-4 mt-4">
//                             <div className="flex-1">
//                               <Label htmlFor="gerber-upload">Upload files</Label>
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
//       const response = await fetch('http://35.166.254.199:3000/rfq/public');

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
//       const rfqResponse = await fetch('http://35.166.254.199:3000/rfq/public', {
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
//                           <div className="flex flex-col md:flex-row md:items-center md:justify-between text-xs md:text-sm text-muted-foreground">
//                           </div>
//                           <Separator />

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

//                           <div className="flex justify-end mt-4">
//                             <button
//                               className="py-2 px-4 bg-blue-600 text-white rounded-md disabled:bg-blue-300"
//                               onClick={handleSubmit}
//                               disabled={isSubmitting}
//                             >
//                               {isSubmitting ? 'Submitting...' : 'Submit RFQ'}
//                             </button>
//                           </div>
//                         </div>
//                       </CardContent>
//                     </Card>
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
      const response = await fetch('http://35.166.254.199:3000/rfq/public');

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

    try {
      const rfqResponse = await fetch('http://35.166.254.199:3000/rfq/public', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(rfq),
      });

      if (!rfqResponse.ok) {
        const rfqErrorText = await rfqResponse.text();
        console.error('Error response from RFQ API:', rfqErrorText);
        setError('Failed to submit RFQ');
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
