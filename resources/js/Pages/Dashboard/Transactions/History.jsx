import React, { useEffect, useState } from "react";
import { Head, router, Link } from "@inertiajs/react";
import DashboardLayout from "@/Layouts/DashboardLayout";
import Pagination from "@/Components/Dashboard/Pagination";
import {
    IconDatabaseOff,
    IconSearch,
    IconHistory,
    IconReceipt,
    IconPrinter,
    IconFilter,
    IconX,
    IconTrash,
} from "@tabler/icons-react";

const defaultFilters = {
    invoice: "",
    start_date: "",
    end_date: "",
};

const formatCurrency = (value = 0) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(value);

const History = ({ transactions, filters }) => {
    const [filterData, setFilterData] = useState({
        ...defaultFilters,
        ...filters,
    });
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        setFilterData({
            ...defaultFilters,
            ...filters,
        });
    }, [filters]);

    const handleChange = (field, value) => {
        setFilterData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const applyFilters = (e) => {
        e.preventDefault();
        router.get(route("transactions.history"), filterData, {
            preserveScroll: true,
            preserveState: true,
        });
        setShowFilters(false);
    };

    const resetFilters = () => {
        setFilterData(defaultFilters);
        router.get(route("transactions.history"), defaultFilters, {
            replace: true,
        });
    };

    const handleDelete = (id) => {
        if (confirm("Yakin mau menghapus transaksi ini?")) {
            router.delete(route("transactions.destroy", id));
        }
    };

    const rows = transactions?.data ?? [];
    const links = transactions?.links ?? [];
    const currentPage = transactions?.current_page ?? 1;
    const perPage = Number(transactions?.per_page ?? rows.length ?? 1);

    const hasActiveFilters =
        filterData.invoice || filterData.start_date || filterData.end_date;

    return (
        <>
            <Head title="Riwayat Transaksi" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <IconHistory size={26} className="text-primary-500" />
                            Riwayat Transaksi
                        </h1>
                        <p className="text-sm text-slate-500">
                            {transactions?.total || 0} transaksi tercatat
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="px-4 py-2 rounded-xl border flex items-center gap-2 text-sm"
                        >
                            <IconFilter size={18} /> Filter
                        </button>

                        <Link
                            href={route("transactions.index")}
                            className="px-4 py-2 rounded-xl bg-primary-500 text-white flex items-center gap-2"
                        >
                            <IconReceipt size={18} />
                            Transaksi Baru
                        </Link>
                    </div>
                </div>

                {/* Filters */}
                {showFilters && (
                    <div className="bg-white rounded-2xl border p-5">
                        <form onSubmit={applyFilters} className="grid md:grid-cols-4 gap-4">
                            <input
                                type="text"
                                placeholder="Invoice"
                                value={filterData.invoice}
                                onChange={(e) =>
                                    handleChange("invoice", e.target.value)
                                }
                                className="h-11 px-4 rounded-xl border"
                            />
                            <input
                                type="date"
                                value={filterData.start_date}
                                onChange={(e) =>
                                    handleChange("start_date", e.target.value)
                                }
                                className="h-11 px-4 rounded-xl border"
                            />
                            <input
                                type="date"
                                value={filterData.end_date}
                                onChange={(e) =>
                                    handleChange("end_date", e.target.value)
                                }
                                className="h-11 px-4 rounded-xl border"
                            />
                            <div className="flex gap-2">
                                <button className="flex-1 h-11 rounded-xl bg-primary-500 text-white">
                                    Cari
                                </button>
                                {hasActiveFilters && (
                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                        className="h-11 px-4 rounded-xl border"
                                    >
                                        <IconX size={18} />
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                )}

                {/* Table */}
                {rows.length > 0 ? (
                    <div className="bg-white rounded-2xl border overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="px-4 py-3 text-left text-xs">No</th>
                                    <th className="px-4 py-3 text-left text-xs">Invoice</th>
                                    <th className="px-4 py-3 text-left text-xs">Tanggal</th>
                                    <th className="px-4 py-3 text-left text-xs">Kasir</th>
                                    <th className="px-4 py-3 text-left text-xs">Pelanggan</th>
                                    <th className="px-4 py-3 text-center text-xs">Item</th>

                                    {/* 🔥 PEMBAYARAN */}
                                    <th className="px-4 py-3 text-left text-xs">
                                        Pembayaran
                                    </th>

                                    <th className="px-4 py-3 text-right text-xs">Total</th>
                                    <th className="px-4 py-3 text-right text-xs">Profit</th>
                                    <th className="px-4 py-3"></th>
                                </tr>
                            </thead>

                            <tbody className="divide-y">
                                {rows.map((t, i) => (
                                    <tr key={t.id} className="hover:bg-slate-50">
                                        <td className="px-4 py-3 text-sm">
                                            {i + 1 + (currentPage - 1) * perPage}
                                        </td>
                                        <td className="px-4 py-3 font-semibold">
                                            {t.invoice}
                                        </td>
                                        <td className="px-4 py-3 text-sm">
                                            {t.created_at}
                                        </td>
                                        <td className="px-4 py-3 text-sm">
                                            {t.cashier?.name ?? "-"}
                                        </td>
                                        <td className="px-4 py-3 text-sm">
                                            {t.customer?.name ?? "Umum"}
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            {t.total_items}
                                        </td>

                                        {/* 🔥 BADGE PEMBAYARAN */}
                                        <td className="px-4 py-3">
                                            {t.payment_method === "cash" && (
                                                <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                                                    Tunai
                                                </span>
                                            )}

                                            {t.payment_method === "qris" && (
                                                <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-700">
                                                    QRIS
                                                </span>
                                            )}

                                            {["midtrans", "xendit"].includes(
                                                t.payment_method
                                            ) && (
                                                <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
                                                    Online
                                                    {t.payment_status ===
                                                        "pending" && (
                                                        <span className="ml-1 text-orange-600">
                                                            (Pending)
                                                        </span>
                                                    )}
                                                </span>
                                            )}
                                        </td>

                                        <td className="px-4 py-3 text-right font-semibold">
                                            {formatCurrency(t.grand_total)}
                                        </td>
                                        <td className="px-4 py-3 text-right text-green-600 font-semibold">
                                            {formatCurrency(t.total_profit)}
                                        </td>

                                        <td className="px-4 py-3 text-center">
                                            <div className="flex gap-2 justify-center">
                                                <Link
                                                    href={route(
                                                        "transactions.print",
                                                        t.invoice
                                                    )}
                                                >
                                                    <IconPrinter size={18} />
                                                </Link>
                                                <button
                                                    onClick={() =>
                                                        handleDelete(t.id)
                                                    }
                                                >
                                                    <IconTrash size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="py-16 text-center border rounded-2xl">
                        <IconDatabaseOff size={32} className="mx-auto mb-2" />
                        Belum ada transaksi
                    </div>
                )}

                {links.length > 3 && <Pagination links={links} />}
            </div>
        </>
    );
};

History.layout = (page) => <DashboardLayout children={page} />;

export default History;
