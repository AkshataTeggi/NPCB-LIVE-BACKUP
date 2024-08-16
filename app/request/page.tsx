
'use client'
 
import { Phone, Mail, ArrowRight,   Cpu, Clock, Shield, CircuitBoard, Info } from 'lucide-react'
import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@radix-ui/react-dropdown-menu'
import { Label } from '@radix-ui/react-label'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@radix-ui/react-select'
import { Switch } from '@radix-ui/react-switch'

export default function Component() {
  const [isRegistering, setIsRegistering] = useState(true)
  const [file, setFile] = useState<any>(null)
  const [fileError, setFileError] = useState('')
  const fileInputRef:any = useRef(null)

  const handleFileChange = (event:any) => {
    const selectedFile = event.target.files[0]
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) {
        setFileError('File size exceeds 10MB. Please register to upload larger files.')
        setFile(null)
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
      } else {
        setFile(selectedFile)
        setFileError('')
      }
    }
  }

  return (
    <div className="min-h-screen  mt-14 bg-gradient-to-b from-background to-secondary/10">
      <div className="container mx-auto px-4 py-8">
         

        <div className="grid md:grid-cols-1 gap-8 mb-12">
          
         
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="w-1/2 shadow-lg">
              <CardHeader>
                <CardTitle>Request a Quote</CardTitle>
                <CardDescription>Fill out the form below or register for more benefits</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2" />
                      <span>(408) 943-8760</span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-2" />
                      <a href="mailto:sales@networkpcb.com" className="hover:underline">
                        sales@networkpcb.com
                      </a>
                    </div>
                  </div>
                  <Separator />
                  
                  <form className="grid gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4"> {/* Added grid for side-by-side layout */}
                      <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" placeholder="Enter your name" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="Enter  
 your email" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="company">Company</Label>  

                        <Input id="company" placeholder="Enter your company name" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" type="tel" placeholder="Enter your phone number" />
                      </div>
                    </div>
                       <div className="grid gap-2">
             <Label htmlFor="description">Request Description</Label>
             <Textarea
              id="description"
              placeholder="Please provide details about your PCB manufacturing requirements"
              rows={4}
             />
            </div>
            <div className="grid gap-2">
             <Label htmlFor="file-upload">Upload PCB Design (Max 10MB)</Label>
             <Input
              id="file-upload"
              type="file"
              onChange={handleFileChange}
              ref={fileInputRef}
              accept=".gerber,.gbr,.gbl,.gtl,.gbs,.gts,.gbo,.gto,.gm1,.gko,.gpt,.gpb,.ger,.zip,.rar,.7z"
             />
             {fileError && (
              <p className="text-sm text-destructive">{fileError}</p>
             )}
             {file && (
              <p className="text-sm text-muted-foreground">
               Selected file: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
              </p>
             )}
             <div className="flex items-center mt-2 text-sm text-muted-foreground">
              <Info className="h-4 w-4 mr-2" />
              <p>To upload files larger than 10MB, please register for an account.</p>
             </div>
            </div>
         
          
         </form>
        </div>
       </CardContent>
              <CardFooter className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground max-w-[500px]">
               
                    Register for exclusive benefits and the ability to upload larger files. 
                   
                </p>
                <Button className="ml-auto">
                   Request Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>

       
      </div>
    </div>
  )
}