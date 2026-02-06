import React, { useEffect, useMemo, useState } from "react";
import { Head, router } from "@inertiajs/react";
import DashboardLayout from "@/Layouts/DashboardLayout";
import InputSelect from "@/Components/Dashboard/InputSelect";
import Pagination from "@/Components/Dashboard/Pagination";
import {
    IconCoin,
    IconDatabaseOff,
    IconDiscount2,
    IconReceipt2,
    IconShoppingBag,
    IconTrendingUp,
    IconFilter,
    IconX,
    IconSearch,
} from "@tabler/icons-react";

/* =========================
   UTIL
========================= */
const formatCurrency = (value = 0) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(value);

const cast = (v) => (v === null || v === undefined ? "" : String(v));

const defaultFilterState = {
    start_date: "",
    end_date: "",
    invoice: "",
    cashier_id: "",
    customer_id: "",
};

/* =========================
   SUMMARY CARD
========================= */
const SummaryCard = ({ icon, title, value, description, gradient }) => (
    <div
        className={`relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br ${gradient} text-white shadow`}
    >
        <div className="absolute top-0 right-0 opacity-20">
            {React.cloneElement(icon, { size: 90 })}
        </div>
        <div className="relative">
            <div className="flex items-center gap-2 mb-2">
                <div className="p-2 bg-white/20 rounded-xl">
                    {React.cloneElement(icon, { size: 18 })}
                </div>
                <span className="text-sm font-medium">{title}</span>
            </div>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-xs opacity-80">{description}</p>
        </div>
    </div>
);

