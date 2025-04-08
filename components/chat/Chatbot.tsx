// 'use client'

// import { useState, useEffect, useRef } from 'react'
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
// import { X, Send, Loader2, ExternalLink, Mail, MessageSquare, Upload, Download } from "lucide-react"
// import { motion, AnimatePresence } from "framer-motion"
// import Cookies from 'js-cookie'

// interface ChatbotProps {
//   isOpen: boolean
//   onClose: () => void
// }

// const validateFullName = (name: string) => {
//   return name.trim().split(' ').length >= 2
// }

// const validateEmail = (email: string) => {
//   const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
//   return re.test(email)
// }

// const validateMobile = (mobile: string) => {
//   const re = /^\+[1-9]\d{1,14}$/
//   return re.test(mobile)
// }

// const menuOptions = [
//   { id: '1', label: 'Contact Details' },
//   { id: '2', label: 'Services' },
//   { id: '3', label: 'Capability' },
//   { id: '4', label: 'Lead Time' },
//   { id: '5', label: 'Request a Quotation' },
//   { id: '6', label: 'Our Products' },
//   { id: '7', label: 'Download Company Information' },
// ]

// const productOptions = [
//   { id: 'bib', label: 'BIB (BURN IN BOARD)' },
//   { id: 'probe', label: 'PCB PROBE CARD' },
// ]

// const productDetails = {
//   bib: `BIB (BURN IN BOARD)
// Advanced Printed Circuit Board for reliability testing of ASICs

// Our Burn-in Boards (BIB) are market-leading solutions for ASIC reliability testing. Designed to function as a jig in the Burn-in process, these boards accommodate tested ASICs and are engineered to withstand high temperatures during rigorous testing procedures.`,
//   probe: `PCB PROBE CARD
// High-performance interface for semiconductor wafer testing

// Our PCB Probe Cards are designed to provide an electrical path between the test system and the circuits on the wafer, enabling testing and validation at the wafer level before dicing and packaging. We offer a range of high-performance probe cards to help lower production costs and improve productivity, including both standard and custom designs for special applications.`,
// }

// const quoteOptions = [
//   { id: 'form', label: 'Fill out online form', icon: ExternalLink },
//   { id: 'email', label: 'Send quote request via email', icon: Mail },
//   { id: 'chat', label: 'Continue with chat process', icon: MessageSquare },
// ]

// export default function Chatbot({ isOpen, onClose }: ChatbotProps) {
//   const [messages, setMessages] = useState<{ role: 'user' | 'bot'; content: string; isMenu?: boolean; isProductMenu?: boolean; isQuoteMenu?: boolean }[]>([
//     { role: 'bot', content: "Welcome to Network PCB! I'm your virtual assistant, here to help you with all your PCB needs. How can I assist you today?" },
//     { role: 'bot', content: "To get started, may I know your full name, please?" }
//   ])
//   const [input, setInput] = useState('')
//   const [stage, setStage] = useState('greeting')
//   const [userInfo, setUserInfo] = useState({
//     fullName: '',
//     email: '',
//     mobile: '',
//     company: '',
//   })
//   const [isTyping, setIsTyping] = useState(false)
//   const [file, setFile] = useState<File | null>(null)
//   const messagesEndRef = useRef<HTMLDivElement>(null)
//   const fileInputRef = useRef<HTMLInputElement>(null)
//   const chatContentRef = useRef<HTMLDivElement>(null)
//   const [viewportHeight, setViewportHeight] = useState(0)
//   const [keyboardHeight, setKeyboardHeight] = useState(0)

//   useEffect(() => {
//     const updateViewportHeight = () => {
//       setViewportHeight(window.innerHeight)
//     }

//     updateViewportHeight()
//     window.addEventListener('resize', updateViewportHeight)

//     // Detect keyboard open/close
//     const detectKeyboard = () => {
//       const newKeyboardHeight = Math.max(0, window.innerHeight - window.visualViewport!.height)
//       setKeyboardHeight(newKeyboardHeight)
//     }

//     window.visualViewport?.addEventListener('resize', detectKeyboard)

//     return () => {
//       window.removeEventListener('resize', updateViewportHeight)
//       window.visualViewport?.removeEventListener('resize', detectKeyboard)
//     }
//   }, [])

//   useEffect(() => {
//     if (isOpen) {
//       const savedMessages = localStorage.getItem('chatHistory')
//       const savedStage = localStorage.getItem('chatStage')
//       const savedUserInfo = localStorage.getItem('userInfo')
//       const cookieMessages = Cookies.get('chatHistory')

