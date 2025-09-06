"use client";

import { useState, useEffect } from "react";
import {
  Download,
  MessageSquare,
  FileText,
  ChevronUp,
  ChevronDown,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ChatButton from "../chat/Chatbutton";
import Chatbot from "../chat/Chatbot";

export default function Component() {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const savedState = localStorage.getItem("floatingButtonsState");
    if (savedState) {
      const { expanded, visible } = JSON.parse(savedState);
      setIsExpanded(expanded);
      setIsVisible(visible);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "floatingButtonsState",
      JSON.stringify({ expanded: isExpanded, visible: isVisible })
    );
  }, [isExpanded, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      <div
        className={`fixed bottom-4 right-4 z-50 flex items-center transition-all duration-300 ease-in-out ${
          isExpanded ? "bg-background p-4 rounded-lg shadow-lg" : ""
        }`}
      >
        {isExpanded && (
          <>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-background text-foreground hover:bg-accent hover:text-accent-foreground mr-2"
              onClick={() => setIsVisible(false)}
              aria-label="Close floating menu"
            >
              <X className="h-4 w-4" />
            </Button>
            <div className="flex space-x-2 mr-2">
              <Link href="/request/" passHref>
                <Button
                  variant="default"
                  size="icon"
                  className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                  aria-label="Request Quote"
                >
                  <FileText className="h-5 w-5" />
                  <span className="sr-only">Request Quote</span>
                </Button>
              </Link>
              <ChatButton onClick={() => setIsChatOpen(true)} />
            </div>
          </>
        )}
        <Button
          variant="outline"
          size="icon"
          className={`rounded-full bg-background text-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300 ease-in-out ${
            isExpanded ? "" : "shadow-lg"
          }`}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label={
            isExpanded ? "Minimize floating menu" : "Expand floating menu"
          }
        >
          {isExpanded ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronUp className="h-4 w-4" />
          )}
        </Button>
      </div>

      <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </>
  );
}
