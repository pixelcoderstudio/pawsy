import type { Order, OrderItem, OrderStatus } from "./types";
import { daysAgo, daysAhead } from "@/utils/format";
import { px } from "./images";

const item = (productId: string, name: string, image: string, variant: Record<string, string>, quantity: number, unitPrice: number): OrderItem => ({
  productId,
  name,
  image,
  variant,
  quantity,
  unitPrice,
});

const address = {
  name: "Jamie Carter",
  line1: "418 Willow Lane",
  line2: "Apt 3B",
  city: "Portland",
  state: "OR",
  zip: "97205",
  country: "United States",
};

export const sampleOrders: Order[] = [
  {
    id: "PAW-10248",
    createdAt: daysAgo(21),
    items: [
      item("cloudnine-orthopedic-bed", "CloudNine Orthopedic Memory Foam Bed", px(2248516), { Size: "Large", Color: "Sage" }, 1, 129.99),
      item("chicken-jerky-strips", "Slow-Roasted Chicken Jerky Strips", px(8434641), { Size: "100 g" }, 2, 12.99),
    ],
    subtotal: 155.97,
    shipping: 0,
    discount: 0,
    tax: 12.48,
    total: 168.45,
    status: "delivered",
    history: [
      { status: "received", at: daysAgo(21) },
      { status: "preparing", at: daysAgo(20, 3) },
      { status: "ready", at: daysAgo(19, 2) },
      { status: "on-the-way", at: daysAgo(18) },
      { status: "delivered", at: daysAgo(16, 5) },
    ],
    contact: { email: "jamie.carter@example.com", phone: "(503) 555-0142" },
    address,
    delivery: "standard",
    payment: "card",
    last4: "4242",
  },
  {
    id: "PAW-10317",
    createdAt: daysAgo(4),
    items: [
      item("meadowland-lamb-dog-food", "Meadowland Grass-Fed Lamb Dry Dog Food", px(12928244), { Size: "6 kg" }, 1, 62.99),
      item("rope-tug-rainbow-knot", "Rope Tug Rainbow Knot", px(38718819), { Size: "Medium" }, 1, 14.99),
    ],
    subtotal: 77.98,
    shipping: 0,
    discount: 7.8,
    discountCode: "PAWSY10",
    tax: 5.61,
    total: 75.79,
    status: "on-the-way",
    history: [
      { status: "received", at: daysAgo(4) },
      { status: "preparing", at: daysAgo(3, 4) },
      { status: "ready", at: daysAgo(2, 6) },
      { status: "on-the-way", at: daysAgo(1, 2) },
    ],
    contact: { email: "jamie.carter@example.com", phone: "(503) 555-0142" },
    address,
    delivery: "standard",
    payment: "paypal",
  },
  {
    id: "PAW-10402",
    createdAt: daysAgo(1),
    items: [
      item("whisker-lick-chicken-pate", "Whisker-Lick Chicken Pâté for Cats", px(5822458), { Pack: "12 pack" }, 1, 24.49),
      item("feather-wand-teaser", "Feather Wand Teaser (3-pack)", px(20211114), {}, 2, 9.99),
    ],
    subtotal: 44.47,
    shipping: 5.95,
    discount: 0,
    tax: 3.56,
    total: 53.98,
    status: "preparing",
    history: [
      { status: "received", at: daysAgo(1) },
      { status: "preparing", at: daysAgo(0, -2) },
    ],
    contact: { email: "jamie.carter@example.com", phone: "(503) 555-0142" },
    address,
    delivery: "express",
    payment: "card",
    last4: "1881",
  },
];

export const statusLabels: Record<OrderStatus, string> = {
  received: "Order received",
  preparing: "Preparing your order",
  ready: "Ready for dispatch",
  "on-the-way": "On the way",
  delivered: "Delivered",
};

export const statusOrder: OrderStatus[] = ["received", "preparing", "ready", "on-the-way", "delivered"];

export const estimatedDelivery = (order: Order) => {
  const idx = statusOrder.indexOf(order.status);
  if (idx >= statusOrder.length - 1) return null;
  return daysAhead(order.delivery === "express" ? 1 : 2 + (statusOrder.length - 2 - idx));
};
