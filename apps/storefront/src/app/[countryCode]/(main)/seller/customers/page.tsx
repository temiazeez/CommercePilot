"use client"

import { FormEvent, useCallback, useEffect, useState } from "react"
import CommerceButton from "@modules/common/components/commerce-button"
import CommerceField from "@modules/common/components/commerce-field"
import {
  CustomerProfile,
  naira,
  sellerRequest,
} from "@modules/seller/data/seller"

export default function CustomersPage() {
  const [profiles, setProfiles] = useState<CustomerProfile[] | null>(null)
  const [adding, setAdding] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const load = useCallback(
    () =>
      sellerRequest<{ profiles: CustomerProfile[] }>("/customers")
        .then((data) => setProfiles(data.profiles))
        .catch((caught) => setError(caught.message)),
    [],
  )

  useEffect(() => {
    load()
  }, [load])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError("")
    const data = new FormData(event.currentTarget)
    try {
      await sellerRequest("/customers", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(data)),
      })
      setAdding(false)
      await load()
    } catch (caught) {
      setError((caught as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <div className="cp-page-heading">
        <div>
          <p className="cp-kicker">Know who buys from you</p>
          <h2>Customers</h2>
          <p>
            Order history, contact details, and conversation notes in one place.
          </p>
        </div>
        <CommerceButton onClick={() => setAdding(true)}>
          + Add a note
        </CommerceButton>
      </div>
      {error && (
        <p role="alert" className="cp-error mb-5">
          {error}
        </p>
      )}
      {adding && (
        <form onSubmit={submit} className="cp-surface mb-6 space-y-5 p-6">
          <CommerceField
            name="customer_name"
            label="Customer name"
            required
            minLength={2}
          />
          <CommerceField
            name="customer_phone"
            label="Phone number"
            type="tel"
          />
          <label className="block text-sm font-medium">
            Your note
            <textarea
              name="message"
              required
              rows={3}
              maxLength={2000}
              className="cp-input mt-2"
              placeholder="What would you like to remember?"
            />
          </label>
          <div className="flex gap-3">
            <CommerceButton type="submit" disabled={busy}>
              {busy ? "Saving…" : "Save note"}
            </CommerceButton>
            <CommerceButton variant="quiet" onClick={() => setAdding(false)}>
              Cancel
            </CommerceButton>
          </div>
        </form>
      )}
      {profiles === null ? (
        <p role="status">Loading customers…</p>
      ) : !profiles.length ? (
        <div className="cp-empty">
          <h3>Good customer relationships start here.</h3>
          <p>
            Completed orders will appear automatically. You can also save a
            contact or conversation note.
          </p>
          <CommerceButton variant="secondary" onClick={() => setAdding(true)}>
            Add a customer note
          </CommerceButton>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {profiles.map((profile) => (
            <article className="cp-surface p-6" key={profile.id}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold">{profile.name}</h3>
                  <p className="mt-1 text-sm text-stone-600">
                    {profile.phone ||
                      profile.email ||
                      "No contact details saved"}
                  </p>
                  {profile.phone && profile.email && (
                    <p className="mt-1 text-sm text-stone-600">
                      {profile.email}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold">
                    {naira(profile.total_spent)}
                  </p>
                  <p className="text-xs text-stone-500">
                    {profile.order_count}{" "}
                    {profile.order_count === 1 ? "order" : "orders"}
                  </p>
                </div>
              </div>
              {profile.orders.length > 0 && (
                <div className="mt-5 border-t border-stone-200 pt-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                    Order history
                  </h4>
                  <div className="mt-3 space-y-2">
                    {profile.orders.map((order) => (
                      <div
                        className="flex items-center justify-between text-sm"
                        key={order.id}
                      >
                        <span>
                          #{order.display_id} ·{" "}
                          {new Date(order.created_at).toLocaleDateString(
                            "en-NG",
                          )}
                        </span>
                        <span className="font-medium">
                          {naira(order.total)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {profile.notes.length > 0 && (
                <div className="mt-5 border-t border-stone-200 pt-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                    Notes
                  </h4>
                  <div className="mt-3 space-y-3">
                    {profile.notes.map((note) => (
                      <div key={note.id}>
                        <p className="whitespace-pre-wrap break-words text-sm leading-6">
                          {note.message}
                        </p>
                        <p className="mt-1 text-xs text-stone-500">
                          {new Date(note.created_at).toLocaleDateString(
                            "en-NG",
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  )
}