/* =========================
   PAGE
========================= */
const Sales = ({ transactions, summary, filters, cashiers, customers }) => {
    const [showFilters, setShowFilters] = useState(false);

    const [filterData, setFilterData] = useState({
        ...defaultFilterState,
        start_date: cast(filters?.start_date),
        end_date: cast(filters?.end_date),
        invoice: cast(filters?.invoice),
        cashier_id: cast(filters?.cashier_id),
        customer_id: cast(filters?.customer_id),
    });

    const cashierSelected = useMemo(
        () =>
            cashiers.find((c) => String(c.id) === filterData.cashier_id) ??
            null,
        [cashiers, filterData.cashier_id]
    );

    const customerSelected = useMemo(
        () =>
            customers.find((c) => String(c.id) === filterData.customer_id) ??
            null,
        [customers, filterData.customer_id]
    );

    const [selectedCashier, setSelectedCashier] =
        useState(cashierSelected);
    const [selectedCustomer, setSelectedCustomer] =
        useState(customerSelected);

    useEffect(() => setSelectedCashier(cashierSelected), [cashierSelected]);
    useEffect(
        () => setSelectedCustomer(customerSelected),
        [customerSelected]
    );

    const rows = transactions?.data || [];
    const links = transactions?.links || [];
    const currentPage = transactions?.current_page || 1;
    const perPage = transactions?.per_page
        ? Number(transactions.per_page)
        : rows.length || 1;

    const safeSummary = {
        orders_count: summary?.orders_count || 0,
        revenue_total: summary?.revenue_total || 0,
        discount_total: summary?.discount_total || 0,
        items_sold: summary?.items_sold || 0,
        profit_total: summary?.profit_total || 0,
        average_order: summary?.average_order || 0,
    };

    const summaryCards = [
        {
            title: "Pendapatan Bersih",
            value: formatCurrency(safeSummary.revenue_total),
            description: "Total setelah diskon",
            icon: <IconReceipt2 />,
            gradient: "from-primary-500 to-primary-700",
        },
        {
            title: "Total Profit",
            value: formatCurrency(safeSummary.profit_total),
            description: `Rata-rata ${formatCurrency(
                safeSummary.average_order
            )}`,
            icon: <IconCoin />,
            gradient: "from-success-500 to-success-700",
        },
        {
            title: "Item Terjual",
            value: safeSummary.items_sold.toLocaleString("id-ID"),
            description: `${safeSummary.orders_count} transaksi`,
            icon: <IconShoppingBag />,
            gradient: "from-accent-500 to-accent-700",
        },
        {
            title: "Diskon Diberikan",
            value: formatCurrency(safeSummary.discount_total),
            description: "Akumulasi promo",
            icon: <IconDiscount2 />,
            gradient: "from-warning-500 to-warning-600",
        },
    ];

    const applyFilters = (e) => {
        e.preventDefault();
        router.get(route("reports.sales.index"), filterData, {
            preserveState: true,
            preserveScroll: true,
        });
        setShowFilters(false);
    };

    const resetFilters = () => {
        router.get(route("reports.sales.index"), defaultFilterState, {
            replace: true,
        });
        setSelectedCashier(null);
        setSelectedCustomer(null);
    };

    return (
        <>
            <Head title="Laporan Penjualan" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        <IconTrendingUp className="text-primary-500" />
                        Laporan Penjualan
                    </h1>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="flex items-center gap-2 px-4 py-2 border rounded-xl"
                    >
                        <IconFilter size={18} />
                        Filter
                    </button>
                </div>

                {/* Summary */}
                <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {summaryCards.map((c) => (
                        <SummaryCard key={c.title} {...c} />
                    ))}
                </div>

                {/* TABLE */}
                {rows.length ? (
                    <div className="bg-white rounded-2xl border overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b text-xs uppercase text-slate-500">
                                    <th className="px-4 py-3">No</th>
                                    <th className="px-4 py-3">Invoice</th>
                                    <th className="px-4 py-3">Tanggal</th>
                                    <th className="px-4 py-3">Pelanggan</th>
                                    <th className="px-4 py-3">Kasir</th>
                                    <th className="px-4 py-3">Pembayaran</th>
                                    <th className="px-4 py-3 text-center">
                                        Item
                                    </th>
                                    <th className="px-4 py-3 text-right">
                                        Total
                                    </th>
                                    <th className="px-4 py-3 text-right">
                                        Profit
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((trx, i) => (
                                    <tr
                                        key={trx.id}
                                        className="border-b hover:bg-slate-50"
                                    >
                                        <td className="px-4 py-3">
                                            {i +
                                                1 +
                                                (currentPage - 1) * perPage}
                                        </td>
                                        <td className="px-4 py-3 font-semibold">
                                            {trx.invoice}
                                        </td>
                                        <td className="px-4 py-3">
                                            {trx.created_at}
                                        </td>
                                        <td className="px-4 py-3">
                                            {trx.customer?.name || "-"}
                                        </td>
                                        <td className="px-4 py-3">
                                            {trx.cashier?.name || "-"}
                                        </td>
                                        <td className="px-4 py-3">
                                            {trx.payment_method === "cash" && (
                                                <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                                                    Tunai
                                                </span>
                                            )}
                                            {trx.payment_method === "qris" && (
                                                <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-700">
                                                    QRIS
                                                </span>
                                            )}
                                            {["midtrans", "xendit"].includes(
                                                trx.payment_method
                                            ) && (
                                                <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
                                                    Online
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            {trx.total_items || 0}
                                        </td>
                                        <td className="px-4 py-3 text-right font-semibold">
                                            {formatCurrency(
                                                trx.grand_total
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-right text-success-600 font-semibold">
                                            {formatCurrency(
                                                trx.total_profit
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="py-16 text-center">
                        <IconDatabaseOff
                            size={40}
                            className="mx-auto text-slate-400"
                        />
                        <p className="mt-2 text-slate-500">
                            Tidak ada data transaksi
                        </p>
                    </div>
                )}

                {links.length > 3 && <Pagination links={links} />}
            </div>
        </>
    );
};

Sales.layout = (page) => <DashboardLayout children={page} />;

export default Sales;
