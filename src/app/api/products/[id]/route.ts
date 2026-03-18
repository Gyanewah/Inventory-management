// src/app/api/products/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

type Props = {
  params: Promise<{ id: string }>
}

// UPDATE product
export async function PUT(request: NextRequest, { params }: Props) {
  try {
    const { id } = await params
    const body = await request.json()
    
    console.log('📝 Updating product:', id)

    const { name, description, price, quantity, categoryId } = body

    if (!name || price === undefined || quantity === undefined || !categoryId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        description: description || null,
        price: parseFloat(price),
        quantity: parseInt(quantity),
        categoryId
      }
    })

    console.log('✅ Product updated:', product.id)

    return NextResponse.json(product)
    
  } catch (error) {
    console.error('❌ Error updating product:', error)
    return NextResponse.json(
      { 
        error: 'Failed to update product',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// DELETE product
export async function DELETE(request: NextRequest, { params }: Props) {
  try {
    const { id } = await params
    
    console.log('🗑️ Deleting product:', id)

    await prisma.product.delete({
      where: { id }
    })

    console.log('✅ Product deleted:', id)

    return NextResponse.json({ success: true })
    
  } catch (error) {
    console.error('❌ Error deleting product:', error)
    return NextResponse.json(
      { 
        error: 'Failed to delete product',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}