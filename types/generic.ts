interface Donation {
  id: string;
  donorId: string;
  amount: number;
  type: "money" | "food" | "clothes" | "medical";

  date: string;
  message?: string;
}
