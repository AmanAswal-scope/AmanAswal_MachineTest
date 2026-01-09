import { useState } from "react";
import Header from "../components/Header";
import AccountForm from "../components/AccountForm";

function MyAccount() {
  const [activeTab, setActiveTab] = useState("account");

  return (
    <>
      <Header />

      <div className="container py-5 text-white">
        <h3 className="mb-4">My Account</h3>

        {/* Styled Tabs (Step 30) */}
        <div className="account-tabs mb-5">
          <span
            className={`tab-item ${
              activeTab === "account" ? "active-tab" : ""
            }`}
            onClick={() => setActiveTab("account")}
          >
            My Account
          </span>

          <span
            className={`tab-item ${
              activeTab === "wallet" ? "active-tab" : ""
            }`}
            onClick={() => setActiveTab("wallet")}
          >
            Wallet
          </span>

          <span
            className={`tab-item ${
              activeTab === "transactions" ? "active-tab" : ""
            }`}
            onClick={() => setActiveTab("transactions")}
          >
            All Transactions
          </span>

          <span
            className={`tab-item ${
              activeTab === "affiliates" ? "active-tab" : ""
            }`}
            onClick={() => setActiveTab("affiliates")}
          >
            My Affiliates
          </span>
        </div>

        {/* Tab Content */}
        {activeTab === "account" && (
          <div className="account-card p-5 rounded">
            <AccountForm />
          </div>
        )}

        {activeTab === "wallet" && <p>Wallet Content</p>}
        {activeTab === "transactions" && <p>Transactions Content</p>}
        {activeTab === "affiliates" && <p>Affiliates Content</p>}
      </div>
    </>
  );
}

export default MyAccount;
