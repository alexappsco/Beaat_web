'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';

export type PublicNavKey = 'home' | 'ads' | 'features' | 'packages' | 'help';

interface PublicHeaderProps {
  activeNav?: PublicNavKey;
}

const NAV_ITEMS: { key: PublicNavKey; label: string; href: string }[] = [
  { key: 'home', label: 'الرئيسية', href: '/' },
  { key: 'ads', label: 'تصفح الإعلانات', href: '/ads' },
  { key: 'features', label: 'المميزات', href: '/features' },
  { key: 'packages', label: 'الباقات', href: '/packages' },
  { key: 'help', label: 'المساعدة', href: '/help' },
];

export default function PublicHeader({ activeNav = 'home' }: PublicHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e2e8f0] bg-white">
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-0">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-[11px] bg-[#2563eb] text-white">
            <Icon icon="solar:tag-bold" width={20} height={20} />
          </div>
          <span className="text-[26px] font-bold leading-[40px] text-[#1e293b]">
            بيعات
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = item.key === activeNav;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`text-[15px] leading-[23px] transition-colors ${
                  isActive
                    ? 'font-semibold text-[#2563eb]'
                    : 'font-medium text-[#64748b] hover:text-[#1e293b]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/ads"
            aria-label="بحث"
            className="flex size-11 items-center justify-center rounded-[14px] border border-[#e2e8f0] bg-white text-[#1e293b] transition-colors hover:bg-[#f8fafc]"
          >
            <Icon icon="solar:magnifer-linear" width={20} height={20} />
          </Link>
          <Link
            href="/auth/login"
            className="flex h-11 items-center justify-center rounded-[14px] px-5 text-[15px] font-semibold leading-[23px] text-[#1e293b] transition-colors hover:bg-[#f8fafc]"
          >
            تسجيل الدخول
          </Link>
          <Link
            href="/auth/register"
            className="flex h-11 items-center justify-center rounded-[14px] bg-[#2563eb] px-5 text-[15px] font-semibold leading-[23px] text-white transition-colors hover:bg-[#1d4ed8]"
          >
            إنشاء حساب
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="القائمة"
          className="flex size-11 items-center justify-center rounded-[14px] border border-[#e2e8f0] bg-white text-[#1e293b] md:hidden"
        >
          <Icon
            icon={mobileOpen ? 'solar:close-circle-linear' : 'solar:hamburger-menu-linear'}
            width={22}
            height={22}
          />
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#e2e8f0] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = item.key === activeNav;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-2 text-[15px] ${
                    isActive
                      ? 'bg-[#eff6ff] font-semibold text-[#2563eb]'
                      : 'font-medium text-[#64748b]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-[#e2e8f0] pt-4">
            <Link
              href="/auth/login"
              className="flex h-11 items-center justify-center rounded-[14px] border border-[#e2e8f0] text-[15px] font-semibold text-[#1e293b]"
            >
              تسجيل الدخول
            </Link>
            <Link
              href="/auth/register"
              className="flex h-11 items-center justify-center rounded-[14px] bg-[#2563eb] text-[15px] font-semibold text-white"
            >
              إنشاء حساب
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
