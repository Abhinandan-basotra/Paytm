import { useEffect, useState } from "react";
import { Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import axios from "axios";
import { toast } from "react-toastify";
import SendMoney from "@/components/SendMoney";
import { useRecoilValue } from "recoil";
import { authSlice } from "@/store/atoms/authSlice";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [balance, setBalance] = useState(5000);
  const [users, setUsers] = useState<any[]>([]);
  const [clicked, setClicked] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const user = useRecoilValue(authSlice);

  // Filter users client-side
  const filteredUsers = users.filter(user =>
    user.firstname.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.lastname.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user._id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const getAmount = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/v1/amount/getAmount", {
          withCredentials: true,
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json"
          }
        })
        setBalance(res.data.amount)
      } catch (error: any) {
        console.log(error);
        toast.error(error.response.data.msg)
      }
    }
    getAmount()
  },[])

  // Fetch random users on mount
  useEffect(() => {
    const getAllUsers = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/v1/user/getAllUsers", {
          withCredentials: true,
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        });
        setUsers(res.data.users || []);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    getAllUsers();
  }, []);

  const handleSeeAll = async () => {
    setClicked(true);
    const res = await axios.get("http://localhost:4000/api/v1/user/getUsers", {
      withCredentials: true,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
    setUsers(res.data.users);
  };

  const handleSendMoneyClick = (user: any) => {
    setSelectedUser(user);
  };

  const handleCloseSendMoney = () => {
    setSelectedUser(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Payments App</h1>
          <div className="flex items-center space-x-2">
            <span className="text-gray-600">Hello, {user.firstname}</span>
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-gray-600" />
            </div>
          </div>
        </div>

        {/* Balance Card */}
        <Card className="p-6 mb-8 bg-white shadow-sm">
          <p className="text-lg font-medium text-gray-600">Your Balance</p>
          <p className="text-3xl font-bold text-gray-900">${balance.toLocaleString()}</p>
        </Card>

        {/* Users Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Users</h2>

          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-gray-50 border-gray-200 focus:border-gray-300 focus:ring-gray-300"
            />
          </div>

          {/* Users List */}
          <div className="space-y-3">
            {loading ? (
              <p className="text-center text-gray-500">Searching...</p>
            ) : filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <div
                  key={user._id}
                  className="flex flex-col p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {user.firstname} {user.lastname}
                        </p>
                        <p className="text-sm text-gray-500">{user._id}</p>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleSendMoneyClick(user)}
                      className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2"
                    >
                      Send Money
                    </Button>
                  </div>

                  {/* SendMoney form */}
                  {selectedUser?._id === user._id && (
                    <SendMoney
                      id={user._id}
                      firstname={user.firstname}
                      lastname={user.lastname}
                      onClose={handleCloseSendMoney}
                    />
                  )}
                </div>
              ))
            ) : (
              searchTerm && (
                <div className="text-center py-8 text-gray-500">
                  No users found matching "{searchTerm}"
                </div>
              )
            )}

            {!clicked && (
              <div className="text-center mt-4">
                <button
                  onClick={handleSeeAll}
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 hover:underline transition-colors"
                >
                  See All Users
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
