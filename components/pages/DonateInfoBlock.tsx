"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { donateInfo, registrations } from "@/lib/data/donate"

export default function DonateInfoBlock() {
  const [copied, setCopied] = useState(false)

  const copyAccountNumber = () => {
    navigator.clipboard.writeText(donateInfo.accountNumber)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Bank Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Bank Name</span>
            <span className="font-medium">{donateInfo.bankName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Account Name</span>
            <span className="font-medium">{donateInfo.accountName}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Account Number</span>
            <div className="flex items-center gap-2">
              <span className="font-medium">{donateInfo.accountNumber}</span>
              <button
                onClick={copyAccountNumber}
                className="p-1 hover:bg-slate-100 rounded"
                title="Copy to clipboard"
              >
                {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">IFSC Code</span>
            <span className="font-medium">{donateInfo.ifscCode}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Branch</span>
            <span className="font-medium">{donateInfo.branch}</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Registrations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {registrations.map((reg, index) => (
            <div key={index} className="flex justify-between">
              <span className="text-muted-foreground">{reg.label}</span>
              <span className="font-medium">{reg.value}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="md:col-span-2 flex flex-wrap gap-4">
        <Button variant="outline">Download Form 80G</Button>
        <Button variant="outline">Download Form 12A</Button>
      </div>
    </div>
  )
}