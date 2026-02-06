import React, { useState } from "react";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { Head, usePage, Link } from "@inertiajs/react";
import Button from "@/Components/Dashboard/Button";
import {
    IconCirclePlus,
    IconDatabaseOff,
    IconPencilCog,
    IconTrash,
    IconLayoutGrid,
    IconList,
    IconPhoto,
    IconPackage,
} from "@tabler/icons-react";
import Search from "@/Components/Dashboard/Search";
import Table from "@/Components/Dashboard/Table";
import Pagination from "@/Components/Dashboard/Pagination";
import { getProductImageUrl } from "@/Utils/imageUrl";

const formatCurrency = (value = 0) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(value);

// ================= PRODUCT CARD =================
function ProductCard({ product }) {
    const lowStock = product.stock > 0 && product.stock <= 5;
    const outOfStock = product.stock === 0;

    return (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="relative aspect-square bg-slate-100 dark:bg-slate-800">
                {product.image ? (
                    <img
                        src={getProductImageUrl(product.image)}
                        alt={product.title}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <IconPhoto size={40} className="text-slate-400" />
                    </div>
                )}

                <div className="absolute top-2 right-2">
                    {outOfStock ? (
                        <span className="px-2 py-1 text-xs bg-danger-500 text-white rounded-full">
                            Habis
                        </span>
                    ) : lowStock ? (
                        <span className="px-2 py-1 text-xs bg-warning-500 text-white rounded-full">
                            Stok {product.stock}
                        </span>
                    ) : (
                        <span className="px-2 py-1 text-xs bg-slate-900/60 text-white rounded-full">
                            Stok {product.stock}
                        </span>
                    )}
                </div>
            </div>

            <div className="p-4">
                <span className="text-xs bg-primary-100 text-primary-600 px-2 py-0.5 rounded">
                    {product.category?.name}
                </span>

                <h3 className="mt-2 text-sm font-semibold">
                    {product.title}
                </h3>

                <p className="text-xs text-slate-500">{product.barcode}</p>

                <div className="flex justify-between mt-3">
                    <div>
                        <p className="text-xs text-slate-400">Beli</p>
                        <p className="text-sm">
                            {formatCurrency(product.buy_price)}
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-slate-400">Jual</p>
                        <p className="text-sm font-bold text-primary-600">
                            {formatCurrency(product.sell_price)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ================= MAIN =================
export default function Index({ products }) {
    const [viewMode, setViewMode] = useState("grid");

    return (
        <>
            <Head title="Produk" />

            {/* HEADER */}
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Produk</h1>
                    <p className="text-sm text-slate-500">
                        {products.total} produk
                    </p>
                </div>

                <Button
                    type="link"
                    icon={<IconCirclePlus size={18} />}
                    className="bg-primary-500 text-white"
                    label="Tambah Produk"
                    href={route("products.create")}
                />
            </div>

            {/* TOOLBAR */}
            <div className="mb-4 flex justify-between items-center">
                <Search
                    url={route("products.index")}
                    placeholder="Cari produk..."
                />

                <div className="flex gap-2">
                    <button onClick={() => setViewMode("grid")}>
                        <IconLayoutGrid />
                    </button>
                    <button onClick={() => setViewMode("list")}>
                        <IconList />
                    </button>
                </div>
            </div>

            {/* ===== SCROLL AREA (INI YANG DITAMBAH) ===== */}
            <div className="max-h-[70vh] overflow-y-auto pr-2">

                {products.data.length > 0 ? (
                    viewMode === "grid" ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                            {products.data.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>
                    ) : (
                        <Table.Card title="Data Produk">
                            <Table>
                                <Table.Thead>
                                    <tr>
                                        <Table.Th>No</Table.Th>
                                        <Table.Th>Produk</Table.Th>
                                        <Table.Th>Kategori</Table.Th>
                                        <Table.Th>Harga</Table.Th>
                                        <Table.Th>Stok</Table.Th>
                                        <Table.Th>Aksi</Table.Th>
                                    </tr>
                                </Table.Thead>
                                <Table.Tbody>
                                    {products.data.map((product, i) => (
                                        <tr key={product.id}>
                                            <Table.Td>{i + 1}</Table.Td>
                                            <Table.Td>{product.title}</Table.Td>
                                            <Table.Td>
                                                {product.category?.name}
                                            </Table.Td>
                                            <Table.Td>
                                                {formatCurrency(product.sell_price)}
                                            </Table.Td>
                                            <Table.Td>{product.stock}</Table.Td>
                                            <Table.Td>
                                                <div className="flex gap-2">
                                                    <Link
                                                        href={route(
                                                            "products.edit",
                                                            product.id
                                                        )}
                                                    >
                                                        <IconPencilCog size={16} />
                                                    </Link>
                                                    <Button
                                                        type="delete"
                                                        url={route(
                                                            "products.destroy",
                                                            product.id
                                                        )}
                                                        icon={<IconTrash size={16} />}
                                                    />
                                                </div>
                                            </Table.Td>
                                        </tr>
                                    ))}
                                </Table.Tbody>
                            </Table>
                        </Table.Card>
                    )
                ) : (
                    <div className="py-20 text-center text-slate-500">
                        Belum ada produk
                    </div>
                )}
            </div>

            {products.last_page !== 1 && (
                <Pagination links={products.links} />
            )}
        </>
    );
}

Index.layout = (page) => <DashboardLayout children={page} />;
