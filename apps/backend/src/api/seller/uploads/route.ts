import { randomUUID } from "node:crypto"
import type { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { MedusaError } from "@medusajs/framework/utils"
import { uploadFilesWorkflow } from "@medusajs/medusa/core-flows"
import { getVendorContext } from "../utils/vendor-context"

export const POST = async (req: AuthenticatedMedusaRequest<{ content: string }>, res: MedusaResponse) => {
  await getVendorContext(req)
  const bytes = Buffer.from(req.validatedBody.content, "base64")
  const isPng = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  const isJpeg = bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255
  const isWebp = bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP"
  if ((!isPng && !isJpeg && !isWebp) || bytes.length > 3 * 1024 * 1024) throw new MedusaError(MedusaError.Types.INVALID_DATA, "Choose a JPG, PNG, or WebP photo under 3 MB.")
  const extension = isPng ? "png" : isJpeg ? "jpg" : "webp"
  const { result } = await uploadFilesWorkflow(req.scope).run({ input: { files: [{ filename: `${randomUUID()}.${extension}`, mimeType: `image/${isJpeg ? "jpeg" : extension}`, content: bytes.toString("base64"), access: "public" }] } })
  res.status(201).json({ file: result[0] })
}
