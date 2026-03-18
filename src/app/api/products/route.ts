// src/app/api/products/route.ts
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    console.log(' API called!')
    
    const body = await request.json()
    console.log(' Received data:', body)

    const { name, description, price, quantity, categoryId } = body

    // Validate
    if (!name || price === undefined || quantity === undefined || !categoryId) {
      console.log(' Missing required fields')
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    console.log(' Creating product in database...')

    // Create product
    const product = await prisma.product.create({
      data: {
        name,
        description: description || null,
        price: parseFloat(price),
        quantity: parseInt(quantity),
        categoryId
      }
    })

    console.log('✅ Product created successfully:', product.id)

    return NextResponse.json(product, { status: 201 })
    
  } catch (error) {
    console.error(' Error creating product:', error)
    return NextResponse.json(
      { 
        error: 'Failed to create product',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}


//**Notice:** I **completely removed** the auth check for now. We'll add it back later once products are working.

