"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/config/site";
import {
  FullSiteContent,
  getDefaultSiteContent,
} from "@/lib/site-content";
import {
  NewsRecord,
  RoleRecord,
  SafeUser,
  ServiceRecord,
} from "@/lib/types";
import { NewsTab } from "@/components/dashboard/NewsTab";
import { ServicesTab } from "@/components/dashboard/ServicesTab";
import { SiteContentTab } from "@/components/dashboard/SiteContentTab";
import { UsersTab } from "@/components/dashboard/UsersTab";
import { RolesTab } from "@/components/dashboard/RolesTab";
import { ChangePasswordForm } from "@/components/ChangePasswordForm";

type TabKey =
  | "news"
  | "services"
  | "content"
  | "users"
  | "roles"
  | "security";

export function DashboardClient({ currentUser }: { currentUser: SafeUser }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("news");
  const [users, setUsers] = useState<SafeUser[]>([]);
  const [roles, setRoles] = useState<RoleRecord[]>([]);
  const [news, setNews] = useState<NewsRecord[]>([]);
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [servicesError, setServicesError] = useState<string | null>(null);
  const [siteContent, setSiteContent] = useState<FullSiteContent>(() =>
    getDefaultSiteContent()
  );
  const [contentError, setContentError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ msg: string; isError?: boolean } | null>(
    null
  );

  const notify = useCallback((msg: string, isError = false) => {
    setToast({ msg, isError });
  }, []);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [uRes, rRes, nRes, sRes, cRes] = await Promise.all([
        fetch("/api/admin/users", { cache: "no-store" }),
        fetch("/api/admin/roles", { cache: "no-store" }),
        fetch("/api/admin/news", { cache: "no-store" }),
        fetch("/api/admin/services", { cache: "no-store" }),
        fetch("/api/admin/site-content", { cache: "no-store" }),
      ]);

      const uData = (await uRes.json()) as {
        users?: SafeUser[];
        error?: string;
      };
      const rData = (await rRes.json()) as {
        roles?: RoleRecord[];
        error?: string;
      };
      const nData = (await nRes.json()) as {
        news?: NewsRecord[];
        error?: string;
      };
      const sData = (await sRes.json()) as {
        services?: ServiceRecord[];
        error?: string;
      };
      const cData = (await cRes.json()) as {
        content?: FullSiteContent;
        error?: string;
      };

      if (!uRes.ok || !rRes.ok || !nRes.ok) {
        notify(
          uData.error ||
            rData.error ||
            nData.error ||
            "Gagal memuat data dashboard.",
          true
        );
        return;
      }

      setUsers(uData.users || []);
      setRoles(rData.roles || []);
      setNews(nData.news || []);

      if (sRes.ok) {
        setServices(sData.services || []);
        setServicesError(null);
      } else {
        setServices([]);
        setServicesError(sData.error || "Tabel Services belum tersedia.");
      }

      if (cRes.ok && cData.content) {
        setSiteContent(cData.content);
        setContentError(null);
      } else {
        setContentError(cData.error || "Tabel SiteContent belum tersedia.");
      }
    } catch {
      notify("Gagal menghubungi server saat memuat data dashboard.", true);
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const tabs: { key: TabKey; label: string }[] = [
    { key: "news", label: `Berita (${news.length})` },
    { key: "services", label: `Layanan & Fasilitas (${services.length})` },
    { key: "content", label: "Konten Website Lainnya" },
    { key: "users", label: `Manajemen User (${users.length})` },
    { key: "roles", label: `Manajemen Role (${roles.length})` },
    { key: "security", label: "Ganti Password" },
  ];

  return (
    <div className="min-h-screen bg-light-surface flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin sm:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md overflow-hidden border border-light-outline-variant shrink-0">
              <Image
                src={siteConfig.logoPath}
                alt={`Logo ${siteConfig.name}`}
                width={36}
                height={36}
                unoptimized
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-title text-title-md text-light-on-surface block leading-none">
                Dashboard Admin
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {currentUser.name} ({currentUser.email})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="px-4 py-2 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high"
            >
              Lihat Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md hover:bg-light-tertiary-container"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin sm:px-8 py-8 flex flex-col gap-6">
        {/* Tabs */}
        <nav
          aria-label="Menu Dashboard"
          className="flex flex-wrap gap-2 border-b border-light-outline-variant pb-4"
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2.5 rounded-full font-label text-label-md transition-colors ${
                activeTab === tab.key
                  ? "bg-light-primary text-light-on-primary"
                  : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {toast && (
          <div
            role={toast.isError ? "alert" : "status"}
            className={`p-4 rounded-xl flex items-center justify-between gap-4 border ${
              toast.isError
                ? "bg-light-error-container text-light-on-error-container border-light-error/30"
                : "bg-light-secondary-container text-light-on-secondary-container border-light-secondary/30"
            }`}
          >
            <span className="font-body text-body-md">{toast.msg}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="font-label text-label-sm underline shrink-0"
            >
              Tutup
            </button>
          </div>
        )}

        {loading ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-10 text-center">
            <p className="font-body text-body-md text-light-on-surface-variant">
              Memuat data dari Google Spreadsheet...
            </p>
          </div>
        ) : (
          <>
            {activeTab === "news" && (
              <NewsTab news={news} onRefresh={fetchAll} onNotify={notify} />
            )}
            {activeTab === "services" && (
              <ServicesTab
                services={services}
                setupError={servicesError}
                onRefresh={fetchAll}
                onNotify={notify}
              />
            )}
            {activeTab === "content" && (
              <SiteContentTab
                content={siteContent}
                setupError={contentError}
                onRefresh={fetchAll}
                onNotify={notify}
              />
            )}
            {activeTab === "users" && (
              <UsersTab
                users={users}
                roles={roles}
                currentUserId={currentUser.id}
                onRefresh={fetchAll}
                onNotify={notify}
              />
            )}
            {activeTab === "roles" && (
              <RolesTab roles={roles} onRefresh={fetchAll} onNotify={notify} />
            )}
            {activeTab === "security" && (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-5">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Ganti Password Admin
                </h2>
                <ChangePasswordForm />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