//       if (savedMessages) {
//         setMessages(JSON.parse(savedMessages))
//       } else if (cookieMessages) {
//         setMessages(JSON.parse(cookieMessages))
//       }

//       if (savedStage) {
//         setStage(savedStage)
//       }

//       if (savedUserInfo) {
//         setUserInfo(JSON.parse(savedUserInfo))
//       }
//     }
//   }, [isOpen])

//   useEffect(() => {
//     localStorage.setItem('chatHistory', JSON.stringify(messages))
//     localStorage.setItem('chatStage', stage)
//     localStorage.setItem('userInfo', JSON.stringify(userInfo))
//     Cookies.set('chatHistory', JSON.stringify(messages), { expires: 1 }) // Expires in 1 day
//     scrollToBottom()
//   }, [messages, stage, userInfo])

//   useEffect(() => {
//     if (isTyping) {
//       scrollToBottom()
//     }
//   }, [isTyping])

//   const scrollToBottom = () => {
//     if (chatContentRef.current) {
//       chatContentRef.current.scrollTop = chatContentRef.current.scrollHeight
//     }
//   }

//   const handleMenuOptionClick = (optionId: string) => {
//     setInput(optionId)
//     handleSubmit(null as any, optionId)
//   }

//   const showMenu = () => {
//     setMessages(prev => [...prev, { role: 'bot', content: 'Here are the available options:', isMenu: true }])
//   }

//   const showProductMenu = () => {
//     setMessages(prev => [...prev, { role: 'bot', content: 'Here are our product offerings:', isProductMenu: true }])
//   }

//   const showQuoteMenu = () => {
//     setMessages(prev => [...prev, { role: 'bot', content: 'How would you like to proceed with your quote request?', isQuoteMenu: true }])
//   }

//   const handleQuoteOption = (optionId: string) => {
//     switch (optionId) {
//       case 'form':
//         window.open('/request', '_blank')
//         setMessages(prev => [...prev, { role: 'bot', content: "I've opened our online quotation form in a new tab for you. Please fill it out at your convenience." }])
//         break
//       case 'email':
//         window.location.href = 'mailto:info@networkpcb.com?subject=Quote Request'
//         setMessages(prev => [...prev, { role: 'bot', content: "I've initiated an email to our quotes team. Please complete the email with your requirements and send it when you're ready." }])
//         break
//       case 'chat':
//         setMessages(prev => [...prev, { role: 'bot', content: "Great, let's continue with the chat process. What product or service are you interested in getting a quote for?" }])
//         setStage('quote-product')
//         break
//     }
//   }

//   const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selectedFile = e.target.files?.[0]
//     if (selectedFile) {
//       if (selectedFile.size <= 10 * 1024 * 1024) { // 10 MB limit
//         setFile(selectedFile)
//         setMessages(prev => [...prev, { role: 'user', content: `File uploaded: ${selectedFile.name}` }])
//         setMessages(prev => [...prev, { role: 'bot', content: "Thank you for uploading the file. Is there anything else you'd like to add to your quote request?" }])
//       } else {
//         setMessages(prev => [...prev, { role: 'bot', content: "I'm sorry, but the file size exceeds our 10 MB limit. Please try uploading a smaller file." }])
//       }
//     }
//   }

//   const getInputPlaceholder = () => {
//     switch (stage) {
//       case 'greeting':
//         return "Enter your full name..."
//       case 'email':
//         return "Enter your email address..."
//       case 'mobile':
//         return "Enter your mobile number (with country code)..."
//       case 'company':
//         return "Enter your company name..."
//       case 'chat':
//         return "Type your message or 'menu' for options..."
//       case 'quote-product':
//         return "Enter the product or service name..."
//       case 'quote-quantity':
//         return "Enter the quantity..."
//       case 'quote-leadtime':
//         return "Enter your required lead time..."
//       case 'quote-upload':
//         return "Type 'skip' or upload a file..."
//       case 'quote-description':
//         return "Enter additional details for your quote..."
//       default:
//         return "Type your message..."
//     }
//   }

//   const handleSubmit = async (e: React.FormEvent | null, autoSubmitInput?: string) => {
//     e?.preventDefault()
//     const submittedInput = autoSubmitInput || input
//     if (!submittedInput.trim() && !file) return

//     const userMessage = { role: 'user' as const, content: submittedInput }
//     setMessages(prev => [...prev, userMessage])
//     setInput('')
//     setIsTyping(true)

//     await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

//     let botResponse = ''

