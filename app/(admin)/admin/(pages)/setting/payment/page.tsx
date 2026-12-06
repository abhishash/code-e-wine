
"use client";

import { useState } from "react";
import {
    CreditCard,
    Wallet,
    ShieldCheck,
    IndianRupee,
    Globe,
    CheckCircle2,
    Save,
    Eye,
    EyeOff,
    RefreshCw,
    Settings2,
} from "lucide-react";

interface GatewayType {
    enabled: boolean;
    publicKey: string;
    secretKey: string;
    mode: "test" | "live";
}

export default function PaymentSettings() {
    const [currency, setCurrency] = useState("INR");
    const [taxEnabled, setTaxEnabled] = useState(true);
    const [taxRate, setTaxRate] = useState("18");
    const [autoCapture, setAutoCapture] = useState(true);
    const [refundEnabled, setRefundEnabled] = useState(true);
    const [showSecrets, setShowSecrets] = useState(false);

    const [gateways, setGateways] = useState<Record<string, GatewayType>>({
        razorpay: {
            enabled: true,
            publicKey: "",
            secretKey: "",
            mode: "test",
        },
        stripe: {
            enabled: false,
            publicKey: "",
            secretKey: "",
            mode: "test",
        },
        paypal: {
            enabled: false,
            publicKey: "",
            secretKey: "",
            mode: "test",
        },
    });

    const [methods, setMethods] = useState({
        creditCard: true,
        debitCard: true,
        upi: true,
        netBanking: true,
        wallets: true,
        cod: false,
    });

    const updateGateway = (
        gateway: string,
        field: keyof GatewayType,
        value: string | boolean
    ) => {
        setGateways((prev) => ({
            ...prev,
            [gateway]: {
                ...prev[gateway],
                [field]: value,
            },
        }));
    };

    const Toggle = ({
        checked,
        onChange,
    }: {
        checked: boolean;
        onChange: (value: boolean) => void;
    }) => (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onChange(!checked)}
            className={`relative h-6 w-11 rounded-full transition ${checked ? "bg-blue-600" : "bg-gray-300"
                }`}
        >
            <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${checked ? "left-6" : "left-1"
                    }`}
            />
        </button>
    );

    const handleSave = async () => {
        try {
            const response = await fetch("/api/settings/payment", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    currency,
                    taxEnabled,
                    taxRate,
                    autoCapture,
                    refundEnabled,
                    gateways,
                    methods,
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to save payment settings");
            }

            alert("Payment settings saved successfully!");
        } catch (error) {
            console.error(error);
            alert("Unable to save payment settings");
        }
    };

    const gatewayList = [
        {
            id: "razorpay",
            name: "Razorpay",
            description: "Accept UPI, cards, net banking and wallets in India.",
            color: "bg-blue-50 text-blue-600",
            initial: "R",
        },
        {
            id: "stripe",
            name: "Stripe",
            description: "Accept global payments through cards and wallets.",
            color: "bg-purple-50 text-purple-600",
            initial: "S",
        },
        {
            id: "paypal",
            name: "PayPal",
            description: "Accept international payments using PayPal.",
            color: "bg-yellow-50 text-yellow-700",
            initial: "P",
        },
    ];

    const paymentMethods = [
        { id: "creditCard", label: "Credit Card" },
        { id: "debitCard", label: "Debit Card" },
        { id: "upi", label: "UPI Payments" },
        { id: "netBanking", label: "Net Banking" },
        { id: "wallets", label: "Digital Wallets" },
        { id: "cod", label: "Cash on Delivery" },
    ] as const;

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900">
                    Payment Settings
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Manage payment gateways, currencies, taxes and payment methods.
                </p>
            </div>

            {/* Payment Status */}
            <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                <div className="flex items-center gap-3">
                    <div className="rounded-full bg-green-100 p-3">
                        <ShieldCheck className="text-green-600" size={24} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-green-800">
                            Payment Configuration
                        </h3>
                        <p className="mt-1 text-sm text-green-700">
                            Configure and manage your payment processing services.
                        </p>
                    </div>
                </div>
            </div>

            {/* Currency Settings */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-blue-50 p-2">
                        <Globe className="text-blue-600" size={20} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Currency Settings
                        </h3>
                        <p className="text-sm text-gray-500">
                            Set your default payment currency.
                        </p>
                    </div>
                </div>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                    Default Currency
                </label>
                <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 md:max-w-sm"
                >
                    <option value="INR">INR - Indian Rupee (₹)</option>
                    <option value="USD">USD - US Dollar ($)</option>
                    <option value="EUR">EUR - Euro (€)</option>
                    <option value="GBP">GBP - British Pound (£)</option>
                </select>
            </div>

            {/* Payment Gateways */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-6 flex items-center gap-3">
                    <div className="rounded-lg bg-purple-50 p-2">
                        <CreditCard className="text-purple-600" size={20} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Payment Gateways
                        </h3>
                        <p className="text-sm text-gray-500">
                            Configure your third-party payment providers.
                        </p>
                    </div>
                </div>

                <div className="space-y-5">
                    {gatewayList.map((gateway) => (
                        <div
                            key={gateway.id}
                            className="rounded-xl border border-gray-200 p-5"
                        >
                            {/* Gateway Header */}
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className={`flex h-11 w-11 items-center justify-center rounded-lg text-lg font-bold ${gateway.color}`}>
                                        {gateway.initial}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">
                                            {gateway.name}
                                        </h4>
                                        <p className="text-xs text-gray-500">
                                            {gateway.description}
                                        </p>
                                    </div>
                                </div>

                                <Toggle
                                    checked={gateways[gateway.id].enabled}
                                    onChange={(value) =>
                                        updateGateway(gateway.id, "enabled", value)
                                    }
                                />
                            </div>

                            {gateways[gateway.id].enabled && (
                                <div className="mt-5 space-y-4 border-t border-gray-100 pt-5">

                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                                Public Key / Client ID
                                            </label>
                                            <input
                                                type="text"
                                                value={gateways[gateway.id].publicKey}
                                                onChange={(e) =>
                                                    updateGateway(gateway.id, "publicKey", e.target.value)
                                                }
                                                placeholder="Enter public key"
                                                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                                Secret Key / Client Secret
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type={showSecrets ? "text" : "password"}
                                                    value={gateways[gateway.id].secretKey}
                                                    onChange={(e) =>
                                                        updateGateway(gateway.id, "secretKey", e.target.value)
                                                    }
                                                    placeholder="Enter secret key"
                                                    className="w-full rounded-lg border border-gray-200 px-4 py-3 pr-12 text-sm outline-none focus:border-blue-500"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowSecrets(!showSecrets)}
                                                    className="absolute right-4 top-3 text-gray-400"
                                                    aria-label="Toggle secret visibility"
                                                >
                                                    {showSecrets ? <EyeOff size={18} /> : <Eye size={18} />}
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                                Environment
                                            </label>
                                            <select
                                                value={gateways[gateway.id].mode}
                                                onChange={(e) =>
                                                    updateGateway(gateway.id, "mode", e.target.value)
                                                }
                                                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm"
                                            >
                                                <option value="test">Test / Sandbox</option>
                                                <option value="live">Live / Production</option>
                                            </select>
                                        </div>

                                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${gateways[gateway.id].mode === "live"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-orange-100 text-orange-700"
                                            }`}>
                                            {gateways[gateway.id].mode === "live" ? "Live Mode" : "Test Mode"}
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        className="flex items-center gap-2 rounded-lg border border-blue-200 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
                                    >
                                        <RefreshCw size={15} />
                                        Test Connection
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Payment Methods */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-orange-50 p-2">
                        <Wallet className="text-orange-600" size={20} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Accepted Payment Methods
                        </h3>
                        <p className="text-sm text-gray-500">
                            Choose which payment options customers can use.
                        </p>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    {paymentMethods.map((method) => (
                        <div
                            key={method.id}
                            className="flex items-center justify-between rounded-lg border border-gray-100 p-4"
                        >
                            <span className="text-sm font-medium text-gray-700">
                                {method.label}
                            </span>
                            <Toggle
                                checked={methods[method.id]}
                                onChange={(value) =>
                                    setMethods((prev) => ({
                                        ...prev,
                                        [method.id]: value,
                                    }))
                                }
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Tax Settings */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-green-50 p-2">
                        <IndianRupee className="text-green-600" size={20} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Tax Configuration
                        </h3>
                        <p className="text-sm text-gray-500">
                            Configure tax preferences for transactions.
                        </p>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-800">
                            Enable Tax
                        </p>
                        <p className="text-xs text-gray-500">
                            Apply tax to customer transactions.
                        </p>
                    </div>
                    <Toggle checked={taxEnabled} onChange={setTaxEnabled} />
                </div>

                {taxEnabled && (
                    <div className="mt-5">
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Tax Rate (%)
                        </label>
                        <input
                            type="number"
                            min="0"
                            max="100"
                            step="0.01"
                            value={taxRate}
                            onChange={(e) => setTaxRate(e.target.value)}
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 md:max-w-sm"
                        />
                    </div>
                )}
            </div>

            {/* Transaction Preferences */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-indigo-50 p-2">
                        <Settings2 className="text-indigo-600" size={20} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Transaction Preferences
                        </h3>
                        <p className="text-sm text-gray-500">
                            Manage how payments and refunds are processed.
                        </p>
                    </div>
                </div>

                <div className="space-y-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-800">
                                Automatic Payment Capture
                            </p>
                            <p className="text-xs text-gray-500">
                                Automatically capture authorized payments.
                            </p>
                        </div>
                        <Toggle checked={autoCapture} onChange={setAutoCapture} />
                    </div>

                    <div className="border-t border-gray-100" />

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-800">
                                Enable Refunds
                            </p>
                            <p className="text-xs text-gray-500">
                                Allow eligible transactions to be refunded.
                            </p>
                        </div>
                        <Toggle checked={refundEnabled} onChange={setRefundEnabled} />
                    </div>
                </div>
            </div>

            {/* Save */}
            <div className="flex justify-end rounded-xl border border-gray-200 bg-white p-5">
                <button
                    onClick={handleSave}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700"
                >
                    <Save size={17} />
                    Save Payment Settings
                </button>
            </div>
        </div>
    );
}
