import React, { useState } from 'react';
import {
  ClipboardCheck,
  Coins,
  ExternalLink,
  Gavel,
  PackagePlus,
} from 'lucide-react';
import type {
  AllocationRecord,
  CostSheet,
  DeliveryRecord,
  DisputeLog,
  MemberProfile,
  OrderRecord,
  PayoutSummaryEntry,
} from '../types';
import { getStrings, type LangCode } from '../translations';
import { TopNavBar } from './TopNavBar';
import { WhatsAppPhone } from './WhatsAppPhone';

type SimMode = 'new_order' | 'finished_work' | 'my_pay' | 'ask_question';

interface Props {
  orders: OrderRecord[];
  activeOrder: OrderRecord | null;
  costSheet: CostSheet | null;
  allocations: AllocationRecord[];
  deliveries: DeliveryRecord[];
  payouts: PayoutSummaryEntry[];
  disputes: DisputeLog[];
  onSelectOrder: (orderId: string) => void;
  members: MemberProfile[];
  activeMemberId: string;
  onSelectMember: (memberId: string) => void;
  language: string;
  onSelectLanguage: (lang: LangCode) => void;
  onOrderCreated: (newOrderId: string) => void;
  onDataChanged: () => void;
}

export const WhatsAppSimPage: React.FC<Props> = ({
  orders,
  activeOrder,
  costSheet,
  allocations,
  deliveries,
  payouts,
  disputes,
  onSelectOrder,
  members,
  activeMemberId,
  onSelectMember,
  language,
  onSelectLanguage,
  onOrderCreated,
  onDataChanged,
}) => {
  const t = getStrings(language);
  const [simMode, setSimMode] = useState<SimMode>('new_order');

  const simModes: Array<{
    key: SimMode;
    label: string;
    description: string;
    icon: React.ReactNode;
  }> = [
    {
      key: 'new_order',
      label: t.waTab1,
      description: t.waTab1Desc,
      icon: <PackagePlus className="w-4 h-4" />,
    },
    {
      key: 'finished_work',
      label: t.waTab2,
      description: t.waTab2Desc,
      icon: <ClipboardCheck className="w-4 h-4" />,
    },
    {
      key: 'my_pay',
      label: t.waTab3,
      description: t.waTab3Desc,
      icon: <Coins className="w-4 h-4" />,
    },
    {
      key: 'ask_question',
      label: t.waTab4,
      description: t.waTab4Desc,
      icon: <Gavel className="w-4 h-4" />,
    },
  ];

  const handleModeSelect = (mode: (typeof simModes)[number]) => {
    setSimMode(mode.key);
    onSelectMember('m_sunita');
  };

  const activeSim = simModes.find((m) => m.key === simMode)!;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col">
      <TopNavBar
        language={language}
        onSelectLanguage={onSelectLanguage}
        orders={orders}
        activeOrderId={activeOrder?.order_id || ''}
        onSelectOrder={onSelectOrder}
        rightAction={
          <a
            href="/dashboard"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-white text-xs font-semibold transition whitespace-nowrap"
          >
            <span className="hidden sm:inline">{t.liveDashboard}</span>
            <span className="sm:hidden">Dashboard</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        }
      />

      <main className="max-w-5xl w-full mx-auto px-2.5 sm:px-6 py-3 sm:py-5 space-y-3 sm:space-y-4 flex-1 flex flex-col items-center">
        {/* 4 Voice Helper Tabs */}
        <div className="w-full max-w-2xl bg-white rounded-2xl border border-[#E7E2DA] shadow-sm p-1.5 sm:p-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {simModes.map((m) => (
            <button
              key={m.key}
              type="button"
              onClick={() => handleModeSelect(m)}
              className={`flex items-center justify-center gap-1.5 px-2 sm:px-3 py-2 rounded-xl text-[11px] sm:text-xs font-semibold transition ${
                simMode === m.key
                  ? 'bg-[#1B4332] text-white shadow-sm'
                  : 'bg-[#FAF8F5] text-stone-700 hover:bg-[#EFEAE2]'
              }`}
            >
              {m.icon}
              <span className="truncate">{m.label}</span>
            </button>
          ))}
        </div>

        <p className="hidden sm:block text-sm text-stone-600 text-center max-w-xl">{activeSim.description}</p>

        <div className="w-full flex justify-center">
          <WhatsAppPhone
            order={activeOrder}
            costSheet={costSheet}
            allocations={allocations}
            deliveries={deliveries}
            payouts={payouts}
            disputes={disputes}
            members={members}
            activeMemberId={activeMemberId}
            onSelectMember={onSelectMember}
            language={language}
            stage={simMode}
            onOrderCreated={onOrderCreated}
            onDataChanged={onDataChanged}
            emptyStart={true}
            hidePromptIdeas={true}
          />
        </div>
      </main>
    </div>
  );
};
