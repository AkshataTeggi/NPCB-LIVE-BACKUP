// 'use client'

// import { useState, useEffect } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { MessageCircle, ChevronRight } from 'lucide-react'
// import { Button } from "@/components/ui/button"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// interface AnimatedChatButtonProps {
//   onClick: () => void
// }

// export default function  ChatButton({ onClick }: AnimatedChatButtonProps) {
//   const [isVisible, setIsVisible] = useState(false)
//   const [currentState, setCurrentState] = useState(0)

//   useEffect(() => {
//     const timer = setTimeout(() => setIsVisible(true), 500)
//     return () => clearTimeout(timer)
//   }, [])

//   useEffect(() => {
//     if (isVisible) {
//       const interval = setInterval(() => {
//         setCurrentState((prevState) => (prevState + 1) % 3)
//       }, 3000)
//       return () => clearInterval(interval)
//     }
//   }, [isVisible])

//   const buttonVariants = {
//     initial: { scale: 1 },
//     hover: { scale: 1.05 },
//     tap: { scale: 0.95 },
//   }

//   const contentVariants = {
//     enter: (i: number) => ({
//       x: i === 0 ? 20 : 0,
//       opacity: 0,
//     }),
//     center: {
//       x: 0,
//       opacity: 1,
//     },
//     exit: (i: number) => ({
//       x: i === 2 ? -20 : 0,
//       opacity: 0,
//     }),
//   }

//   const getContent = (state: number) => {
//     switch (state) {
//       case 0:
//         return (
//           <>
//             <MessageCircle size={24} className="mr-2" />
//             <span>Chat with us</span>
//           </>
//         )
//       case 1:
//         return (
//           <>
//             <Avatar className="w-6 h-6 mr-2">
//               <AvatarImage src="/placeholder.svg?height=24&width=24" alt="Support Avatar" />
//               <AvatarFallback>SP</AvatarFallback>
//             </Avatar>
//             <span>Need help?</span>
//           </>
//         )
//       case 2:
//         return (
//           <>
//             <span>Get support</span>
//             <ChevronRight size={24} className="ml-2" />
//           </>
//         )
//     }
//   }

//   return (
//     <AnimatePresence>
//       {isVisible && (
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0, y: 20 }}
//           className="fixed bottom-4 right-4 z-50"
//         >
//           <motion.div
//             variants={buttonVariants}
//             initial="initial"
//             whileHover="hover"
//             whileTap="tap"
//           >
//             <Button
//               onClick={onClick}
//               size="lg"
//               className="rounded-full px-4 py-2 bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-shadow"
//             >
//               <AnimatePresence mode="wait">
//                 <motion.div
//                   key={currentState}
//                   variants={contentVariants}
//                   initial="enter"
//                   animate="center"
//                   exit="exit"
//                   transition={{ duration: 0.3 }}
//                   className="flex items-center"
//                 >
//                   {getContent(currentState)}
//                 </motion.div>
//               </AnimatePresence>
//             </Button>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   )
// }