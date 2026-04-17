import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, mobileNumber, service, date, message } = body;
    
    // Save to database
    const booking = await prisma.booking.create({
      data: {
        name,
        email,
        mobileNumber,
        service,
        date,
        message,
        status: 'pending'
      }
    });
    
    console.log('Saved Booking:', booking);
    
    return NextResponse.json({ 
      success: true, 
      message: 'Booking request sent successfully! We will contact you shortly.',
      data: booking
    });
  } catch (error) {
    console.error('Booking API Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to send booking request' },
      { status: 500 }
    );
  }
}
