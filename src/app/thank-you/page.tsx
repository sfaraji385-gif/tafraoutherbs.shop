"use client";

import Image from "next/image";
import { useEffect } from "react";

export default function ThankYou() {
  useEffect(() => {
    // TikTok Pixel - Fire conversion event
    if (typeof window !== 'undefined' && (window as any).ttq) {
      (window as any).ttq.track('CompletePayment', {
        content_name: 'maachabat tafraout',
        value: 249,
        currency: 'MAD',
      });
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-white/85 backdrop-blur-md border-b-2 shadow-sm border-gray-100 py-3">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-center">
          <div className="flex items-center gap-3">
            <Image src="/logo.webp" alt="شعار maachabat tafraout" width={60} height={60} className="w-12 h-12 md:w-16 md:h-16 object-contain" />
            <h1 className="text-xl md:text-3xl font-black text-yellow-600 drop-shadow-sm tracking-tight">
              maachabat tafraout
            </h1>
          </div>
        </div>
      </header>

      {/* Thank You Content */}
      <main className="flex-grow flex items-center justify-center px-4 py-16" dir="rtl">
        <div className="bg-white rounded-3xl p-8 md:p-12 max-w-lg w-full text-center shadow-2xl border-[4px] border-yellow-500">
          {/* Success Icon */}
          <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-6 shadow-inner">
            <span className="text-5xl">✅</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-black text-[#5a001a] mb-4 leading-tight">
            شكراً لك!
          </h2>
          
          <h3 className="text-xl md:text-2xl font-bold text-yellow-600 mb-6">
            تم تسجيل طلبك بنجاح
          </h3>

          <div className="bg-gray-50 rounded-2xl p-6 mb-8 border-2 border-gray-100">
            <p className="text-gray-700 font-bold text-lg leading-relaxed mb-4">
              سيتصل بك أحد مستشارينا في أقرب وقت لتأكيد طلبك.
            </p>
            <div className="flex flex-col gap-3 text-right">
              <div className="flex items-center gap-3 text-gray-600 font-semibold">
                <span className="text-2xl">📦</span>
                <span>التوصيل مجاني لجميع المدن</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 font-semibold">
                <span className="text-2xl">💰</span>
                <span>الدفع عند الاستلام</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 font-semibold">
                <span className="text-2xl">⏰</span>
                <span>التوصيل خلال 24 إلى 48 ساعة</span>
              </div>
            </div>
          </div>

          <a
            href="/"
            className="inline-block w-full bg-[#5a001a] hover:bg-[#7a0022] text-white font-black text-xl py-4 rounded-xl shadow-lg transition-transform transform hover:scale-[1.02] active:scale-95"
          >
            العودة للصفحة الرئيسية
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#111111] text-gray-400 py-6 border-t-[6px] border-[#5a001a]">
        <div className="text-center">
          <p className="text-sm font-medium tracking-wide">
            &copy; {new Date().getFullYear()} <span className="text-yellow-600">maachabat tafraout</span>. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>
    </div>
  );
}
