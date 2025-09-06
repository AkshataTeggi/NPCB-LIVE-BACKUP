// 'use client'

// import { useState, useCallback } from 'react'
// import Chatbot from './Chatbot'
// import ChatButton from './Chatbutton'
 

// export default function ChatWrapper({ children }: { children: React.ReactNode }) {
//   const [isChatOpen, setIsChatOpen] = useState(false)

//   const handleChatToggle = useCallback(() => {
//     setIsChatOpen(prev => !prev)
//     document.body.style.overflow = isChatOpen ? 'auto' : 'hidden'
//   }, [isChatOpen])

//   return (
//     <>
//       <div className={`transition-all duration-300 ${isChatOpen ? 'blur-sm' : ''}`}>
      

//         {children}
//       </div>
//       {!isChatOpen && <ChatButton onClick={handleChatToggle} />}
//       <Chatbot isOpen={isChatOpen} onClose={handleChatToggle} />
//       {isChatOpen && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-[9998]" 
//           onClick={handleChatToggle}
//           aria-hidden="true"
//         />
//       )}
//     </>
//   )
// }










// 'use client'

// import { useState, useCallback } from 'react'
// import Chatbot from './Chatbot'
// import ChatButton from './Chatbutton'

// export default function ChatWrapper({ children }: { children: React.ReactNode }) {
//   const [isChatOpen, setIsChatOpen] = useState(false)

//   const handleChatToggle = useCallback(() => {
//     setIsChatOpen(prev => !prev)
//     document.body.style.overflow = 'auto' // Keep scrolling always enabled
//   }, [])

//   return (
//     <>
//       <div className="transition-all duration-300">
//         {children}
//       </div>

//       {!isChatOpen && <ChatButton onClick={handleChatToggle} />}
//       <Chatbot isOpen={isChatOpen} onClose={handleChatToggle} />

//       {/* Optional background overlay – not blocking */}
//       {isChatOpen && (
//         <div 
//           className="pointer-events-none fixed inset-0 bg-black bg-opacity-20 z-0" 
//           aria-hidden="true"
//         />
//       )}
//     </>
//   )
// }

