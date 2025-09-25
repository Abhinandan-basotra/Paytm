import { memo, useState } from "react";
import { Button } from "@/components/ui/button"; // Or your Input component path
import { toast } from "react-toastify";
import axios from "axios";

interface SendMoneyProps {
  id: string;
  firstname: string;
  lastname: string;
  onClose: () => void;
}

const SendMoney = ({ id, firstname, lastname, onClose }: SendMoneyProps) => {
  const [amount, setAmount] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (amount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    setLoading(true);
    try {
     const res = await axios.post('http://localhost:4000/api/v1/amount/transfer', {
        firstname: firstname,
        lastname: lastname,
        amount: amount
     }, {
        withCredentials: true,
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json"
        }
     })
     if(res.data.success) toast.success(res.data.msg);
     else toast.error(res.data.msg)
    } catch (error) {
      console.error(error);
      toast.error("Failed to send money");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 p-4 border rounded-lg bg-gray-100">
      <h3 className="text-lg font-semibold mb-2">Send Money to {firstname} {lastname}</h3>
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        className="border p-2 rounded w-full mb-3"
      />
      <div className="flex space-x-2">
        <Button
          onClick={handleSubmit}
          className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Money"}
        </Button>
        <Button
          onClick={onClose}
          className="bg-red-500 hover:bg-red-400 text-white px-4 py-2"
          disabled={loading}
        >
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default memo(SendMoney);
