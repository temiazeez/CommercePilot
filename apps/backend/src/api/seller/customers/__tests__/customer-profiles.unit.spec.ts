import { buildCustomerProfiles } from "../customer-profiles";

describe("seller customer profiles", () => {
  const order = {
    id: "order_1",
    display_id: 101,
    status: "completed",
    email: "Ada@Example.com",
    total: 25000,
    currency_code: "ngn",
    created_at: "2026-10-20T10:00:00.000Z",
    shipping_address: {
      first_name: "Ada",
      last_name: "Okafor",
      phone: "+234 800 123 4567",
    },
  };

  it("combines a customer's order history and notes by phone", () => {
    const profiles = buildCustomerProfiles(
      [order, { ...order, id: "order_2", display_id: 102, total: 15000 }],
      [
        {
          id: "note_1",
          customer_name: "Ada Okafor",
          customer_phone: "08001234567",
          message: "Prefers WhatsApp",
          created_at: "2026-10-21T10:00:00.000Z",
        },
      ],
    );

    expect(profiles).toHaveLength(1);
    expect(profiles[0]).toMatchObject({
      name: "Ada Okafor",
      order_count: 2,
      total_spent: 40000,
    });
    expect(profiles[0].notes).toHaveLength(1);
  });

  it("keeps unrelated customers separate", () => {
    const profiles = buildCustomerProfiles(
      [order],
      [
        {
          id: "note_2",
          customer_name: "Tunde Bello",
          customer_phone: "08009998888",
          message: "Asked about delivery",
          created_at: "2026-10-22T10:00:00.000Z",
        },
      ],
    );

    expect(profiles).toHaveLength(2);
    expect(profiles.map((profile) => profile.name)).toEqual([
      "Tunde Bello",
      "Ada Okafor",
    ]);
  });
});