//     if (submittedInput.toLowerCase() === 'menu' || submittedInput.toLowerCase() === 'options') {
//       showMenu()
//       setIsTyping(false)
//       return
//     }

//     switch (stage) {
//       case 'greeting':
//         if (validateFullName(submittedInput)) {
//           setUserInfo(prev => ({ ...prev, fullName: submittedInput }))
//           botResponse = `Nice to meet you, ${submittedInput}! Could you please provide your email address?`
//           setStage('email')
//         } else {
//           botResponse = "I'm sorry, could you please provide your full name (first and last name)?"
//         }
//         break
//       case 'email':
//         if (validateEmail(submittedInput)) {
//           setUserInfo(prev => ({ ...prev, email: submittedInput }))
//           botResponse = "Great! Now, may I have your mobile number, please? Please include the country code (e.g., +1 for USA)."
//           setStage('mobile')
//         } else {
//           botResponse = "I'm sorry, that doesn't seem to be a valid email address. Could you please try again?"
//         }
//         break
//       case 'mobile':
//         if (validateMobile(submittedInput)) {
//           setUserInfo(prev => ({ ...prev, mobile: submittedInput }))
//           botResponse = "Thank you! Lastly, what's the name of your company?"
//           setStage('company')
//         } else {
//           if (submittedInput.startsWith('+')) {
//             botResponse = "I'm sorry, that doesn't seem to be a valid mobile number. Please make sure you've entered the digits correctly and try again."
//           } else {
//             botResponse = "It looks like you might have forgotten to include the country code. Please add it at the beginning of your number (e.g., +1 for USA) and try again."
//           }
//         }
//         break
//       case 'company':
//         setUserInfo(prev => ({ ...prev, company: submittedInput }))
//         botResponse = `Thank you for providing your information, ${userInfo.fullName}. How can I assist you today? You can type 'menu' or 'options' to see available options.`
//         setStage('chat')
//         break
//       case 'chat':
//         switch (submittedInput) {
//           case '1':
//             botResponse = "You can reach us at sales@networkpcb.com or call us at (408) 943-8760."
//             break
//           case '2':
//             botResponse = "We offer a wide range of PCB manufacturing services including prototyping, mass production, and assembly."
//             break
//           case '3':
//             botResponse = "We can manufacture PCBs with up to 16 layers and offer various surface finishes and special materials."
//             break
//           case '4':
//             botResponse = "Our standard lead times are: Up to 6 layers: 1 day, Up to 10 layers: 2 days, Up to 16 layers: 3 days."
//             break
//           case '5':
//             showQuoteMenu()
//             setIsTyping(false)
//             return
//           case '6':
//             botResponse = "Here are our product offerings. Please select a product to learn more:"
//             showProductMenu()
//             setIsTyping(false)
//             return
//           case '7':
//             botResponse = "You can download our company information PDF by clicking this link: <a href='/download/broucher.pdf' target='_blank' class='text-primary hover:underline'>Download Company Information</a>"
//             break
//           case 'bib':
//           case 'probe':
//             botResponse = productDetails[submittedInput as keyof typeof productDetails]
//             break
//           case 'form':
//           case 'email':
//           case 'chat':
//             handleQuoteOption(submittedInput)
//             setIsTyping(false)
//             return
//           default:
//             try {
//               const response = await fetch('/api/chatbot', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ question: submittedInput }),
//               })

//               if (!response.ok) {
//                 throw new Error('Failed to get response')
//               }

//               const data = await response.json()
//               botResponse = data.answer
//             } catch (error) {
//               console.error('Error:', error)
//               botResponse = 'Sorry, I encountered an error. Please try again.'
//             }
//         }
//         break
//       case 'quote-product':
//         botResponse = `Thank you. For the ${submittedInput}, what quantity are you looking for?`
//         setStage('quote-quantity')
//         break
//       case 'quote-quantity':
//         botResponse = "Got it. What's your required lead time?"
//         setStage('quote-leadtime')
//         break
//       case 'quote-leadtime':
//         botResponse = "Alright. Now, you can upload any relevant files (up to 10 MB) for your quote. If you don't have any files to upload, just type 'skip'."
//         setStage('quote-upload')
//         break
//       case 'quote-upload':
//         if (submittedInput.toLowerCase() === 'skip') {
//           botResponse = "No problem. Lastly, please provide any additional description or requirements for your quote."
//           setStage('quote-description')
//         } else {
//           botResponse = "I'm sorry, I didn't understand that. Please either upload a file using the upload button or type 'skip' to continue."
//         }
//         break
//       case 'quote-description':
//         botResponse = "Thank you for providing all the details. I'll forward this information to our sales team, and they will get back to you with a quote as soon as possible. Is there anything else I can help you with?"
//         setStage('chat')
//         break
//     }

