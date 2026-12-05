// Read all service pages without treating the service's default page as the full list.
export async function collectPages<T>(load: (skip: number, take: number) => Promise<T[]>): Promise<T[]> {
  const result: T[] = []
  const take = 100
  for (let skip = 0; ; skip += take) {
    const page = await load(skip, take)
    result.push(...page)
    if (page.length < take) return result
  }
}
