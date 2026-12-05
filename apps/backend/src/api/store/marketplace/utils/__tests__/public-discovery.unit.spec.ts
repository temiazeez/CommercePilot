import { approvedShops, matchesMarketplaceSearch } from "../public-discovery"

describe("public marketplace discovery", () => {
  it("hides pending and suspended shops from public results", () => {
    expect(approvedShops([{ status: "approved", id: "live" }, { status: "pending", id: "pending" }, { status: "suspended", id: "paused" }])).toEqual([{ status: "approved", id: "live" }])
  })

  it("matches a public shop name or handle without case sensitivity", () => {
    expect(matchesMarketplaceSearch({ name: "Ada's Finds", handle: "adas-finds" }, "FINDS")).toBe(true)
  })
})
