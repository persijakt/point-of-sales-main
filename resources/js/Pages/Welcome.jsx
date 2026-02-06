import { Head, Link } from "@inertiajs/react";
import {
    IconShoppingCart,
    IconReceipt,
    IconUsers,
    IconChartBar,
    IconBox,
    IconDeviceMobile,
    IconReportMoney,
    IconShieldLock,
} from "@tabler/icons-react";

export default function Welcome() {
    const features = [
        {
            icon: IconShoppingCart,
            title: "Transaksi Real-Time",
            desc: "Input pesanan langsung, stabil, dan cepat di jam rame",
        },
        {
            icon: IconReceipt,
            title: "Riwayat & Struk",
            desc: "Semua transaksi tercatat rapi dan bisa ditelusuri",
        },
        {
            icon: IconBox,
            title: "Manajemen Menu",
            desc: "Kelola menu, harga, dan status ketersediaan",
        },
        {
            icon: IconUsers,
            title: "Pelanggan",
            desc: "Catatan pelanggan tetap dan transaksi berulang",
        },
        {
            icon: IconChartBar,
            title: "Laporan Harian",
            desc: "Pantau omzet, performa kasir, dan penjualan",
        },
        {
            icon: IconReportMoney,
            title: "Multi Pembayaran",
            desc: "Tunai & QRIS terintegrasi",
        },
    ];

    return (
        <>
            <Head title="Warkop Saudi 25 — Internal POS" />

            <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
                {/* Navbar */}
                <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
                    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                                <IconShoppingCart size={22} className="text-white" />
                            </div>
                            <div className="leading-tight">
                                <div className="text-lg font-bold text-slate-900 dark:text-white">
                                    Warkop Saudi 25
                                </div>
                                <div className="text-xs text-slate-500">
                                    Internal POS System
                                </div>
                            </div>
                        </div>

                        <Link
                            href="/login"
                            className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl shadow-lg transition-all"
                        >
                            Masuk Sistem
                        </Link>
                    </div>
                </nav>

                {/* Hero */}
                <section className="pt-32 pb-24 px-6">
                    <div className="max-w-5xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 text-sm font-medium mb-6">
                            <IconShieldLock size={16} />
                            Sistem Internal — Akses Terbatas
                        </div>

                        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
                            Point of Sale
                            <span className="block mt-2 bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">
                                Warkop Saudi 25
                            </span>
                        </h1>

                        <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                            Sistem kasir internal untuk mengelola transaksi, menu,
                            dan laporan operasional Warkop Saudi 25 secara rapi,
                            cepat, dan terkontrol.
                        </p>

                        <div className="mt-12 flex justify-center">
                            <Link
                                href="/login"
                                className="px-10 py-4 text-base font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl shadow-xl shadow-primary-500/30 transition-all"
                            >
                                Masuk ke Dashboard
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section className="py-20 px-6 bg-white dark:bg-slate-900">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {features.map((feature, i) => (
                                <div
                                    key={i}
                                    className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-primary-200 dark:hover:border-primary-800 transition-all"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-4">
                                        <feature.icon size={24} className="text-white" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        {feature.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="py-8 px-6 border-t border-slate-200 dark:border-slate-800">
                    <div className="max-w-7xl mx-auto text-center text-sm text-slate-500">
                        © {new Date().getFullYear()} Warkop Saudi 25 — Internal Use Only
                    </div>
                </footer>
            </div>
        </>
    );
}
