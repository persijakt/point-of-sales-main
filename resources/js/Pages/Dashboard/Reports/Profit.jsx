import React, { useEffect, useState } from "react";
import { Head, router } from "@inertiajs/react";
import DashboardLayout from "@/Layouts/DashboardLayout";
import InputSelect from "@/Components/Dashboard/InputSelect";
import Pagination from "@/Components/Dashboard/Pagination";
import {
    IconCoin,
    IconDatabaseOff,
    IconPercentage,
    IconReceipt,
    IconTrendingUp,
    IconFilter,
    IconX,
    IconSearch,
} from "@tabler/icons-react";

/* =======================
   Helpers
======================= */
const formatCurrency = (value = 0) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(value);

const paymentBadge = (method) => {
    if (!method) return "-";

    const value = method.toLowerCase();

    if (value === "cash" || value === "tunai") {
        return (
            <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-emerald-100 text-emerald-700">
                Tunai
            </span>
        );
    }

    if (value === "qris") {
        return (
            <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-purple-100 text-purple-700">
                QRIS
            </span>
        );
    }

    if (value === "transfer") {
        return (
            <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-blue-100 text-blue-700">
                Transfer
            </span>
        );
    }

    return (
        <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-100 text-slate-600">
            {method}
        </span>
    );
};

/* =======================
   Summary Card
======================= */
const SummaryCard = ({ title, value, description, icon, gradient }) => (
    <div className={`relative rounded-2xl p-5 text-white bg-gradient-to-br ${gradient}`}>
        <div className="absolute top-0 right-0 opacity-20">
            {React.cloneElement(icon, { size: 96 })}
        </div>
        <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
                <div className="p-2 bg-white/20 rounded-xl">
                    {React.cloneElement(icon, { size: 18 })}
                </div>
                <span className="text-sm font-medium">{title}</span>
            </div>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm opacity-80">{description}</p>
        </div>
    </div>
);

/* =======================
   Main Page
======================= */
const defaultFilters = {
    start_date: "",
    end_date: "",
    invoice: "",
    cashier_id: "",
    customer_id: "",
};

const ProfitReport = ({ transactions, summary, filters, cashiers, customers }) => {
    const [showFilters, setShowFilters] = useState(false);
    const [filterData, setFilterData] = useState({ ...defaultFilters, ...filters });
    const [selectedCashier, setSelectedCashier] = useState(null);
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    useEffect(() => {
        setSelectedCashier(
            cashiers.find((c) => String(c.id) === filters.cashier_id) || null
        );
        setSelectedCustomer(
            customers.find((c) => String(c.id) === filters.customer_id) || null
        );
    }, [filters, cashiers, customers]);

    const applyFilters = (e) => {
        e.preventDefault();
        router.get(route("reports.profits.index"), filterData, {
            preserveState: true,
            preserveScroll: true,
        });
        setShowFilters(false);
    };

    const resetFilters = () => {
        setFilterData(defaultFilters);
        setSelectedCashier(null);
        setSelectedCustomer(null);
        router.get(route("reports.profits.index"), defaultFilters, {
            replace: true,
        });
    };

    const rows = transactions?.data ?? [];
    const links = transactions?.links ?? [];

    const stats = {
        profit_total: summary?.profit_total ?? 0,
        average_profit: summary?.average_profit ?? 0,
        orders_count: summary?.orders_count ?? 0,
        margin: summary?.margin ?? 0,
        best_invoice: summary?.best_invoice ?? "-",
        best_profit: summary?.best_profit ?? 0,
    };

    return (
        <>
            <Head title="Laporan Keuntungan" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <IconCoin className="text-success-500" />
                            Laporan Keuntungan
                        </h1>
                        <p className="text-sm text-slate-500">
                            Analisis profit dan margin
                        </p>
                    </div>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl border"
                    >
                        <IconFilter size={18} />
                        Filter
                    </button>
                </div>

                {/* Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                    <SummaryCard
                        title="Total Profit"
                        value={formatCurrency(stats.profit_total)}
                        description="Akumulasi bersih"
                        icon={<IconCoin />}
                        gradient="from-emerald-500 to-emerald-700"
                    />
                    <SummaryCard
                        title="Rata-rata Profit"
                        value={formatCurrency(stats.average_profit)}
                        description={`${stats.orders_count} transaksi`}
                        icon={<IconTrendingUp />}
                        gradient="from-indigo-500 to-indigo-700"
                    />
                    <SummaryCard
                        title="Margin Kotor"
                        value={`${stats.margin}%`}
                        description="Profit vs penjualan"
                        icon={<IconPercentage />}
                        gradient="from-orange-500 to-orange-600"
                    />
                    <SummaryCard
                        title="Transaksi Terbaik"
                        value={stats.best_invoice}
                        description={formatCurrency(stats.best_profit)}
                        icon={<IconReceipt />}
                        gradient="from-cyan-500 to-cyan-700"
                    />
                </div>

                {/* Table */}
                {rows.length ? (
                    <div className="bg-white rounded-2xl border overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="px-4 py-3 text-left">No</th>
                                    <th className="px-4 py-3 text-left">Invoice</th>
                                    <th className="px-4 py-3 text-left">Tanggal</th>
                                    <th className="px-4 py-3 text-left">Kasir</th>
                                    <th className="px-4 py-3 text-left">Pembayaran</th>
                                    <th className="px-4 py-3 text-center">Item</th>
                                    <th className="px-4 py-3 text-right">Penjualan</th>
                                    <th className="px-4 py-3 text-right">Profit</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((trx, i) => (
                                    <tr key={trx.id} className="border-b last:border-0">
                                        <td className="px-4 py-3">{i + 1}</td>
                                        <td className="px-4 py-3 font-semibold">
                                            {trx.invoice}
                                        </td>
                                        <td className="px-4 py-3">
                                            {trx.created_at}
                                        </td>
                                        <td className="px-4 py-3">
                                            {trx.cashier?.name ?? "-"}
                                        </td>
                                        <td className="px-4 py-3">
                                            {paymentBadge(trx.payment_method)}
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            {trx.total_items}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            {formatCurrency(trx.grand_total)}
                                        </td>
                                        <td className="px-4 py-3 text-right font-semibold text-emerald-600">
                                            {formatCurrency(trx.total_profit)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-20 border rounded-2xl">
                        <IconDatabaseOff className="mx-auto mb-3 text-slate-400" />
                        Tidak ada data
                    </div>
                )}

                {links.length > 3 && <Pagination links={links} />}
            </div>
        </>
    );
};

ProfitReport.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
export default ProfitReport;
