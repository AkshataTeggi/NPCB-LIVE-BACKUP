import { NextResponse } from 'next/server'

const pcbInfo = `
Manufacturing Turnaround Time
At Network PCB, timely delivery of PCBs & Assemblies is always a top-most criteria. We continuously strive to improve our ability to get the PCBs to our customers on time. For over 25 years, we have equipped our resources with latest technologies and equipment to provide our customers unmatched PCB manufacturing turn-around times.

Layer Count	Turnaround
Upto 6 Layers	1 day
Upto 10 Layers	2 days
Upto 16 Layers	3 days

For a more precise duration estimate of the PCB turn-around time, call at (408) 943-8760 or send files to sales@networkpcb.com.
`

function getAnswer(question: string): string {
  question = question.toLowerCase()
  
  if (question.includes('turnaround time') || question.includes('how long') || question.includes('lead time')) {
    if (question.includes('6 layer') || question.includes('6 layers')) {
      return "For PCBs up to 6 layers, the turnaround time is 1 day."
    } else if (question.includes('10 layer') || question.includes('10 layers')) {
      return "For PCBs up to 10 layers, the turnaround time is 2 days."
    } else if (question.includes('16 layer') || question.includes('16 layers')) {
      return "For PCBs up to 16 layers, the turnaround time is 3 days."
    } else {
      return "The turnaround time depends on the number of layers. Up to 6 layers: 1 day, up to 10 layers: 2 days, up to 16 layers: 3 days."
    }
  } else if (question.includes('contact') || question.includes('more information')) {
    return "For more precise duration estimates, you can call at (408) 943-8760 or send files to sales@networkpcb.com."
  } else if (question.includes('about') || question.includes('who are you')) {
    return "Network PCB has been providing unmatched PCB manufacturing turn-around times for over 25 years. We continuously strive to improve our ability to deliver PCBs to our customers on time."
  } else {
    return "I'm sorry, I don't have information about that. Is there anything specific you'd like to know about PCB manufacturing turnaround times at Network PCB?"
  }
}

export async function POST(request: Request) {
  const { question } = await request.json()
  const answer = getAnswer(question)
  return NextResponse.json({ answer })
}