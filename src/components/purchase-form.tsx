"use client"

import { useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Props = {
    slug: string
    name: string
    price: number // cents
}

export default function PurchaseForm({ slug, name, price }: Props) {
    const [qty, setQty] = useState(1)
    const [pending, startTransition] = useTransition()
    const [message, setMessage] = useState<string | null>(null)

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setMessage(null)
        startTransition(async () => {
            try {
                const res = await fetch("/api/checkout", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ slug, qty }),
                })
                const data = await res.json()
                if (!res.ok) throw new Error(data?.error || "Checkout failed")
                setMessage(`Order placed: ${name} x${qty} • Total $${(data.total / 100).toFixed(2)}`)
            } catch (err) {
                const msg = err instanceof Error ? err.message : "Something went wrong"
                setMessage(msg)
            }
        })
    }

    return (
        <form onSubmit={onSubmit} className="space-y-6">
            <div className="flex items-center gap-3">
                <label htmlFor="qty" className="text-sm text-muted-foreground w-16">
                    Qty
                </label>
                <Input
                    id="qty"
                    type="number"
                    min={1}
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                    className="w-24"
                />
            </div>
            <Button type="submit" disabled={pending} className="w-full h-11 text-base">
                {pending ? "Processing..." : `Buy Now • $${((price * qty) / 100).toFixed(2)}`}
            </Button>
            {message ? (
                <div className={`p-3 rounded-md text-sm ${message.includes("Order placed") ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"}`}>
                    {message}
                </div>
            ) : null}
        </form>
    )
}
