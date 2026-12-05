import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";
import VendorOrderLink from "../../../links/vendor-order";
import { getVendorContext } from "../utils/vendor-context";
import { manageSellerShopWorkflow } from "../../../workflows/manage-seller-shop";
import {
  buildCustomerProfiles,
  CustomerProfileOrder,
} from "./customer-profiles";

export const GET = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse,
) => {
  const { marketplace, vendorId } = await getVendorContext(req);
  const customers = await marketplace.listCustomerEnquiries(
    { vendor_id: vendorId },
    { take: 100, order: { created_at: "DESC" } },
  );
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY);
  const { data } = await query.graph({
    entity: VendorOrderLink.entryPoint,
    fields: [
      "order.id",
      "order.display_id",
      "order.status",
      "order.created_at",
      "order.email",
      "order.total",
      "order.currency_code",
      "order.shipping_address.first_name",
      "order.shipping_address.last_name",
      "order.shipping_address.phone",
    ],
    filters: { vendor_id: vendorId },
    pagination: { take: 100 },
  });
  const orders = data.map((row) => row.order) as CustomerProfileOrder[];
  const profiles = buildCustomerProfiles(orders, customers);
  res.json({ customers, profiles });
};

export const POST = async (
  req: AuthenticatedMedusaRequest<{
    customer_name: string;
    customer_phone: string;
    message: string;
  }>,
  res: MedusaResponse,
) => {
  const { vendorId } = await getVendorContext(req);
  const { result } = await manageSellerShopWorkflow(req.scope).run({
    input: { vendorId, action: "note", data: req.validatedBody },
  });
  res.status(201).json(result);
};
