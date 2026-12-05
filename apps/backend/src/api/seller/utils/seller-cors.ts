import type { MedusaRequest, MedusaResponse, MedusaNextFunction } from "@medusajs/framework/http"
import type { ConfigModule } from "@medusajs/framework/types"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

export function sellerCors(req: MedusaRequest, res: MedusaResponse, next: MedusaNextFunction) {
  const origin = req.headers.origin
  if (origin) {
    const config = req.scope.resolve<ConfigModule>(ContainerRegistrationKeys.CONFIG_MODULE)
    const allowed = `${config.projectConfig.http?.storeCors || ""},${config.projectConfig.http?.authCors || ""}`.split(",").map((value) => value.trim())
    if (!allowed.includes(origin)) { res.status(403).json({ message: "This origin is not allowed" }); return }
    res.vary("Origin")
    res.setHeader("Access-Control-Allow-Origin", origin)
    res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type")
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS")
    if (req.method === "OPTIONS") { res.sendStatus(204); return }
  }
  next()
}
