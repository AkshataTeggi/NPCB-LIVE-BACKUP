// import { NextResponse } from 'next/server';

// export async function POST(request: Request) {
//   const rfq = await request.json();

//   try {
//     const response = await fetch('https://server.networkpcb.com/rfq', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(rfq),
//     });
// console.log(response.json());
//     if (response.ok) {
//       return NextResponse.json({ message: 'RFQ submitted successfully' }, { status: 200 });
//     } else {
//       const errorData = await response.json();
//       return NextResponse.json({ message: 'Failed to submit RFQ', error: errorData }, { status: response.status });
//     }
//   } catch (error) {
//     console.error('Error submitting RFQ:', error);
//     return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
//   }
// }

import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const rfq = await request.json();

  try {
    const response = await fetch('https://server.networkpcb.com/rfq/public', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(rfq),
    });
    
    const responseData = await response.json();  // Parse the response data
    console.log(responseData); // Log the response for debugging

    if (response.ok) {
      return NextResponse.json({ message: 'RFQ submitted successfully', data: responseData }, { status: 200 });
    } else {
      return NextResponse.json({ message: 'Failed to submit RFQ', error: responseData }, { status: response.status });
    }
  } catch (error) {
    console.error('Error submitting RFQ:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
