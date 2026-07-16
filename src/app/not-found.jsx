'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function NotFound() {
  const { t, lang } = useLanguage();
  const isAr = lang === 'ar';

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-navy to-navy-dark" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* 404 Number */}
        <div className="mb-6">
          <span className="text-[8rem] sm:text-[10rem] font-extrabold leading-none tracking-tight gradient-text select-none">
            404
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
          {isAr ? 'الصفحة غير موجودة' : 'Page Not Found'}
        </h1>

        {/* Description */}
        <p className="text-text-secondary text-lg mb-10 leading-relaxed max-w-md mx-auto">
          {isAr
            ? 'عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.'
            : "Sorry, the page you're looking for doesn't exist or has been moved."}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="btn-accent text-base px-8 py-4 w-full sm:w-auto justify-center"
          >
            {isAr ? 'العودة للرئيسية' : 'Back to Home'} {isAr ? '\u2190' : '\u2192'}
          </Link>
          <Link
            href="/contact"
            className="btn-outline text-base px-8 py-4 w-full sm:w-auto justify-center"
          >
            {isAr ? 'تواصل معنا' : 'Contact Us'} {isAr ? '\u2190' : '\u2192'}
          </Link>
        </div>
      </div>
    </section>
  );
}
