import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, size, frequency, total } = body;
    
    // Save to database
    const quote = await prisma.quote.create({
      data: {
        type,
        size: parseInt(size.toString()),
        frequency,
        total: parseFloat(total.toString()),
        status: 'active'
      }
    });
    
    console.log('Saved Quote:', quote);
    
    return NextResponse.json({ 
      success: true, 
      message: 'Quote request received successfully!',
      data: quote
    });
  } catch (error) {
    console.error('Quote API Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to process quote request' },
      { status: 500 }
    );
  }
}
