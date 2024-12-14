'use client'

import { Phone, Mail, Cpu, Clock, Shield, CircuitBoard, Info, CheckCircle } from 'lucide-react'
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
import { Checkbox } from "@/components/ui/checkbox"

interface RFQ {
  id?: string;
  title?: string;
  name?: string;
  company?: string;
  mobile?: number;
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

interface Specification {
  name: string;
  value: string;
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
  const [rfq, setRfq] = useState<RFQ>({
    status: 'Pending',
    layers: 2,
    quantity: 1,
    name:"",
   
 
  })
  const [gerberFile, setGerberFile] = useState<File | null>(null);
  const [additionalFile, setAdditionalFile] = useState<File | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'layers' || name === 'quantity') {
      setRfq(prev => ({ ...prev, [name]: Number(value) }));
    } else {
      setRfq(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      const response = await fetch('/api/submit-rfq', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(rfq),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        setError(data.message || 'Failed to submit RFQ');
      }
    } catch (error) {
      console.error('Error submitting RFQ:', error);
      setError('An unexpected error occurred. Please try again.');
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
      
      const uploadedFile: UploadedFile = {
        name: file.name,
        size: file.size,
        type: file.type,
      };
      
      setRfq(prev => ({
        ...prev,
      
      }));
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
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="name">Name</Label>
                              <Input id="name" name="name" placeholder="Enter your name" onChange={handleInputChange} />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="email">Email</Label>
                              <Input id="email" name="email" type="email" placeholder="Enter your email" onChange={handleInputChange} />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="company">Company</Label>
                              <Input id="company" name="company" placeholder="Enter your company name" onChange={handleInputChange} />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="mobile">Mobile</Label>
                              <Input id="mobile" name="mobile" type="tel" placeholder="Enter your mobile number" onChange={handleInputChange} />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="address">Address</Label>
                              <Input id="address" name="address" placeholder="Enter your address" onChange={handleInputChange} />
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
                              <Label htmlFor="layers">Layers</Label>
                              <Input id="layers" name="layers" type="number" placeholder="Enter number of layers" onChange={handleInputChange} />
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

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4"
                      role="alert"
                    >
                      <strong className="font-bold">Error: </strong>
                      <span className="block sm:inline">{error}</span>
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <div className="flex items-center justify-center bg-black w-36 py-2 ml-auto mr-4 rounded-lg mb-[30px]">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="bg-black text-white rounded-md px-4 py-2 flex items-center justify-center"
                    >
                      {isSubmitting ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-t-2 border-white rounded-full"
                        />
                      ) : (
                        "Submit"
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center justify-center py-16"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <CheckCircle className="w-16 h-16 text-green-500" />
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="text-2xl font-bold mt-4"
                >
                  Request Submitted Successfully!
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="text-gray-600 mt-2 text-center"
                >
                  Thank you for your request. We&apos;ll get back to you shortly.
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  )
}