//     setMessages(prev => [...prev, { role: 'bot', content: botResponse }])
//     setIsTyping(false)
//   }

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <motion.div
//           initial={{ x: "100%" }}
//           animate={{ x: 0 }}
//           exit={{ x: "100%" }}
//           transition={{ type: "spring", stiffness: 300, damping: 30 }}
//           className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-background shadow-lg z-[9999]"
//           style={{ height: `${viewportHeight}px` }}
//         >
//           <Card className="h-full flex flex-col">
//             <CardHeader className="flex flex-row items-center justify-between bg-primary text-primary-foreground h-14 flex-shrink-0">
//               <div className="flex items-center space-x-1">
//                 <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
//                 <CardTitle className="text-md">Network PCB Chatbot</CardTitle>
//               </div>
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 onClick={onClose}
//                 className="text-primary-foreground"
//               >
//                 <X className="h-4 w-4" />
//               </Button>
//             </CardHeader>
//             <CardContent 
//               ref={chatContentRef} 
//               className="flex-grow overflow-y-auto p-4"
//               style={{ 
//                 height: `calc(100% - ${keyboardHeight + 110}px)`,
//                 overflowY: 'auto',
//                 WebkitOverflowScrolling: 'touch'
//               }}
//             >
//               {messages.map((message, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.3 }}
//                   className={`mb-4 ${message.role === 'user' ? 'text-right' : 'text-left'}`}
//                 >
//                   {message.isMenu ? (
//                     <div className="space-y-2">
//                       {menuOptions.map((option) => (
//                         <Button
//                           key={option.id}
//                           onClick={() => handleMenuOptionClick(option.id)}
//                           className="w-full justify-start text-left"
//                           variant="outline"
//                         >
//                           {option.id}. {option.label}
//                         </Button>
//                       ))}
//                     </div>
//                   ) : message.isProductMenu ? (
//                     <div className="space-y-2">
//                       {productOptions.map((option) => (
//                         <Button
//                           key={option.id}
//                           onClick={() => handleMenuOptionClick(option.id)}
//                           className="w-full justify-start text-left"
//                           variant="outline"
//                         >
//                           {option.label}
//                         </Button>
//                       ))}
//                     </div>
//                   ) : message.isQuoteMenu ? (
//                     <div className="space-y-2">
//                       {quoteOptions.map((option) => (
//                         <Button
//                           key={option.id}
//                           onClick={() => handleQuoteOption(option.id)}
//                           className="w-full justify-start text-left"
//                           variant="outline"
//                         >
//                           <option.icon className="w-4 h-4 mr-2" />
//                           {option.label}
//                         </Button>
//                       ))}
//                     </div>
//                   ) : (
//                     <span 
//                       className={`inline-block p-2 rounded-lg text-sm ${
//                         message.role === 'user' ? 'bg-green-200  ' : 'bg-green-50'
//                       }`}
//                       dangerouslySetInnerHTML={{ __html: message.content }}
//                     />
//                   )}
//                 </motion.div>
//               ))}
//               {isTyping && (
//                 <motion.div
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className="flex items-center space-x-2 text-muted-foreground"
//                 >
//                   <Loader2 className="w-4 h-4 animate-spin" />
//                   <span>Typing...</span>
//                 </motion.div>
//               )}
//               <div ref={messagesEndRef} />
//             </CardContent>
//             <CardFooter className="flex-shrink-0 p-4">
//               <form onSubmit={(e) => handleSubmit(e)} className="flex w-full gap-2">
//                 <Input
//                   type="text"
//                   placeholder={getInputPlaceholder()}
//                   value={input}
//                   onChange={(e) => setInput(e.target.value)}
//                   className="flex-grow"
//                 />
//                 {stage === 'quote-upload' && (
//                   <Button
//                     type="button"
//                     size="icon"
//                     onClick={() => fileInputRef.current?.click()}
//                   >
//                     <Upload className="h-4 w-4" />
//                   </Button>
//                 )}
//                 <input
//                   type="file"
//                   ref={fileInputRef}
//                   onChange={handleFileUpload}
//                   style={{ display: 'none' }}
//                   accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.csv"
//                 />
//                 <Button type="submit" size="icon">
//                   <Send className="h-4 w-4" />
//                 </Button>
//               </form>
//             </CardFooter>
//           </Card>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   )
// }