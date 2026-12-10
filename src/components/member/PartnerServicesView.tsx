import React, { useState } from "react";
import {
  Sparkles,
  MapPin,
  Ticket,
  ShieldCheck,
  X,
  Copy,
  Check,
} from "lucide-react";
import zonoLogo from "../../zono.png";
import refImage from "./REF.jpg";
import desImage from "./DES.jpg";
import zonoImage from "./ZONO2.jpg";
import amistedImage from "./AMISTED.jpg";
import yudaiImage from "./yudai-seikotsuin.webp";

interface PartnerStore {
  id: string;
  name: string;
  category: string;
  badge: string;
  description: string;
  benefit: string;
  howToUse: string;
  location: string;
  hours: string;
  icon: string | React.ReactNode;
  color: string;
  bgColor: string;
  imageUrl: string;
}

export default function PartnerServicesView() {
  const [selectedPartner, setSelectedPartner] = useState<PartnerStore | null>(
    null,
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const partners: PartnerStore[] = [
    {
      id: "store-1",
      name: "レフ関空泉佐野 by ベッセルホテルズ　外来入浴",
      category: "温浴施設・サウナ",
      badge: "リカバリー",
      description:
        "ハードなトレーニング後の筋肉を完璧に温冷交代浴デトックス。筋肉の疲労物質（乳酸）を素早く分解・排出し、自律神経を整え、心身をディープにリカバリーさせます",
      benefit: "1,000円→800円",
      howToUse:
        "受付にてGOATアプリの「会員マイページ（HOME）」画面をご提示ください。",
      location: "〒598-0007 大阪府泉佐野市上町三丁目11番21号",
      hours:
        "ご利用時間 15:00～24:30（25:00営業終了）/ 6:00～9:30（10:00営業終了）",
      icon: "♨️",
      color: "text-amber-600 bg-amber-50 border-amber-200",
      bgColor: "bg-amber-500",
      imageUrl: refImage,
    },
    {
      id: "store-2",
      name: "DESオンライン英語スクール",
      category: "オンライン英会話",
      badge: "スキルアップ",
      description:
        "GOATで自分を高めている会員様に英会話レッスンでより素晴らしい自分を高めていきましょう！講師は経験豊富な現役フィリピン人講師。講師と生徒のマンツーマン体制で学べます。",
      benefit: "月額が最大1500円OFF 無料体験レッスン",
      howToUse:
        "DESオンライン英会話スクールの公式ラインにGOAT会員とお伝えください！",
      location: "",
      hours: "",
      icon: "🗣️",
      color: "text-emerald-600 bg-emerald-50 border-emerald-200",
      bgColor: "bg-emerald-500",
      imageUrl: desImage,
    },
    {
      id: "store-3",
      name: "CAFE AND BAR SHISHA Amistad",
      category: "リフレッシュ",
      badge: "シーシャ",
      description:
        "JR和歌山駅から徒歩5分の好立地に最高のリラックス空間\n疲れた体をシーシャの香りでリフレッシュしてください。\n※特典を使う際はシーシャを1台以上注文された方に限ります。",
      benefit: "ワンドリンク無料\n※シーシャ1台以上の注文で適応。",
      howToUse:
        "こちらの会員画面を提示または会員カードを提示することで適応されます。",
      location: "〒640-8331 和歌山県和歌山市美園町４丁目31番７ 2階",
      hours: "20:00 〜 02:00 (木曜定休)",
      icon: "🍹",
      color: "text-rose-600 bg-rose-50 border-rose-200",
      bgColor: "bg-rose-500",
      imageUrl: amistedImage,
    },
    {
      id: "store-5",
      name: "ゆうだい整骨院",
      category: "整骨院・整体",
      badge: "会員限定",
      description:
        "日根野イオンの中にあるゆうだい整骨院の初回体験が64％OFFの3,980円になります。\n\n【内訳】\nAI分析カウンセリング（3,300円）\n初回全身整体（7,700円）\nさらに電磁パルスマシンを無料体験できます。",
      benefit: "初回特別価格 11,000円 → 3,980円（64％OFF）\n電磁パルスマシン体験無料",
      howToUse:
        "優待のご利用時に、こちらの会員画面を提示するか、会員カードをご提示ください。",
      location: "〒598-0021 大阪府泉佐野市日根野2496-1\nイオンモール日根野 2F",
      hours: "10:00〜19:00\n土曜日：10:00〜15:00\n定休日：水曜日・日曜日",
      icon: "🦴",
      color: "text-teal-600 bg-teal-50 border-teal-200",
      bgColor: "bg-teal-500",
      imageUrl: yudaiImage,
    },
    {
      id: "store-4",
      name: "TEAM ZONO",
      category: "トレーニングウェア",
      badge: "アパレル",
      description:
        "格闘家として活動している前薗渓の応援オリジナルアパレルです。\n応援の一環として着用していただけると嬉しいです！！",
      benefit: "全商品1000円OFF",
      howToUse:
        "いろんな種類がございますのでそのまま前薗にサイズやデザインをお聞きください。",
      location: "",
      hours: "",
      icon: "🥋",
      color: "text-violet-600 bg-violet-50 border-violet-200",
      bgColor: "bg-violet-500",
      imageUrl: zonoImage,
    },
  ];

  const handleCopyCode = (id: string, code: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent modal from trigger double handling
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-5xl mx-auto pb-24">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white rounded-2xl p-6 md:p-8 shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-yellow-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-emerald-500/15 rounded-full blur-3xl animate-pulse"></div>

        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs text-yellow-400 font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>GOAT PREMIUM PARTNERS</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            提携サービス・店舗優待
          </h1>
          <p className="text-sm text-gray-300 max-w-xl leading-relaxed">
            GOAT会員様だけが受けられる特別なラグジュアリー優待プログラムです。
            日々のトレーニング効果を高めるサウナや、良質な食事、コンディショニング整体をぜひご体験ください。
          </p>
          <div className="pt-1 flex items-center space-x-3 text-xs text-gray-400">
            <span className="flex items-center bg-white/5 px-2.5 py-1 rounded-md text-emerald-400 font-semibold border border-white/5">
              <ShieldCheck className="w-3.5 h-3.5 text-yellow-400 mr-1.5" />
              カードをクリックして詳細・コードを確認
            </span>
          </div>
        </div>
      </div>

      {/* Intro and Info text */}
      <div className="text-center md:text-left py-2">
        <h2 className="text-xl font-extrabold text-gray-900 flex items-center justify-center md:justify-start">
          <span className="w-1.5 h-6 bg-gradient-to-b from-gray-900 to-gray-600 rounded-full mr-2.5 block"></span>
          提携中のライフスタイルショップ
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          写真つきカードをタップまたはクリックすると、詳しい割引内容や利用コードが表示されます。
        </p>
      </div>

      {/* Main Grid: Card layout requested by user */}
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
        {partners.map((partner) => (
          <div
            key={partner.id}
            onClick={() => setSelectedPartner(partner)}
            className="group cursor-pointer bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Square Image Block (Ratio 1:1) */}
              <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
                <img
                  src={partner.imageUrl}
                  alt={partner.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Overlay Badge */}
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col space-y-1">
                  <span className="bg-black/75 backdrop-blur-sm text-white text-[9px] sm:text-[10px] uppercase font-bold px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded shadow-sm">
                    {partner.category}
                  </span>
                </div>

                <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3">
                  <span
                    className={`text-[9px] sm:text-[10px] font-extrabold px-1.5 py-0.5 sm:px-2.5 sm:py-1.5 rounded-full shadow bg-white text-gray-900`}
                  >
                    {partner.badge}
                  </span>
                </div>
              </div>

              {/* Text Area below the image */}
              <div className="p-2.5 sm:p-4 space-y-1 sm:space-y-2">
                <div className="flex items-center space-x-1 sm:space-x-1.5 text-[9px] sm:text-[11px] font-bold text-yellow-600 uppercase tracking-wider">
                  <span>{partner.icon}</span>
                  <span>SPECIAL OFFER</span>
                </div>

                <h3 className="font-extrabold text-xs sm:text-sm text-gray-900 leading-snug group-hover:text-blue-600 transition-colors line-clamp-1 sm:line-clamp-none">
                  {partner.name}
                </h3>

                {/* Short, light description requested: using line-clamp for neat 2 lines limit */}
                <p className="text-[10px] sm:text-xs text-gray-500 leading-relaxed line-clamp-2">
                  {partner.description}
                </p>
              </div>
            </div>

            {/* Quick Preview Benefit in card bottom */}
            <div className="px-2.5 pb-2.5 sm:px-4 sm:pb-4 pt-1">
              <div className="bg-gray-50 group-hover:bg-yellow-50/50 p-1.5 sm:p-2.5 rounded-xl border border-gray-100 group-hover:border-yellow-200/50 flex items-center justify-between transition-colors">
                <div className="flex items-center space-x-1 sm:space-x-1.5 min-w-0">
                  <Ticket className="w-3.5 h-3.5 text-gray-700 group-hover:text-amber-500 flex-shrink-0" />
                  <span className="text-[10px] sm:text-[11px] font-bold text-gray-800 truncate">
                    {partner.benefit.split("\n")[0]}
                  </span>
                </div>
                <span className="text-[10px] text-blue-600 font-extrabold flex-shrink-0 ml-1">
                  ➔
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Beautiful modal component containing everything, zooming in. */}
      {selectedPartner && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in"
          onClick={() => setSelectedPartner(null)}
        >
          <div
            className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-xl w-full mx-auto animate-scale-up border border-gray-100"
            onClick={(e) => e.stopPropagation()} // stop auto close when tapping modal body
          >
            {/* Modal Image Header & Close Button */}
            <div className="relative h-48 md:h-64 overflow-hidden">
              <img
                src={selectedPartner.imageUrl}
                alt={selectedPartner.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"></div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedPartner(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/85 text-white p-2 rounded-full backdrop-blur-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] tracking-wider uppercase font-extrabold bg-blue-600 text-white px-2.5 py-1 rounded mb-1.5 inline-block">
                  {selectedPartner.category}
                </span>
                <h3 className="text-xl md:text-2xl font-black tracking-tight leading-tight drop-shadow-sm">
                  {selectedPartner.name}
                </h3>
              </div>
            </div>

            {/* Modal Details Content */}
            <div className="p-5 md:p-6 space-y-5">
              {/* Benefit Highlight (Massive text for easy understanding) */}
              <div className="p-4 rounded-xl border border-yellow-200 bg-amber-50/50 space-y-1.5 shadow-sm">
                <div className="flex items-center space-x-2 text-amber-600">
                  <Ticket className="w-5 h-5 flex-shrink-0" />
                  <span className="text-xs uppercase font-extrabold tracking-widest text-amber-700">
                    会員証限定の極上特典
                  </span>
                </div>
                <div className="text-base md:text-lg font-black text-gray-900 leading-snug whitespace-pre-line">
                  {selectedPartner.benefit.split("\n").map((line, idx) => {
                    if (line.trim().startsWith("※")) {
                      return (
                        <div
                          key={idx}
                          className="text-xs text-gray-500 font-medium mt-1"
                        >
                          {line}
                        </div>
                      );
                    }
                    return <div key={idx}>{line}</div>;
                  })}
                </div>
              </div>

              {/* In-depth descriptions */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block">
                  詳しいサービス紹介
                </span>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-normal whitespace-pre-line">
                  {selectedPartner.description}
                </p>
              </div>

              {/* Usage Instructions */}
              <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block">
                  優待のご利用手順
                </span>
                <p className="text-xs text-gray-700 font-semibold leading-relaxed whitespace-pre-line">
                  {selectedPartner.howToUse}
                </p>

                {/* Specific promo code actions if present */}
                {selectedPartner.id === "store-4" && (
                  <div className="pt-2">
                    <button
                      onClick={(e) =>
                        handleCopyCode(selectedPartner.id, "GOATGEAR10", e)
                      }
                      className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-gray-900 text-white hover:bg-gray-800 text-xs font-bold transition-all"
                    >
                      {copiedId === selectedPartner.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>コードをコピーしました！</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>コードをコピー（GOATGEAR10）</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {/* Quick Specs: Store details */}
              {(selectedPartner.location || selectedPartner.hours) && (
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100 text-[11px] text-gray-500">
                  {selectedPartner.location && (
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase font-bold tracking-wider text-gray-400 block">
                        店舗所在地
                      </span>
                      <div className="flex items-start">
                        <MapPin className="w-3.5 h-3.5 text-red-400 mr-1 flex-shrink-0 mt-0.5" />
                        <span className="leading-normal">
                          {selectedPartner.location}
                        </span>
                      </div>
                    </div>
                  )}
                  {selectedPartner.hours && (
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase font-bold tracking-wider text-gray-400 block">
                        優待利用時間
                      </span>
                      <div className="flex items-center space-x-1">
                        <span className="text-base leading-none">🕒</span>
                        <span className="leading-normal">
                          {selectedPartner.hours}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Back button */}
              <button
                onClick={() => setSelectedPartner(null)}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-extrabold py-3 rounded-xl transition-all tracking-wide text-center uppercase"
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Powered By Zono Footer */}
      <div className="flex flex-col items-center justify-center mt-12 mb-8 opacity-90 transition-opacity duration-500">
        <div className="relative mb-3 flex flex-col items-center">
          <div className="bg-white text-gray-800 text-xs sm:text-sm py-2 px-4 rounded-2xl sm:rounded-full shadow-lg border border-gray-100 font-bold z-10 max-w-[280px] sm:max-w-none text-center mb-2 relative animate-bounce-slow leading-relaxed">
            提携サービスを賢く使って、モチベーションを高めよう！♨️🥗
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-b border-r border-gray-100 rotate-45"></div>
          </div>
          <img
            src={zonoLogo}
            alt="Zono"
            className="h-24 md:h-32 object-contain drop-shadow-xl"
          />
        </div>
        <p className="text-xs text-gray-400 font-bold tracking-widest uppercase mt-2 bg-white/80 px-4 py-1 rounded-full">
          Powered By Zono
        </p>
      </div>
    </div>
  );
}
