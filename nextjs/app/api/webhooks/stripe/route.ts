import stripe from "@/lib/stripe";
import { db } from "@/server/db";
import { subscriptionsTable } from "@/server/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import Stripe from "stripe";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature") as string;

  console.log(`Received webhook event: ${body}`);

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret!);
  } catch (err) {
    console.error(`Webhook signature verification failed.`, err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  console.log(`Processing event of type: ${event.type}`);

  try {
    switch (event.type) {
      case "checkout.session.completed":
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.mode === "subscription") {
          const subscriptionId = session.subscription as string;
          const subscription = await stripe.subscriptions.retrieve(
            subscriptionId
          );
          await handleNewSubscription(subscription);
        }
        break;
      case "customer.subscription.created":
        const newSub = event.data.object as Stripe.Subscription;
        await handleNewSubscription(newSub);
        break;
      case "customer.subscription.deleted":
        const deletedSub = event.data.object as Stripe.Subscription;
        await handleDeletedSubscription(deletedSub);
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error(`Error processing webhook: ${error}`);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}

async function handleNewSubscription(subscription: Stripe.Subscription) {
  console.log(`Processing new subscription: ${subscription.id}`);
  try {
    // Retrieve the customer
    const customer = await stripe.customers.retrieve(
      subscription.customer as string
    );

    console.log(`Retrieved customer: ${customer.id}`);

    // Check if the customer is deleted
    if (customer.deleted) {
      throw new Error(`Customer ${subscription.customer} has been deleted`);
    }

    const userId = customer.metadata.userId;
    console.log(`User ID: ${userId}`);

    if (!userId) {
      throw new Error(`No user ID found in customer metadata: ${customer.id}`);
    }

    const subscriptionData = {
      userId: userId,
      stripeSubscriptionId: subscription.id,
    };

    await db
      .insert(subscriptionsTable)
      .values(subscriptionData)
      .onConflictDoNothing();
    console.log(`Ensured subscription record for user ${userId}`);
  } catch (error) {
    console.error(`Error processing new subscription: ${error}`);
    throw error;
  }
}

async function handleDeletedSubscription(subscription: Stripe.Subscription) {
  console.log(`Processing deleted subscription: ${subscription.id}`);
  try {
    await db
      .delete(subscriptionsTable)
      .where(eq(subscriptionsTable.stripeSubscriptionId, subscription.id))
      .execute();
    console.log(`Deleted subscription record for ${subscription.id}`);
  } catch (error) {
    console.error(`Error processing deleted subscription: ${error}`);
    throw error;
  }
}
