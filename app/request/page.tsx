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
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [agreeToTerms, setAgreeToTerms] = useState(false)
  const [termsDialogOpen, setTermsDialogOpen] = useState(false)
  const [showAlert, setShowAlert] = useState(false)

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) {
        setFileError("File size exceeds 10MB. Please register to upload larger files.")
        setFile(null)
        setShowAlert(true)
        if (fileInputRef.current) {
          fileInputRef.current.value = ""
        }
      } else {
        setFile(selectedFile)
        setFileError("")
        setShowAlert(false)
      }
    }
  }

  const handleSubmit = () => {
    if (!agreeToTerms) {
      alert("Please agree to the terms and conditions.")
      return
    }
    // Handle form submission logic here (e.g., send data to server)
    console.log("Form submitted")
  }

  return (
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[25vh] md:h-[30vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image
          src="/about/banner.jpg"
          alt="PCB Manufacturing"
          layout="fill"
          objectFit="cover"
          quality={100}
        />
        <div className="absolute inset-0 bg-primary opacity-70">
          <motion.header
            className="container bg-primary text-primary-foreground py-4 md:py-8 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container mx-auto text-center py-2">
              <h1 className="text-2xl md:text-4xl font-bold py-2">
                Request for Quotation
              </h1>
              <p className="text-xs md:text-sm max-w-md mx-auto">
                Begin your journey towards a successful partnership. Share your
                requirements below, and we&apos;ll promptly respond with
                tailored solutions. Let&apos;s work together to achieve your goals.
              </p>
            </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex mt-2 md:mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                  <a
                    href="/about"
                    className="inline-flex items-center text-xs md:text-sm font-medium text-white hover:text-gray-200"
                  >
                    <Home className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                    Home
                  </a>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-3 h-3 md:w-4 md:h-4 text-white" />
                    <a
                      href="#"
                      className="ml-1 text-xs md:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                    >
                      Contact us
                    </a>
                  </div>
                </li>
              </ol>
            </nav>
          </motion.header>
        </div>
      </section>

      <div className="bg-gradient-to-br from-gray-50 to-gray-100">
        <section className="container py-3 md:py-6 lg:py-16 bg-background relative overflow-hidden">
          
          <div className="py-1">
            <div className="grid gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card className="w-full p-4 md:p-8 mx-auto shadow-xl">
                  <CardContent>
                    <div className="grid gap-4 md:gap-6">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between text-xs md:text-sm text-muted-foreground">
                        <div className="flex items-center mb-2 md:mb-0">
                          <Phone className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                          <span>(408) 943-8760</span>
                        </div>
                        <div className="flex items-center">
                          <Mail className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                          <a
                            href="mailto:sales@networkpcb.com"
                            className="hover:underline"
                          >
                            sales@networkpcb.com
                          </a>
                        </div>
                      </div>
                      <Separator />

                      <form className="grid gap-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" placeholder="Enter your name" />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                              id="email"
                              type="email"
                              placeholder="Enter your email"
                            />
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
                          </div>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="description">
                            Request Description
                          </Label>
                          <Textarea
                            id="description"
                            placeholder="Please provide details about your PCB manufacturing requirements"
                            rows={4}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="file-upload">
                            Upload PCB Design (Max 10MB)
                          </Label>
                          <Input
                            id="file-upload"
                            type="file"
                            onChange={handleFileChange}
                            ref={fileInputRef}
                            accept=".gerber,.gbr,.gbl,.gtl,.gbs,.gts,.gbo,.gto,.gm1,.gko,.gpt,.gpb,.ger,.zip,.rar,.7z"
                          />
                          {fileError && (
                            <p className="text-xs md:text-sm text-destructive">
                              {fileError}
                            </p>
                          )}
                          {file && (
                            <p className="text-xs md:text-sm text-muted-foreground">
                              Selected file: {file.name} (
                              {(file.size / 1024 / 1024).toFixed(2)} MB)
                            </p>
                          )}
                          <div className="flex items-center mt-2 text-xs md:text-sm text-muted-foreground">
                            <Info className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                            <p>
                              To upload files larger than 10MB, please register
                              for an account.
                            </p>
                          </div>
                        </div>

                        {/* Terms and Conditions */}
                        <div className="flex items-center space-x-2">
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
                        </div>

                        <Dialog open={termsDialogOpen} onOpenChange={setTermsDialogOpen}>
                          <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                              <DialogTitle>Terms and Conditions</DialogTitle>
                              <DialogDescription>
                                Please read and accept our terms and conditions
                                to proceed.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="max-h-[300px] overflow-y-auto">
                              <p className="text-xs md:text-sm">
                                Lorem ipsum dolor sit amet, consectetur adipiscing
                                elit. Sed do eiusmod tempor incididunt ut labore et
                                dolore magna aliqua. Ut enim ad minim veniam, quis
                                nostrud exercitation ullamco laboris nisi ut
                                aliquip ex ea commodo consequat. Duis aute irure
                                dolor in reprehenderit in voluptate velit esse
                                cillum dolore eu fugiat nulla pariatur. Excepteur
                                sint occaecat cupidatat non proident, sunt in culpa
                                qui officia deserunt mollit anim id est laborum.
                              </p>
                            </div>
                            <DialogFooter>
                              <Button
                                type="button"
                                onClick={() => setTermsDialogOpen(false)}
                              >
                                Close
                              </Button>
                              <Button
                                type="button"
                                onClick={() => {
                                  setAgreeToTerms(true)
                                  setTermsDialogOpen(false)
                                }}
                              >
                                I Agree
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </form>
                    </div>
                  </CardContent>
                  <CardFooter className="flex flex-col md:flex-row justify-between items-center">
                    <p className="text-xs md:text-sm text-muted-foreground max-w-[500px] mb-2 md:mb-0">
                      Register for exclusive benefits and the ability to upload
                      larger files.
                    </p>
                    <Link
                      href="https://newpcbnetworkui-vinsmarttechs-projects-7577a339.vercel.app/"
                      className="flex items-center text-primary hover:text-accent transition-colors duration-200 mb-2 md:mb-0"
                    >
                      <LogIn className="mr-2 h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
                      <span className="text-xs md:text-sm font-medium">Register</span>
                    </Link>
                    <div className="w-full md:w-auto flex justify-center md:justify-end">
                      <Button
                        className="rounded-full w-full md:w-auto"
                        onClick={handleSubmit}
                        disabled={!agreeToTerms}
                      >
                        Request Quote
                        <ArrowRight className="ml-2 h-3 w-3 md:h-4 md:w-4" />
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
      {showAlert && (
        <Alert className="fixed bottom-4 right-4 w-full md:w-96 z-50">
          <AlertTitle>File Size Exceeded</AlertTitle>
          <AlertDescription>
            The selected file is larger than 10MB. Please register to upload larger files.
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}