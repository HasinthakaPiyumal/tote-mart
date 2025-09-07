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
        <form onSubmit={onSubmit} className="space-y-4">
            <div className="flex items-center gap-3 w-48">
                <label htmlFor="qty" className="text-sm text-muted-foreground w-16">
                    Qty
                </label>
                <Input
                    id="qty"
                    type="number"
                    min={1}
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                />
            </div>
            <Button type="submit" disabled={pending} className="w-48">
                {pending ? "Processing..." : `Buy Now • $${((price * qty) / 100).toFixed(2)}`}
            </Button>
            {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}
        </form>
    )
}
