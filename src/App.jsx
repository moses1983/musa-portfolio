export default function TrustPayPrototype() {
  const screens = [
    {
      title: 'Login Screen',
      subtitle: 'Secure access to your account',
      content: (
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 rounded-xl border"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-xl border"
          />
          <button className="w-full bg-blue-700 text-white p-3 rounded-xl font-semibold">
            Login Securely
          </button>
          <div className="text-sm text-gray-600 text-center">
            🔒 Your data is protected with 256-bit encryption
          </div>
          <div className="text-sm text-green-600 text-center font-medium">
            Trusted by 50,000+ users
          </div>
        </div>
      ),
    },
    {
      title: 'Home Dashboard',
      subtitle: 'Manage your finances with confidence',
      content: (
        <div className="space-y-4">
          <div className="bg-blue-700 text-white p-5 rounded-2xl shadow-lg">
            <div className="text-sm">Available Balance</div>
            <div className="text-3xl font-bold mt-2">$12,450.00</div>
            <div className="mt-2 text-sm">Last login: Today, 9:15 AM</div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <button className="bg-white border p-3 rounded-xl shadow-sm">
              Send Money
            </button>
            <button className="bg-white border p-3 rounded-xl shadow-sm">
              Pay Bills
            </button>
            <button className="bg-white border p-3 rounded-xl shadow-sm">
              Request Funds
            </button>
          </div>

          <div className="bg-white p-4 rounded-2xl border shadow-sm">
            <div className="font-semibold mb-2">Recent Transactions</div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✔ Grocery Payment - $120</li>
              <li>✔ Salary Deposit - $2,000</li>
              <li>✔ Electricity Bill - $75</li>
            </ul>
          </div>

          <div className="bg-green-50 text-green-700 p-3 rounded-xl text-sm border border-green-200">
            Fraud monitoring active on your account.
          </div>
        </div>
      ),
    },
    {
      title: 'Transaction Screen',
      subtitle: 'Complete your payment securely',
      content: (
        <div className="space-y-4">
          <div className="bg-white border p-4 rounded-2xl shadow-sm">
            <div className="font-semibold">Recipient</div>
            <div className="text-gray-600">John Doe</div>
          </div>

          <div className="bg-white border p-4 rounded-2xl shadow-sm">
            <div className="font-semibold">Transaction Summary</div>
            <div className="mt-2 text-gray-700">Amount: $500</div>
            <div className="text-gray-700">Transfer Fee: $2</div>
            <div className="text-gray-700 font-semibold">Total: $502</div>
          </div>

          <button className="w-full bg-green-600 text-white p-3 rounded-xl font-semibold shadow-lg">
            Confirm Secure Payment
          </button>

          <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl text-center">
            <div className="text-blue-700 font-semibold">
              🔐 Protected Transaction
            </div>
            <div className="text-sm text-gray-600 mt-1">
              Your transfer was completed securely.
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-800 mb-3">
          TrustPay Fintech UX Prototype
        </h1>
        <p className="text-center text-gray-600 mb-10">
          A trust-focused fintech mobile prototype designed to reduce user friction and improve transaction confidence.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {screens.map((screen, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-[2rem] shadow-2xl border p-5 min-h-[650px]"
            >
              <div className="bg-white rounded-[2rem] p-5 h-full border">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-blue-800">
                    {screen.title}
                  </h2>
                  <p className="text-gray-500 mt-1">{screen.subtitle}</p>
                </div>

                {screen.content}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-2xl p-6 shadow-lg border">
          <h2 className="text-2xl font-bold text-blue-800 mb-4">
            User Flow Map
          </h2>

          <div className="space-y-3 text-gray-700">
            <div>1. User Opens App</div>
            <div>↓</div>
            <div>2. Secure Login Authentication</div>
            <div>↓</div>
            <div>3. Home Dashboard</div>
            <div>↓</div>
            <div>4. Select Transaction Type</div>
            <div>↓</div>
            <div>5. Enter Recipient Details</div>
            <div>↓</div>
            <div>6. AI Fraud Verification</div>
            <div>↓</div>
            <div>7. Review Transaction Summary</div>
            <div>↓</div>
            <div>8. Confirm Payment</div>
            <div>↓</div>
            <div>9. Success Receipt + Notification</div>
          </div>
        </div>
      </div>
    </div>
  );
}
