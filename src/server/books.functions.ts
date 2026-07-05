import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { eq, desc } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { books, chapters, reviews, orders, orderItems, manuscriptSubmissions } from '../../db/schema.js'

export const getBooks = createServerFn().handler(async () => {
  return db.select().from(books).orderBy(desc(books.createdAt))
})

export const getBookBySlug = createServerFn({ method: 'GET' })
  .inputValidator((data: { slug: string }) => data)
  .handler(async ({ data }) => {
    const [book] = await db.select().from(books).where(eq(books.slug, data.slug))
    if (!book) return null
    const bookChapters = await db
      .select()
      .from(chapters)
      .where(eq(chapters.bookId, book.id))
      .orderBy(chapters.index)
    const bookReviews = await db
      .select()
      .from(reviews)
      .where(eq(reviews.bookId, book.id))
      .orderBy(desc(reviews.createdAt))
    return { book, chapters: bookChapters, reviews: bookReviews }
  })

export const getChapter = createServerFn({ method: 'GET' })
  .inputValidator((data: { slug: string; index: number }) => data)
  .handler(async ({ data }) => {
    const [book] = await db.select().from(books).where(eq(books.slug, data.slug))
    if (!book) return null
    const bookChapters = await db
      .select()
      .from(chapters)
      .where(eq(chapters.bookId, book.id))
      .orderBy(chapters.index)
    const chapter = bookChapters.find((c) => c.index === data.index)
    if (!chapter) return null
    return { book, chapter, chapters: bookChapters }
  })

export const submitReview = createServerFn({ method: 'POST' })
  .inputValidator(
    z.object({
      bookId: z.number(),
      userName: z.string().min(1).max(80),
      rating: z.number().min(1).max(5),
      comment: z.string().max(2000).default(''),
    }),
  )
  .handler(async ({ data }) => {
    const [review] = await db
      .insert(reviews)
      .values({
        bookId: data.bookId,
        userName: data.userName,
        userId: `guest:${data.userName.toLowerCase()}`,
        rating: data.rating,
        comment: data.comment,
      })
      .returning()

    const allReviews = await db.select().from(reviews).where(eq(reviews.bookId, data.bookId))
    const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
    await db
      .update(books)
      .set({ ratingAvg: avg.toFixed(2), ratingCount: allReviews.length })
      .where(eq(books.id, data.bookId))

    return review
  })

export const placeOrder = createServerFn({ method: 'POST' })
  .inputValidator(
    z.object({
      customerEmail: z.string().email(),
      currency: z.enum(['DZD', 'EUR', 'USD']),
      paymentMethod: z.enum(['edahabia', 'visa', 'mastercard', 'paypal']),
      items: z
        .array(
          z.object({
            bookId: z.number(),
            format: z.string(),
            unitPrice: z.number(),
            quantity: z.number().min(1),
          }),
        )
        .min(1),
    }),
  )
  .handler(async ({ data }) => {
    const total = data.items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
    const [order] = await db
      .insert(orders)
      .values({
        userId: `guest:${data.customerEmail.toLowerCase()}`,
        status: 'paid',
        currency: data.currency,
        total: total.toFixed(2),
        paymentMethod: data.paymentMethod,
      })
      .returning()

    await db.insert(orderItems).values(
      data.items.map((i) => ({
        orderId: order.id,
        bookId: i.bookId,
        format: i.format,
        unitPrice: i.unitPrice.toFixed(2),
        quantity: i.quantity,
      })),
    )

    return order
  })

export const submitManuscript = createServerFn({ method: 'POST' })
  .inputValidator(
    z.object({
      authorName: z.string().min(1).max(120),
      authorEmail: z.string().email(),
      title: z.string().min(1).max(200),
      synopsis: z.string().max(4000).default(''),
    }),
  )
  .handler(async ({ data }) => {
    const [submission] = await db.insert(manuscriptSubmissions).values(data).returning()
    return submission
  })

export const getAdminOverview = createServerFn().handler(async () => {
  const [allBooks, allOrders, allReviews, allManuscripts] = await Promise.all([
    db.select().from(books),
    db.select().from(orders).orderBy(desc(orders.createdAt)),
    db.select().from(reviews),
    db.select().from(manuscriptSubmissions).orderBy(desc(manuscriptSubmissions.createdAt)),
  ])

  const revenueByCurrency = allOrders.reduce<Record<string, number>>((acc, o) => {
    acc[o.currency] = (acc[o.currency] ?? 0) + Number(o.total)
    return acc
  }, {})

  return {
    totalBooks: allBooks.length,
    totalOrders: allOrders.length,
    totalReviews: allReviews.length,
    revenueByCurrency,
    recentOrders: allOrders.slice(0, 10),
    manuscripts: allManuscripts,
  }
})

export const updateManuscriptStatus = createServerFn({ method: 'POST' })
  .inputValidator(z.object({ id: z.number(), status: z.enum(['submitted', 'approved', 'rejected']) }))
  .handler(async ({ data }) => {
    const [updated] = await db
      .update(manuscriptSubmissions)
      .set({ status: data.status })
      .where(eq(manuscriptSubmissions.id, data.id))
      .returning()
    return updated
  })
