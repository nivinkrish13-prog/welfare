export interface DonateInfo {
  bankName: string
  accountName: string
  accountNumber: string
  ifscCode: string
  branch: string
}

export interface Registration {
  label: string
  value: string
}

export const donateInfo: DonateInfo = {
  bankName: "Bank Name Here",
  accountName: "Organisation Name Here",
  accountNumber: "XXXX XXXX XXXX",
  ifscCode: "XXXX0000000",
  branch: "Branch Name Here",
}

export const registrations: Registration[] = [
  { label: "NGO Darpan ID", value: "TN/2025/0892391" },
  { label: "PAN Number", value: "AACTL2710Q" },
  { label: "80G Registration", value: "Pending — add number" },
  { label: "12A Registration", value: "Pending — add number" },
]