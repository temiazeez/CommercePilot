import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { MedusaError } from "@medusajs/framework/utils"
import { z } from "@medusajs/framework/zod"
import { WhatsappNumberSchema } from "../utils/seller-schemas"

import createSellerOnboardingWorkflow, {
  SellerOnboardingInput,
} from "../../../workflows/create-seller-onboarding"

export const SellerOnboardingSchema = z.strictObject({
  name: z.string().trim().min(2).max(100),
  whatsappNumber: WhatsappNumberSchema,
})

type SellerOnboardingBody = z.infer<typeof SellerOnboardingSchema>

export const POST = async (
  req: AuthenticatedMedusaRequest<SellerOnboardingBody>,
  res: MedusaResponse
) => {
  if (req.auth_context?.actor_id) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Seller account is already registered"
    )
  }

  const authIdentityId = req.auth_context?.auth_identity_id
  if (!authIdentityId) {
    throw new MedusaError(MedusaError.Types.UNAUTHORIZED, "Seller sign-up is required")
  }

  const { result } = await createSellerOnboardingWorkflow(req.scope).run({
    input: {
      ...req.validatedBody,
      authIdentityId,
    } as SellerOnboardingInput,
  })

  res.status(201).json({
    seller: result.membership,
    shop: result.vendor,
  })
}
