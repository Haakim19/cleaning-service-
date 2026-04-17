import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const employees = await prisma.employee.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
    return NextResponse.json(employees);
  } catch (error) {
    console.error('Admin Employees API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch employees' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, mobileNumber, role } = body;
    
    const employee = await prisma.employee.create({
      data: {
        name,
        email,
        mobileNumber,
        role,
        status: 'active'
      }
    });
    
    return NextResponse.json(employee);
  } catch (error) {
    console.error('Create Employee API Error:', error);
    return NextResponse.json(
      { error: 'Failed to create employee' },
      { status: 500 }
    );
  }
}
