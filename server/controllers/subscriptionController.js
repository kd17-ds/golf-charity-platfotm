import Stripe from "stripe";
import User from "../models/User.js";

// Lazy init — env vars aren't loaded yet at module evaluation time (ESM hoisting)
const getStripe = () => new Stripe(process.env.STRIPE_SECRET_KEY);

const PLANS = {
  monthly: { amount: 999, name: "Monthly Plan", days: 30 },
  yearly: { amount: 9900, name: "Yearly Plan", days: 365 },
};

// POST /api/subscriptions/create-checkout
export const createCheckout = async (req, res) => {
  const { plan } = req.body;

  if (!plan || !PLANS[plan]) {
    return res
      .status(400)
      .json({ message: 'Plan must be "monthly" or "yearly"' });
  }

  const { amount, name } = PLANS[plan];

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: amount,
            product_data: { name },
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.CLIENT_URL}/dashboard?subscribed=true`,
      cancel_url: `${process.env.CLIENT_URL}/register`,
      metadata: {
        userId: req.user._id.toString(),
        plan,
      },
    });

    return res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err.message);
    return res
      .status(500)
      .json({ message: "Failed to create checkout session" });
  }
};

// POST /api/subscriptions/webhook
export const handleWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];

  let event;
  try {
    event = getStripe().webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (err) {
    console.error("Webhook signature failed:", err.message);
    return res.status(400).json({ message: `Webhook error: ${err.message}` });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const { userId, plan } = session.metadata;

    const days = PLANS[plan]?.days ?? 30;
    const renewalDate = new Date();
    renewalDate.setDate(renewalDate.getDate() + days);

    try {
      await User.findByIdAndUpdate(userId, {
        subscriptionStatus: "active",
        subscriptionPlan: plan,
        subscriptionRenewalDate: renewalDate,
        stripeCustomerId: session.customer ?? null,
      });
    } catch (err) {
      console.error("Failed to update user after checkout:", err.message);
      return res.status(500).json({ message: "User update failed" });
    }
  }

  return res.json({ received: true });
};

// GET /api/subscriptions/status
export const getStatus = async (req, res) => {
  const user = await User.findById(req.user._id).select(
    "subscriptionStatus subscriptionPlan subscriptionRenewalDate",
  );
  return res.json(user);
};
