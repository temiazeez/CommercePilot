export type CustomerProfileOrder = {
  id: string;
  display_id: number;
  status: string;
  email: string | null;
  total: number;
  currency_code: string;
  created_at: string;
  shipping_address?: {
    first_name?: string | null;
    last_name?: string | null;
    phone?: string | null;
  } | null;
};

export type CustomerProfileNote = {
  id: string;
  customer_name: string | null;
  customer_phone: string | null;
  message: string | null;
  created_at: string | Date;
};

export type CustomerProfile = {
  id: string;
  name: string;
  email: string;
  phone: string;
  order_count: number;
  total_spent: number;
  currency_code: string;
  last_activity_at: string;
  orders: CustomerProfileOrder[];
  notes: CustomerProfileNote[];
};

const normalize = (value?: string | null) => value?.trim().toLowerCase() || "";
const normalizePhone = (value?: string | null) => {
  const digits = value?.replace(/\D/g, "") || "";
  if (digits.startsWith("234") && digits.length === 13)
    return `0${digits.slice(3)}`;
  return digits;
};

const orderName = (order: CustomerProfileOrder) => {
  const firstName = order.shipping_address?.first_name?.trim() || "";
  const lastName = order.shipping_address?.last_name?.trim() || "";
  return `${firstName} ${lastName}`.trim();
};

const asIsoDate = (value: string | Date) => new Date(value).toISOString();

const latestDate = (left: string, right: string | Date) => {
  return new Date(left).getTime() >= new Date(right).getTime()
    ? left
    : asIsoDate(right);
};

export function buildCustomerProfiles(
  orders: CustomerProfileOrder[],
  notes: CustomerProfileNote[],
) {
  const profiles = new Map<string, CustomerProfile>();
  const phoneKeys = new Map<string, string>();
  const nameKeys = new Map<string, string>();

  for (const order of orders) {
    const email = normalize(order.email);
    const phone = normalizePhone(order.shipping_address?.phone);
    const name = orderName(order);
    const key = email
      ? `email:${email}`
      : phone
        ? `phone:${phone}`
        : `order:${order.id}`;
    const existing = profiles.get(key);

    if (existing) {
      existing.orders.push(order);
      existing.order_count += 1;
      existing.total_spent += order.total || 0;
      existing.last_activity_at = latestDate(
        existing.last_activity_at,
        order.created_at,
      );
      if (!existing.phone && order.shipping_address?.phone)
        existing.phone = order.shipping_address.phone;
      if (!existing.name && name) existing.name = name;
    } else {
      profiles.set(key, {
        id: key,
        name: name || order.email || "Customer",
        email: order.email || "",
        phone: order.shipping_address?.phone || "",
        order_count: 1,
        total_spent: order.total || 0,
        currency_code: order.currency_code || "ngn",
        last_activity_at: order.created_at,
        orders: [order],
        notes: [],
      });
    }

    if (phone) phoneKeys.set(phone, key);
    if (normalize(name)) nameKeys.set(normalize(name), key);
  }

  for (const note of notes) {
    const phone = normalizePhone(note.customer_phone);
    const name = normalize(note.customer_name);
    const matchedKey =
      (phone && phoneKeys.get(phone)) || (name && nameKeys.get(name));
    const key =
      matchedKey ||
      (phone ? `phone:${phone}` : name ? `name:${name}` : `note:${note.id}`);
    const existing = profiles.get(key);

    if (existing) {
      existing.notes.push(note);
      existing.last_activity_at = latestDate(
        existing.last_activity_at,
        note.created_at,
      );
      if (!existing.phone && note.customer_phone)
        existing.phone = note.customer_phone;
      if (
        (!existing.name || existing.name === "Customer") &&
        note.customer_name
      )
        existing.name = note.customer_name;
    } else {
      profiles.set(key, {
        id: key,
        name: note.customer_name || "Customer",
        email: "",
        phone: note.customer_phone || "",
        order_count: 0,
        total_spent: 0,
        currency_code: "ngn",
        last_activity_at: asIsoDate(note.created_at),
        orders: [],
        notes: [note],
      });
    }
  }

  return [...profiles.values()]
    .map((profile) => ({
      ...profile,
      orders: profile.orders.sort(
        (left, right) =>
          new Date(right.created_at).getTime() -
          new Date(left.created_at).getTime(),
      ),
      notes: profile.notes.sort(
        (left, right) =>
          new Date(right.created_at).getTime() -
          new Date(left.created_at).getTime(),
      ),
    }))
    .sort(
      (left, right) =>
        new Date(right.last_activity_at).getTime() -
        new Date(left.last_activity_at).getTime(),
    );
}
