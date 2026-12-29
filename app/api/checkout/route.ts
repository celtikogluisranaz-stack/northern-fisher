import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import  prisma  from '@/lib/prisma'

export async function POST(req: NextRequest) {
  const { items, customerEmail } = await req.json()

  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
  }

  const products = await prisma.product.findMany({
    where: { id: { in: items.map((i: any) => i.id) }, active: true },
  })

  const lineItems = []
  for (const item of items) {
    const product = products.find((p) => p.id === item.id)
    const qty = Number(item.quantity)

    if (
      !product ||
      !Number.isInteger(qty) ||
      qty < 1 ||
      qty > 10 ||
      qty > product.inventory
    ) {
      return NextResponse.json({ error: 'Invalid item in cart' }, { status: 400 })
    }

    lineItems.push({
      price_data: {
        currency: 'cad',
        product_data: { name: product.name, images: [product.imageUrl] },
        unit_amount: product.price, // from YOUR database, never from the browser
      },
      quantity: qty,
    })
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    customer_email: customerEmail,
    line_items: lineItems,
    shipping_address_collection: {
      allowed_countries: ['CA', 'US'],
    },
    metadata: {
      cartItems: JSON.stringify(
        items.map((item: any) => ({ id: item.id, quantity: item.quantity }))
      ),
    },
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cancel`,
  })

  return NextResponse.json({ url: session.url })
}