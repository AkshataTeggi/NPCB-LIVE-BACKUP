'use client'

import {
  Phone,
  Mail,
  ArrowRight,
  Cpu,
  Clock,
  Shield,
  CircuitBoard,
  Info,
  ChevronRight,
  Home,
  LogIn,
} from "lucide-react"
import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import Link from "next/link"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function Component() {
  const [isRegistering, setIsRegistering] = useState(true)
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState("")
  const [agreeToTerms, setAgreeToTerms] = useState(false)
  const [termsDialogOpen, setTermsDialogOpen] = useState(false)
  const [showAlert, setShowAlert] = useState(false)
  const [selectedService, setSelectedService] = useState("")
  const [formErrors, setFormErrors] = useState<any>({})

  const serviceTypes = [
    {
      icon: Cpu,
      title: "PCB Design",
      description: "High-quality PCB design tailored to your requirements.",
    },
    {
      icon: CircuitBoard,
      title: "PCB Manufacturing",
      description: "State-of-the-art manufacturing for reliable performance.",
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Rigorous testing to ensure top-notch quality.",
    },
    {
      icon: Clock,
      title: "Fast Prototyping",
      description: "Quick turnaround for your prototype needs.",
    },
  ]

  const validateForm = () => {
    const errors: any = {}
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phonePattern = /^[0-9]{10}$/;

    // Validate Name
    const name = document.getElementById("name") as HTMLInputElement
    if (!name || !name.value) {
      errors.name = "This field is required."
    }

    // Validate Email
    const email = document.getElementById("email") as HTMLInputElement
    if (!email || !email.value) {
      errors.email = "This field is required."
    } else if (!emailPattern.test(email.value)) {
      errors.email = "Please enter a valid email address."
    }

    // Validate Phone
    const phone = document.getElementById("phone") as HTMLInputElement
    if (!phone || !phone.value) {
      errors.phone = "This field is required."
    } else if (!phonePattern.test(phone.value)) {
      errors.phone = "Phone number must be 10 digits."
    }

    // Validate Service Selection
    if (!selectedService) {
      errors.selectedService = "Please select a service type."
    }

    // Validate File Upload
    if (!file) {
      errors.file = "Please upload a file."
    }

    // Validate Terms Acceptance
    if (!agreeToTerms) {
      errors.terms = "You must agree to the terms and conditions."
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  // State for Gerber File
const [gerberFile, setGerberFile] = useState<File | null>(null);
const [gerberFileError, setGerberFileError] = useState<string>("");

// State for Additional File
const [additionalFile, setAdditionalFile] = useState<File | null>(null);
const [additionalFileError, setAdditionalFileError] = useState<string>("");

const handleGerberFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  const selectedFile = event.target.files?.[0];
  if (selectedFile) {
    if (selectedFile.size > 50 * 1024 * 1024) {
      setGerberFileError("File size exceeds 50MB. Please register to upload larger files.");
      setGerberFile(null);
    } else {
      setGerberFile(selectedFile);
      setGerberFileError("");
    }
  }
};

const handleAdditionalFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  const selectedFile = event.target.files?.[0];
  if (selectedFile) {
    if (selectedFile.size > 50 * 1024 * 1024) {
      setAdditionalFileError("File size exceeds 50MB. Please register to upload larger files.");
      setAdditionalFile(null);
    } else {
      setAdditionalFile(selectedFile);
      setAdditionalFileError("");
    }
  }
};


  const handleSubmit = () => {
    if (validateForm()) {
      console.log("Form submitted")
    }
  }

  return (
    <div className="min-h-screen mt-16 ">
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

          <div className="py-1 ">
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
                          <Label htmlFor="name">Name</Label>
                          <Input id="name" placeholder="Enter your name" />
                          {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                          />
                          {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="company">Company</Label>
                          <Input
                            id="company"
                            placeholder="Enter your company name"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="Enter your phone number"
                          />
                          {formErrors.phone && <p className="text-red-500 text-xs">{formErrors.phone}</p>}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card className="w-full p-4 md:p-8 mx-auto ">
                  <CardContent>
                    <div className="grid gap-6">
                      <div className="grid gap-2">
                        <Label htmlFor="service-type">Service Type</Label>
                        <select
                          id="service-type"
                          className="border border-gray-300 rounded-lg p-2 text-sm focus:ring focus:ring-primary"
                          value={selectedService}
                          onChange={(e) => setSelectedService(e.target.value)}
                        >
                          <option value="" disabled>
                            -- Select a Service --
                          </option>
                          {serviceTypes.map((service, index) => (
                            <option key={index} value={service.title}>
                              {service.title}
                            </option>
                          ))}
                        </select>
                        {formErrors.selectedService && <p className="text-red-500 text-xs">{formErrors.selectedService}</p>}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                        <div className="grid gap-2">
                          <Label htmlFor="specifications">Specifications</Label>
                          <Textarea
                            id="specifications"
                            placeholder="Please provide details about your PCB manufacturing requirements"
                            rows={4}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="requirements-description">Requirements Description</Label>
                          <Textarea
                            id="requirements-description"
                            placeholder="Please provide details about your PCB manufacturing requirements"
                            rows={4}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card className="w-full p-4 md:p-8 mx-auto ">
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="mb-4">
                        <h3 className="text-sm font-semibold">Upload PCB Design (Max 10MB)</h3>
                      </div>

                      <div className="flex gap-4 mt-4">
                        <div className="flex-1">
                        <Label htmlFor="gerber-upload">Gerber Files</Label>
                          <Input
                            id="gerber-upload"
                            type="file"
                            onChange={handleGerberFileChange}
                            accept=".gerber,.gbr,.gbl,.gtl,.gbs,.gts,.gbo,.gto,.gm1,.gko,.gpt,.gpb,.ger,.zip,.rar,.7z"
                            className="hidden"
                          />
                          <div className="flex items-center gap-2">
                            {/* Custom File Upload Button */}
                            <label
                              htmlFor="gerber-upload"
                              className="w-32 py-1 text-gray-700 bg-gray-300 rounded-md text-center cursor-pointer hover:bg-gray-400 hover:text-white"
                            >
                              Choose File
                            </label>

                            {/* Hidden File Input */}
                            <input
                              id="gerber-upload"
                              type="file"
                              onChange={handleGerberFileChange}
                              accept=".gerber,.gbr,.gbl,.gtl,.gbs,.gts,.gbo,.gto,.gm1,.gko,.gpt,.gpb,.ger,.zip,.rar,.7z"
                              className="hidden"
                            />

                            {/* Placeholder for File Name */}
                            <span className="text-sm text-muted-foreground border border-gray-200 py-1 w-64">
                              {gerberFile ? gerberFile.name : "No file chosen"}
                            </span>
                          </div>
                          {fileError && (
                            <p className="text-xs md:text-sm text-destructive">{fileError}</p>
                          )}
                          {gerberFile && (
                            <p className="text-xs md:text-sm text-muted-foreground">
                              Selected file: {gerberFile.name} ({(gerberFile.size / 1024 / 1024).toFixed(2)} MB)
                            </p>
                          )}
                          <div className="flex items-center mt-2 text-xs md:text-sm text-muted-foreground">
                            <Info className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                            <p>To upload files larger than 50MB, please register for an account.</p>
                          </div>
                          {formErrors.file && <p className="text-red-500 text-xs">{formErrors.file}</p>}

                          </div>



                          {/* {Additinal files} */}
                          <div className="flex-1">
                        <Label htmlFor="Additional-upload">Additional Files</Label>
                          <Input
                            id="Additional-upload"
                            type="file"
                            onChange={handleAdditionalFileChange}
                            accept=".Additional,.gbr,.gbl,.gtl,.gbs,.gts,.gbo,.gto,.gm1,.gko,.gpt,.gpb,.ger,.zip,.rar,.7z"
                            className="hidden"
                          />
                          <div className="flex items-center gap-2">
                            {/* Custom File Upload Button */}
                            <label
                              htmlFor="Additional-upload"
                              className="w-32 py-1 text-gray-700 bg-gray-300 rounded-md text-center cursor-pointer hover:bg-gray-400 hover:text-white"
                            >
                              Choose File
                            </label>

                            {/* Hidden File Input */}
                            <input
                              id="Additional-upload"
                              type="file"
                              onChange={handleAdditionalFileChange}
                              accept=".Additional,.gbr,.gbl,.gtl,.gbs,.gts,.gbo,.gto,.gm1,.gko,.gpt,.gpb,.ger,.zip,.rar,.7z"
                              className="hidden"
                            />

                            {/* Placeholder for File Name */}
                            <span className="text-sm text-muted-foreground border border-gray-200 py-1 w-64">
                              {additionalFile ? additionalFile.name : "No file chosen"}
                            </span>
                          </div>
                          {fileError && (
                            <p className="text-xs md:text-sm text-destructive">{fileError}</p>
                          )}
                          {additionalFile && (
                            <p className="text-xs md:text-sm text-muted-foreground">
                              Selected file: {additionalFile.name} ({(additionalFile.size / 1024 / 1024).toFixed(2)} MB)
                            </p>
                          )}
                          <div className="flex items-center mt-2 text-xs md:text-sm text-muted-foreground">
                            <Info className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                            <p>To upload files larger than 50MB, please register for an account.</p>
                          </div>


                          {formErrors.file && <p className="text-red-500 text-xs">{formErrors.file}</p>}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Terms and Conditions */}
              <div className="flex items-center space-x-2 mt-4 ml-2">
                <Checkbox
                  id="terms"
                  checked={agreeToTerms}
                  onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
                />
                <Label htmlFor="terms" className="text-xs md:text-sm">
                  I agree to the{" "}
                  <span
                    className="text-primary underline cursor-pointer"
                    onClick={() => setTermsDialogOpen(true)}
                  >
                    Terms and Conditions
                  </span>
                </Label>
                {formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}
              </div>

              {/* Submit Button */}
              <div className="flex items-center justify-center bg-black w-36 py-2 ml-auto mr-4 rounded-lg mb-[30px]">
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={Object.keys(formErrors).length > 0}
                  className="bg-black text-white rounded-md px-4 "
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}



// {formErrors.file && <p className="text-red-500 text-xs">{formErrors.file}</p>}
