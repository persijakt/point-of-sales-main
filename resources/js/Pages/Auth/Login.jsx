import { useEffect, useState } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import {
    IconShoppingCart,
    IconMail,
    IconLock,
    IconEye,
    IconEyeOff,
    IconLoader2,
} from "@tabler/icons-react";

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        return () => reset("password");
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route("login"));
    };

    return (
        <>
            <Head title="Masuk — POS" />

            {/* Background */}
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 px-4">
                
                {/* Login Card */}
                <div className="w-full max-w-md relative">
                    {/* Accent Glow */}
                    <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-primary-500/30 to-primary-700/30 blur-xl"></div>

                    <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl px-8 py-10">
                        {/* Header */}
                        <div className="text-center mb-10">
                            <div className="mx-auto mb-5 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg">
                                <IconShoppingCart size={30} className="text-white" />
                            </div>
                            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                                Warkop Saudi 25
                            </h1>
                            <p className="text-sm text-slate-500 mt-1">
                                Sistem Kasir Terintegrasi
                            </p>
                        </div>

                        {status && (
                            <div className="mb-6 rounded-xl bg-success-50 dark:bg-success-900/30 px-4 py-3 text-success-700 text-sm">
                                {status}
                            </div>
                        )}

                        {/* Form */}
                        <form onSubmit={submit} className="space-y-6">
                            {/* Email */}
                            <div>
                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 block">
                                    Email
                                </label>
                                <div className="relative">
                                    <IconMail
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                        className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-4 focus:ring-primary-500/30 focus:border-primary-500 transition"
                                        placeholder="email@kasir.com"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 block">
                                    Password
                                </label>
                                <div className="relative">
                                    <IconLock
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={data.password}
                                        onChange={(e) =>
                                            setData("password", e.target.value)
                                        }
                                        className="w-full h-12 pl-11 pr-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-4 focus:ring-primary-500/30 focus:border-primary-500 transition"
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                    >
                                        {showPassword ? (
                                            <IconEyeOff size={18} />
                                        ) : (
                                            <IconEye size={18} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center gap-2 text-slate-600">
                                    <input
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData("remember", e.target.checked)
                                        }
                                        className="rounded border-slate-300 text-primary-500"
                                    />
                                    Ingat sesi
                                </label>

                                {canResetPassword && (
                                    <Link
                                        href={route("password.request")}
                                        className="text-primary-600 font-medium"
                                    >
                                        Lupa password?
                                    </Link>
                                )}
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full h-12 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold tracking-wide hover:from-primary-600 hover:to-primary-700 focus:ring-4 focus:ring-primary-500/40 transition"
                            >
                                {processing ? "Memproses..." : "MASUK"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
