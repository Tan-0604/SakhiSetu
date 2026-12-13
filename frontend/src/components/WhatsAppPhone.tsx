import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  Check,
  CheckCheck,
  Lightbulb,
  Lock,
  Mic,
  MicOff,
  Pause,
  Play,
  Send,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import { api, speakText, stopSpeech } from '../api';
import type {
  AllocationRecord,
  CostSheet,
  DeliveryRecord,
  DisputeLog,
  MemberProfile,
  OrderRecord,
  PayoutSummaryEntry,
} from '../types';
import { getStrings, translateProduct } from '../translations';

export type WaStage = 'new_order' | 'finished_work' | 'my_pay' | 'ask_question';

export interface WaCostCard {
  order_id: string;
  product: string;
  duration_label: string;
  quantity: number;
  material_cost_per_piece: number;
  overhead_per_piece: number;
  group_reserve_per_piece: number;
  buyer_offer_per_piece: number;
  projected_labour_per_piece: number;
  cost_shortfall_per_piece?: number;
  distributable_labour_pool: number;
  min_labour_floor_per_piece: number;
  recommended_quote_per_piece: number;
  below_floor_warning: boolean;
  confirmed?: boolean;
}

export interface WaPayoutCard {
  order_id: string;
  member_id: string;
  member_name: string;
  unlocked: boolean;
  confirmed: boolean;
  pieces_summary: string;
  points?: number;
  rate_per_point?: number;
  total_rupees?: number;
  spoken_readback?: string;
}

export interface WaDisputeCard {
  member_name: string;
  reason: string;
  assigned_qty: number;
  declared_qty: number;
  confirmed_qty: number;
  checker_name: string;
}

export interface WaMessage {
  id: string;
  sender: 'member' | 'sakhisetu';
  senderLabel?: string;
  time: string;
  text: string;
  lang?: string;
  isVoiceNote?: boolean;
  duration?: string;
  hasPhoto?: boolean;
  costCard?: WaCostCard;
  payoutCard?: WaPayoutCard;
  disputeCard?: WaDisputeCard;
}

interface Props {
  order: OrderRecord | null;
  costSheet?: CostSheet | null;
  allocations?: AllocationRecord[];
  deliveries?: DeliveryRecord[];
  payouts?: PayoutSummaryEntry[];
  disputes?: DisputeLog[];
  members: MemberProfile[];
  activeMemberId: string;
  onSelectMember: (memberId: string) => void;
  language: string;
  onSelectLanguage?: (lang: string) => void;
  stage?: WaStage;
  onOrderCreated: (newOrderId: string) => void;
  onDataChanged: () => void;
  emptyStart?: boolean;
  hidePromptIdeas?: boolean;
}

const PROMPT_IDEAS = [
  'Order for 250 jute bags, 10 days, buyer offer ₹120',
  '80 silk sarees, 2 weeks, buyer offer ₹600',
  'Finished my 20 pieces',
  'How much did I earn?',
  'I made 22, not 20 — dispute!',
  'Houdu',
];

const WAVEFORM_BARS = [35, 65, 90, 50, 80, 100, 60, 40, 85, 70, 95, 50, 75, 45, 85, 60, 40];

function nowTime(): string {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function playLabelForLanguage(lang: string): string {
  if (lang.startsWith('kn')) return 'Play in Kannada';
  if (lang.startsWith('ta')) return 'Play in Tamil';
  if (lang.startsWith('hi')) return 'Play in Hindi';
  return 'Play Read-Back';
}

export const WhatsAppPhone: React.FC<Props> = ({
  order,
  costSheet = null,
  allocations = [],
  deliveries = [],
  payouts = [],
  disputes = [],
  members: _members,
  activeMemberId: _activeMemberId,
  onSelectMember: _onSelectMember,
  language,
  onSelectLanguage: _onSelectLanguage,
  stage = 'new_order',
  onOrderCreated,
  onDataChanged,
  emptyStart = false,
  hidePromptIdeas = false,
}) => {
  const t = getStrings(language);
  const orderId = order?.order_id || '';
  const orderNum = orderId.replace('ORD-', '');
  const durationText =
    order?.duration_label ||
    (order ? `${Math.max(1, Math.round(order.deadline_days / 7))} weeks` : '3 weeks');

  const [messagesByStage, setMessagesByStage] = useState<Record<WaStage, WaMessage[]>>({
    new_order: emptyStart
      ? []
      : [
          {
            id: 'init_1',
            sender: 'member',
            senderLabel: 'Sunita Devi (Leader)',
            time: '9:38 AM',
            isVoiceNote: true,
            duration: '0:14',
            lang: 'en-IN',
            text: 'Order for 150 kurtas, 3 weeks, standard cotton, buyer offer ₹200.',
          },
          {
            id: 'init_2',
            sender: 'sakhisetu',
            time: '9:38 AM',
            lang: 'en-IN',
            text: 'I parsed 150 kurtas, 3 weeks, buyer offer ₹200/piece. Here is your cost sheet:',
            costCard: {
              order_id: 'ORD-014',
              product: 'Cotton Kurtas',
              duration_label: '3 weeks',
              quantity: 150,
              material_cost_per_piece: 95,
              overhead_per_piece: 10,
              group_reserve_per_piece: 10,
              buyer_offer_per_piece: 200,
              projected_labour_per_piece: 85,
              cost_shortfall_per_piece: 0,
              distributable_labour_pool: 12750,
              min_labour_floor_per_piece: 60,
              recommended_quote_per_piece: 190,
              below_floor_warning: false,
              confirmed: true,
            },
          },
        ],
    finished_work: [],
    my_pay: [],
    ask_question: [],
  });
  const messages = messagesByStage[stage];
  const setStageMessages = (targetStage: WaStage, updater: (prev: WaMessage[]) => WaMessage[]) => {
    setMessagesByStage((prev) => ({
      ...prev,
      [targetStage]: updater(prev[targetStage]),
    }));
  };
  const setMessages = (updater: (prev: WaMessage[]) => WaMessage[]) => {
    setStageMessages(stage, updater);
  };

  const [input, setInput] = useState('');
  const [interimText, setInterimText] = useState('');
  const [showIdeas, setShowIdeas] = useState(false);
  const [listening, setListening] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const [sending, setSending] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [pinEntry, setPinEntry] = useState('1234');
  const [pinError, setPinError] = useState('');

  const endRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const recTimerRef = useRef<number | null>(null);
  const latestTranscriptRef = useRef('');

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const playBubbleAudio = (id: string, text: string, msgLang?: string) => {
    const targetLang = msgLang || language;
    if (playingId === id) {
      stopSpeech();
      setPlayingId(null);
      return;
    }
    void speakText(
      text,
      targetLang,
      () => setPlayingId(id),
      () => setPlayingId((cur) => (cur === id ? null : cur))
    );
  };

  const sendVoiceOrText = async (
    textToSend: string,
    asVoiceNote = true,
    durationStr = '0:12'
  ) => {
    if (!textToSend.trim()) return;
    setShowIdeas(false);
    const outMsg: WaMessage = {
      id: `m_${Date.now()}`,
      sender: 'member',
      senderLabel: t.leaderOperatorLabel,
      time: nowTime(),
      isVoiceNote: asVoiceNote,
      duration: durationStr,
      lang: language,
      text: textToSend,
    };
    setMessages((prev) => [...prev, outMsg]);
    setInput('');
    setInterimText('');
    setSending(true);

    try {
      const res = await api.parseVoiceIntent(textToSend, language, 'm_sunita', orderId, stage);
      if (res.new_order_id) {
        onOrderCreated(res.new_order_id);
      } else {
        onDataChanged();
      }

      // If member spoke "Yes / Haan / Aamam / Houdu", also confirm latest unlocked payout card
      if (res.parsed.intent === 'PAYOUT_CONFIRM') {
        const unlockedMsg = [...messages]
          .reverse()
          .find((m) => m.payoutCard && m.payoutCard.unlocked && !m.payoutCard.confirmed);
        if (unlockedMsg?.payoutCard) {
          await api.confirmPayout(
            unlockedMsg.payoutCard.order_id,
            unlockedMsg.payoutCard.member_id,
            pinEntry
          );
          onDataChanged();
          setMessages((prev) =>
            prev.map((m) =>
              m.id === unlockedMsg.id && m.payoutCard
                ? { ...m, payoutCard: { ...m.payoutCard, confirmed: true } }
                : m
            )
          );
        }
      }

      const botMsgId = `b_${Date.now()}`;
      const botMsg: WaMessage = {
        id: botMsgId,
        sender: 'sakhisetu',
        time: nowTime(),
        lang: language,
        text: res.spoken_reply,
      };

      if (res.card_type === 'COST_SHEET_CARD' && res.card_data) {
        const d = res.card_data;
        const qty = Number(d.quantity || 150);
        const offer = Number(d.buyer_offer_per_piece || 200);
        const projLabour = Math.max(0, Number(d.projected_labour_per_piece ?? 85));
        const shortfall = Math.max(0, Number(d.cost_shortfall_per_piece ?? 0));
        botMsg.costCard = {
          order_id: String(d.order_id || res.order_id),
          product: String(d.product || 'Garment Pieces'),
          duration_label: String(d.duration_label || `${d.deadline_weeks || 3} weeks`),
          quantity: qty,
          material_cost_per_piece: Number(d.material_cost_per_piece || 95),
          overhead_per_piece: Number(d.overhead_per_piece ?? 10),
          group_reserve_per_piece: Number(d.group_reserve_per_piece ?? Math.round(offer * 0.05 * 100) / 100),
          buyer_offer_per_piece: offer,
          projected_labour_per_piece: projLabour,
          cost_shortfall_per_piece: shortfall,
          distributable_labour_pool: Math.max(0, Number(d.distributable_labour_pool ?? Math.round(projLabour * qty))),
          min_labour_floor_per_piece: Number(d.min_labour_floor_per_piece || 60),
          recommended_quote_per_piece: Number(d.recommended_quote_per_piece || 190),
          below_floor_warning: Boolean(d.below_floor_warning),
        };
      } else if (res.card_type === 'PAYOUT_PIN_PROMPT') {
        const targetMid = String(res.card_data?.member_id || res.parsed.target_member_id || 'm_meena');
        const targetName =
          res.parsed.target_member_name ||
          _members.find((mm) => mm.member_id === targetMid)?.name ||
          'Meena';
        botMsg.payoutCard = {
          order_id: res.order_id,
          member_id: targetMid,
          member_name: targetName,
          unlocked: false,
          confirmed: false,
          pieces_summary: `${translateProduct(order?.product || 'Cotton Kurtas', language)}`,
        };
      } else if (res.card_type === 'DISPUTE_FIREWALL_CARD') {
        const d = res.card_data || {};
        botMsg.disputeCard = {
          member_name: String(d.member_name || res.parsed.target_member_name || 'Asha'),
          reason: String(d.reason || textToSend),
          assigned_qty: 20,
          declared_qty: Number(res.parsed.quantity || 22),
          confirmed_qty: 20,
          checker_name: 'Priya',
        };
      }

      setMessages((prev) => [...prev, botMsg]);
      playBubbleAudio(botMsgId, res.spoken_reply, language);
    } catch (err: unknown) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          sender: 'sakhisetu',
          time: nowTime(),
          lang: language,
          text: err instanceof Error ? err.message : 'Unable to process message.',
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleConfirmCostCard = async (msgId: string, card: WaCostCard, overrideQuote?: number) => {
    const offer = overrideQuote ?? card.buyer_offer_per_piece;
    await api.calculateCostSheet(card.order_id, {
      quantity: card.quantity,
      material_cost_per_piece: card.material_cost_per_piece,
      overhead_total: card.overhead_per_piece * card.quantity,
      buyer_offer_per_piece: offer,
      group_reserve_pct: 0.05,
      min_labour_floor_per_piece: card.min_labour_floor_per_piece,
      target_margin_pct: 0.15,
    });
    await api.approveCostSheet(
      card.order_id,
      card.below_floor_warning && !overrideQuote,
      overrideQuote ? undefined : 'Group accepted below-floor offer via WhatsApp'
    );
    onDataChanged();
    setMessages((prev) =>
      prev.map((m) =>
        m.id === msgId && m.costCard
          ? {
              ...m,
              costCard: {
                ...m.costCard,
                buyer_offer_per_piece: offer,
                below_floor_warning: overrideQuote ? false : m.costCard.below_floor_warning,
                confirmed: true,
              },
            }
          : m
      )
    );
  };

  const handleUnlockPayout = async (msgId: string, card: WaPayoutCard) => {
    setPinError('');
    try {
      await api.calculatePayouts(card.order_id);
    } catch {
      // already calculated or ok
    }
    try {
      const data = await api.privatePayoutReadback(card.order_id, card.member_id, pinEntry, language);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId && m.payoutCard
            ? {
                ...m,
                payoutCard: {
                  ...m.payoutCard,
                  unlocked: true,
                  confirmed: data.payout.confirmation_status === 'CONFIRMED',
                  points: data.payout.points,
                  rate_per_point: Math.round(
                    data.payout.distributable_pool / Math.max(1, data.payout.total_order_points)
                  ),
                  total_rupees: data.payout.calculated_share_rupees,
                  spoken_readback: data.spoken_readback,
                },
              }
            : m
        )
      );
      // Automatically play spoken read-back on PIN unlock
      playBubbleAudio(msgId, data.spoken_readback, language);
    } catch (e: unknown) {
      setPinError(e instanceof Error ? e.message : 'Verify deliveries first or check PIN (1234).');
    }
  };

  const handleConfirmPayout = async (msgId: string, card: WaPayoutCard) => {
    await api.confirmPayout(card.order_id, card.member_id, pinEntry);
    onDataChanged();
    setMessages((prev) =>
      prev.map((m) =>
        m.id === msgId && m.payoutCard
          ? { ...m, payoutCard: { ...m.payoutCard, confirmed: true } }
          : m
      )
    );
    const haanMsg = language.startsWith('ta')
      ? `ஆமாம்! ₹${card.total_rupees} சம்பளம் உறுதிப்படுத்தப்பட்டது.`
      : language.startsWith('kn')
      ? `ಹೌದು! ₹${card.total_rupees} ಸಂಬಳ ದೃಢಪಡಿಸಲಾಗಿದೆ.`
      : language.startsWith('hi')
      ? `हाँ! ₹${card.total_rupees} भुगतान पक्का हो गया।`
      : `Haan! Payout of ₹${card.total_rupees} is confirmed.`;
    playBubbleAudio(msgId, haanMsg, language);
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
  };

  const handleMic = () => {
    if (listening) {
      stopRecording();
      return;
    }

    const SpeechRec =
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;

    if (!SpeechRec) {
      setMessages((prev) => [
        ...prev,
        {
          id: `nomic_${Date.now()}`,
          sender: 'sakhisetu',
          time: nowTime(),
          lang: language,
          text: 'Microphone speech recognition is not supported in this browser; please type your message below.',
        },
      ]);
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rec = new (SpeechRec as any)();
    rec.lang = language;
    rec.interimResults = true;
    rec.continuous = false;
    recognitionRef.current = rec;
    latestTranscriptRef.current = '';

    setListening(true);
    setRecSeconds(0);
    setInterimText('');
    const startTime = Date.now();
    if (recTimerRef.current) window.clearInterval(recTimerRef.current);
    recTimerRef.current = window.setInterval(() => {
      setRecSeconds(Math.max(1, Math.round((Date.now() - startTime) / 1000)));
    }, 500);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (event: any) => {
      let combined = '';
      for (let i = 0; i < event.results.length; i++) {
        combined += event.results[i][0].transcript;
      }
      latestTranscriptRef.current = combined.trim();
      setInterimText(combined.trim());
    };

    rec.onerror = () => {
      setListening(false);
      if (recTimerRef.current) window.clearInterval(recTimerRef.current);
    };

    rec.onend = () => {
      setListening(false);
      if (recTimerRef.current) window.clearInterval(recTimerRef.current);
      const elapsed = Math.max(1, Math.round((Date.now() - startTime) / 1000));
      const dur = `0:${elapsed < 10 ? `0${elapsed}` : elapsed}`;
      const spoken = latestTranscriptRef.current;
      latestTranscriptRef.current = '';
      setInterimText('');
      setRecSeconds(0);
      if (spoken) {
        void sendVoiceOrText(spoken, true, dur);
      }
    };

    rec.start();
  };

  const activePlayLabel = t.waPlayLabel || playLabelForLanguage(language);
  const stageBadgeLabel =
    stage === 'finished_work'
      ? t.waTab2
      : stage === 'my_pay'
      ? t.waTab3
      : stage === 'ask_question'
      ? t.waTab4
      : t.waTab1;
  const stagePlaceholder =
    stage === 'finished_work'
      ? t.waStage2Placeholder
      : stage === 'my_pay'
      ? t.waStage3Placeholder
      : stage === 'ask_question'
      ? t.waStage4Placeholder
      : t.waStage1Placeholder;

  const stitchingAllocs = allocations.filter((a) => a.task_type === 'stitching' && !a.skipped_with_rotation_credit).slice(0, 5);
  const firstSister = stitchingAllocs[0];
  const secondSister = stitchingAllocs[1];
  const firstName = (firstSister?.member_name || 'Meena').split(' ')[0];
  const firstQty = firstSister?.allocated_pieces ?? 13;
  const secondName = (secondSister?.member_name || 'Asha').split(' ')[0];

  const stageQuickChips: string[] = !order
    ? stage === 'new_order'
      ? [t.chipStage1A]
      : []
    : stage === 'finished_work'
    ? [
        language.startsWith('ta')
          ? `${firstName} ${firstQty} துணிகளை முடித்தார்`
          : language.startsWith('kn')
          ? `${firstName} ${firstQty} ತುಂಡುಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದಾರೆ`
          : language.startsWith('hi')
          ? `${firstName} ने ${firstQty} पीस पूरे किए`
          : `${firstName} completed ${firstQty} pieces`,
        language.startsWith('ta')
          ? `பிரியா ${firstName} செய்த ${firstQty} துணிகளைச் சரிபார்த்தார்`
          : language.startsWith('kn')
          ? `ಪ್ರಿಯಾ ${firstName} ಅವರ ${firstQty} ತುಂಡುಗಳನ್ನು ಪರಿಶೀಲಿಸಿದ್ದಾರೆ`
          : language.startsWith('hi')
          ? `प्रिया ने ${firstName} के ${firstQty} पीस सत्यापित किए`
          : `Priya verified ${firstName}'s ${firstQty} pieces`,
      ]
    : stage === 'my_pay'
    ? [
        language.startsWith('ta')
          ? `${firstName} சம்பளம் எவ்வளவு?`
          : language.startsWith('kn')
          ? `${firstName} ಸಂಬಳ ಎಷ್ಟು?`
          : language.startsWith('hi')
          ? `${firstName} का भुगतान कितना है?`
          : `Check ${firstName}'s pay`,
        t.chipCheckAllPayouts,
        t.chipStage3B,
      ]
    : stage === 'ask_question'
    ? [
        language.startsWith('ta')
          ? `${secondName} எண்ணிக்கை அதிகம் என மறுபரிசீலனை`
          : language.startsWith('kn')
          ? `${secondName} ಎಣಿಕೆ ಹೆಚ್ಚು ಎಂದು ಮರು-ಪರಿಶೀಲನೆ`
          : language.startsWith('hi')
          ? `${secondName} की गिनती ज़्यादा है — दोबारा जांच`
          : `${secondName} says count is higher — re-check`,
        t.chipCheckActiveQuestions,
      ]
    : [t.chipStage1A, t.chipStage1B];
  const handleQuickVerify = async (deliv: DeliveryRecord) => {
    await api.verifyDelivery(deliv.delivery_id, 'm_priya', deliv.declared_qty, 0, 'A');
    onDataChanged();
  };
  const handleQuickConfirmPayout = async (p: PayoutSummaryEntry) => {
    await api.confirmPayout(p.order_id, p.member_id, pinEntry);
    onDataChanged();
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Authentic WhatsApp Frame (Single Leader Operator: Sunita Devi) */}
      <div className="w-full max-w-[440px] rounded-2xl sm:rounded-[2rem] border-2 sm:border-[6px] border-stone-900 bg-[#EFEAE2] shadow-lg sm:shadow-2xl overflow-hidden flex flex-col h-[calc(100dvh-14.5rem)] min-h-[460px] sm:h-[700px] relative">
        {/* WhatsApp Dark Teal Header */}
        <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-[#FAF8F5] border border-white/40 shrink-0 shadow-sm">
              <img
                src="/sakhisetu-avatar.jpg"
                alt="SakhiSetu Agent"
                className="w-full h-full object-cover object-[50%_34%] scale-[1.45]"
              />
            </div>
            <div>
              <div className="text-sm font-bold leading-tight">{t.brandName}</div>
              <div className="text-[11px] text-emerald-200 leading-tight">{t.waOnline}</div>
            </div>
          </div>
          <div className="text-[11px] bg-white/15 px-2.5 py-1 rounded-full font-medium">
            {t.leaderOperatorLabel}
          </div>
        </div>

        {/* Dynamic Pinned Order Context Banner (hidden when no order is selected) */}
        {order && (
          <div className="bg-[#FFF9E6] border-b border-amber-200/80 px-3 py-1.5 text-[11px] text-amber-950 font-medium flex items-center justify-between gap-2">
            <span className="truncate">
              📌 #{orderNum} · {order.quantity} {translateProduct(order.product, language)} ·{' '}
              {durationText}
            </span>
            <span className="text-[10px] bg-amber-200/70 text-amber-950 px-2 py-0.5 rounded-full font-semibold shrink-0">
              {stageBadgeLabel}
            </span>
          </div>
        )}

        {/* Chat Canvas (#EFEAE2) */}
        <div
          className="flex-1 overflow-y-auto px-3 py-3 space-y-2.5"
          style={{
            backgroundImage: 'radial-gradient(rgba(7, 94, 84, 0.06) 1px, transparent 0)',
            backgroundSize: '18px 18px',
          }}
        >
          <div className="flex justify-center">
            <div className="bg-[#FFEECD] text-[#54656F] text-[11px] px-3 py-1 rounded-lg shadow-sm text-center max-w-[90%]">
              🔒 {t.waE2E}
            </div>
          </div>

          {!order && messages.length === 0 && (
            <div className="rounded-xl border border-emerald-200 bg-white p-3.5 shadow-sm text-xs text-slate-700 leading-relaxed">
              {stage === 'new_order' ? t.waEmptyOrderPrompt : t.waNeedOrderFirst}
            </div>
          )}

          {/* Stage-Specific Live View Cards */}
          {order && stage === 'new_order' && costSheet && messages.length === 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-2.5 space-y-1.5 shadow-sm text-xs">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-800 border-b border-slate-200 pb-1">
                <span>
                  {t.costSheetTitle} · {costSheet.quantity} {translateProduct(order?.product || 'Cotton Kurtas', language)}
                </span>
                <span className="text-slate-500">{durationText}</span>
              </div>
              <div className="grid grid-cols-2 gap-y-1 text-[11px]">
                <span className="text-slate-500">{t.materials}:</span>
                <span className="text-right font-semibold">₹{costSheet.material_cost_per_piece} {t.perPieceUnit}</span>
                <span className="text-slate-500">{t.overheadLabel}:</span>
                <span className="text-right font-semibold">
                  ₹{costSheet.overhead_per_piece ?? Math.round((costSheet.overhead_total / Math.max(1, costSheet.quantity)) * 100) / 100} {t.perPieceUnit}
                </span>
                <span className="text-slate-500">{t.groupReserveLabel}:</span>
                <span className="text-right font-semibold">
                  ₹{costSheet.group_reserve_per_piece ?? Math.round((costSheet.group_reserve_total / Math.max(1, costSheet.quantity)) * 100) / 100} {t.perPieceUnit}
                </span>
                <span className="text-slate-500">{t.buyerOffer}:</span>
                <span className="text-right font-semibold">₹{costSheet.buyer_offer_per_piece} {t.perPieceUnit}</span>
                <span className="text-slate-500 font-semibold">{t.netLabourLabel}:</span>
                <span className={`text-right font-bold px-1.5 rounded ${costSheet.below_floor_warning ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                  ₹{Math.max(0, costSheet.projected_labour_per_piece)} {t.perPieceUnit}
                </span>
                <span className="text-slate-500">{t.totalWagesForSisters}:</span>
                <span className="text-right font-bold text-[#1B4332]">
                  ₹{Math.max(0, costSheet.distributable_labour_pool).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          )}

          {order && stage === 'finished_work' && (
            <div className="rounded-xl border border-emerald-200 bg-white p-2.5 space-y-2 shadow-sm text-xs">
              <div className="flex items-center justify-between text-[11px] font-bold text-[#1B4332] border-b border-slate-100 pb-1">
                <span>{t.workQualityCheckTitle}</span>
                <span className="text-[10px] text-slate-500">{t.rotatingCheckerLabel}: Priya</span>
              </div>
              <div className="space-y-1.5">
                {stitchingAllocs.map((a) => {
                  const memberDelivs = deliveries.filter((d) => d.member_id === a.member_id);
                  const latestDeliv = memberDelivs[memberDelivs.length - 1];
                  const doneQty = latestDeliv ? (latestDeliv.confirmed_qty ?? latestDeliv.declared_qty) : 0;
                  const isVerified = latestDeliv?.status === 'CONFIRMED';
                  const isDeclared = latestDeliv?.status === 'DECLARED';
                  return (
                    <div key={a.allocation_id} className="flex items-center justify-between gap-2 text-[11px] py-0.5">
                      <span className="font-semibold text-slate-800">
                        {a.member_name}: <span className="text-slate-600 font-normal">{doneQty} / {a.allocated_pieces} {t.pcsUnit}</span>
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${isVerified ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {isVerified ? t.verifiedTierALabel : t.pendingLabel}
                        </span>
                        {isDeclared && latestDeliv && (
                          <button
                            type="button"
                            onClick={() => void handleQuickVerify(latestDeliv)}
                            className="px-2 py-0.5 rounded-md bg-[#075E54] text-white text-[10px] font-semibold"
                          >
                            {t.verifyWithPriyaBtn}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {order && stage === 'my_pay' && (
            <div className="rounded-xl border border-emerald-200 bg-white p-2.5 space-y-2 shadow-sm text-xs">
              <div className="flex items-center justify-between text-[11px] font-bold text-[#1B4332] border-b border-slate-100 pb-1">
                <span>{t.payoutVoicePinTitle}</span>
                <span className="text-[10px] text-slate-500">PIN: 1234</span>
              </div>
              {payouts.length === 0 ? (
                <div className="text-[11px] text-slate-500">{t.waitingVoicePin}</div>
              ) : (
                <div className="space-y-1.5">
                  {payouts.slice(0, 5).map((p) => {
                    const isConfirmed = p.confirmation_status === 'CONFIRMED';
                    const estRupees = Math.max(
                      0,
                      Math.round(
                        p.calculated_share_rupees ??
                          (p.points / Math.max(1, p.total_order_points)) * p.distributable_pool
                      )
                    );
                    const pcsCount = p.verified_pieces ?? Math.round(p.points);
                    return (
                      <div key={p.payout_id} className="flex items-center justify-between gap-2 text-[11px] py-0.5">
                        <span className="font-semibold text-slate-800">
                          {p.member_name}{' '}
                          <span className="text-slate-500 font-normal">({pcsCount} {t.pcsUnit})</span> ·{' '}
                          <span className="text-[#1B4332]">₹{estRupees.toLocaleString('en-IN')}</span>
                        </span>
                        {isConfirmed ? (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                            {t.confirmedCheck}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => void handleQuickConfirmPayout(p)}
                            className="px-2 py-0.5 rounded-full bg-amber-100 hover:bg-emerald-600 hover:text-white text-amber-900 text-[10px] font-bold transition"
                          >
                            {t.provisionalLabel} · {t.yesConfirmBtn}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {order && stage === 'ask_question' && (
            <div className="rounded-xl border border-indigo-200 bg-white p-2.5 space-y-2 shadow-sm text-xs">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-950">
                <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>{t.safeRecheckTitle}</span>
              </div>
              <div className="rounded-lg bg-indigo-50 px-2.5 py-1.5 text-[11px] text-indigo-900 font-medium">
                {t.safeRecheckBanner}
              </div>
              {disputes.length === 0 ? (
                <div className="text-[11px] text-slate-500">{t.noQuestionsYet}</div>
              ) : (
                <div className="space-y-1">
                  {disputes.slice(0, 3).map((d) => (
                    <div key={d.dispute_id} className="flex items-center justify-between text-[11px] bg-slate-50 rounded-lg px-2 py-1">
                      <span className="truncate font-semibold text-slate-800">{d.raised_by_name}: {d.reason}</span>
                      <span className="ml-2 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-semibold shrink-0">
                        {d.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {messages.map((m) => {
            const isPlaying = playingId === m.id;
            const bubbleLang = m.lang || language;
            const bubblePlayLabel = playLabelForLanguage(bubbleLang);
            const audioScript =
              m.payoutCard?.unlocked && m.payoutCard.spoken_readback
                ? m.payoutCard.spoken_readback
                : m.text;

            return (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'member' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3 py-2 shadow-sm text-xs relative ${
                    m.sender === 'member'
                      ? 'bg-[#D9FDD3] text-slate-900 rounded-tr-none'
                      : 'bg-white text-slate-900 rounded-tl-none'
                  }`}
                >
                  {m.senderLabel && (
                    <div className="text-[10px] font-bold text-[#075E54] mb-0.5">
                      {m.senderLabel}
                    </div>
                  )}

                  {m.hasPhoto && (
                    <div className="mb-1.5 rounded-lg overflow-hidden border border-emerald-200 bg-amber-50">
                      <div className="h-24 bg-gradient-to-br from-amber-100 via-orange-50 to-emerald-100 flex flex-col items-center justify-center text-amber-900 p-2">
                        <Camera className="w-6 h-6 text-amber-700 mb-1" />
                        <span className="text-[11px] font-semibold">Batch Photo Attached</span>
                      </div>
                    </div>
                  )}

                  {m.isVoiceNote ? (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 min-w-[200px]">
                        <button
                          type="button"
                          onClick={() => playBubbleAudio(m.id, m.text, bubbleLang)}
                          className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm"
                        >
                          {isPlaying ? (
                            <Pause className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5 ml-0.5" />
                          )}
                        </button>
                        <div className="flex items-end gap-[2px] h-5 flex-1">
                          {WAVEFORM_BARS.map((h, i) => (
                            <span
                              key={i}
                              style={{ height: `${h}%` }}
                              className={`w-1 rounded-full ${
                                isPlaying ? 'bg-[#075E54] animate-pulse' : 'bg-emerald-600/50'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] text-slate-600 font-mono">
                          {m.duration || '0:14'}
                        </span>
                      </div>
                      <p className="italic text-[11px] text-slate-700 leading-snug">
                        &ldquo;{m.text}&rdquo;
                      </p>
                    </div>
                  ) : (
                    <p className="leading-relaxed text-slate-800">{m.text}</p>
                  )}

                  {/* Cost Sheet Card */}
                  {m.costCard && (
                    <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-800 border-b border-slate-200 pb-1">
                        <span>
                          {t.costSheetTitle} · {m.costCard.quantity} {translateProduct(m.costCard.product, language)}
                        </span>
                        <span className="text-slate-500">{m.costCard.duration_label}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-y-1 text-[11px]">
                        <span className="text-slate-500">{t.materials}:</span>
                        <span className="text-right font-semibold">
                          ₹{m.costCard.material_cost_per_piece} {t.perPieceUnit}
                        </span>
                        <span className="text-slate-500">{t.overheadLabel}:</span>
                        <span className="text-right font-semibold">
                          ₹{m.costCard.overhead_per_piece} {t.perPieceUnit}
                        </span>
                        <span className="text-slate-500">{t.groupReserveLabel}:</span>
                        <span className="text-right font-semibold">
                          ₹{m.costCard.group_reserve_per_piece} {t.perPieceUnit}
                        </span>
                        <span className="text-slate-500">{t.buyerOffer}:</span>
                        <span className="text-right font-semibold">
                          ₹{m.costCard.buyer_offer_per_piece} {t.perPieceUnit}
                        </span>
                        <span className="text-slate-500 font-semibold">{t.netLabourLabel}:</span>
                        <span
                          className={`text-right font-bold px-1.5 rounded ${
                            m.costCard.below_floor_warning
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          ₹{Math.max(0, m.costCard.projected_labour_per_piece)} {t.perPieceUnit}
                        </span>
                        <span className="text-slate-500">{t.totalWagesForSisters}:</span>
                        <span className="text-right font-bold text-[#1B4332]">
                          ₹{Math.max(0, m.costCard.distributable_labour_pool).toLocaleString('en-IN')}
                        </span>
                        <span className="text-slate-500">{t.minFloorLabel}:</span>
                        <span className="text-right font-semibold">
                          ₹{m.costCard.min_labour_floor_per_piece}
                        </span>
                      </div>

                      {m.costCard.below_floor_warning && !m.costCard.confirmed && (
                        <div className="bg-rose-50 border border-rose-200 rounded-lg p-2 text-[11px] text-rose-900 space-y-1.5">
                          {(m.costCard.cost_shortfall_per_piece ?? 0) > 0 && (
                            <div className="font-bold text-rose-700">
                              {t.costShortfallLabel}: ₹{m.costCard.cost_shortfall_per_piece} {t.perPieceUnit}
                            </div>
                          )}
                          <div className="flex items-center gap-1 font-bold">
                            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                            {t.underpricedWarningTitle} ₹{m.costCard.recommended_quote_per_piece}{t.perPieceUnit}
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                void handleConfirmCostCard(
                                  m.id,
                                  m.costCard!,
                                  m.costCard!.recommended_quote_per_piece
                                )
                              }
                              className="w-full py-1.5 rounded-lg bg-[#075E54] text-white font-semibold"
                            >
                              {t.updateOfferToBtn} ₹{m.costCard.recommended_quote_per_piece}
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleConfirmCostCard(m.id, m.costCard!)}
                              className="text-center text-[10px] underline text-rose-700 hover:text-rose-950 font-medium py-0.5"
                            >
                              {t.recordCounterOfferLink}
                            </button>
                          </div>
                        </div>
                      )}

                      {!m.costCard.below_floor_warning && !m.costCard.confirmed && (
                        <button
                          type="button"
                          onClick={() => void handleConfirmCostCard(m.id, m.costCard!)}
                          className="w-full mt-1 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-[11px] flex items-center justify-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" /> {t.yesConfirmBtn}
                        </button>
                      )}

                      {m.costCard.confirmed && (
                        <div className="text-[10px] font-semibold text-emerald-700 text-center pt-0.5">
                          {t.approvedAllocatedNote}
                        </div>
                      )}
                    </div>
                  )}

                  {/* PIN-Protected Payout Card */}
                  {m.payoutCard && (
                    <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 space-y-2">
                      {!m.payoutCard.unlocked ? (
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-800">
                            <Lock className="w-3.5 h-3.5 text-amber-600" />
                            {m.payoutCard.member_name} · {t.enterPinLabel}
                          </div>
                          <div className="flex gap-1.5">
                            <input
                              type="password"
                              maxLength={4}
                              value={pinEntry}
                              onChange={(e) => setPinEntry(e.target.value)}
                              className="w-24 px-2 py-1 border border-slate-300 rounded-lg font-mono text-center tracking-widest bg-white"
                            />
                            <button
                              type="button"
                              onClick={() => void handleUnlockPayout(m.id, m.payoutCard!)}
                              className="flex-1 py-1 rounded-lg bg-[#075E54] text-white font-semibold text-[11px]"
                            >
                              {t.unlockPayoutBtn}
                            </button>
                          </div>
                          {pinError && <div className="text-[10px] text-rose-600">{pinError}</div>}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="grid grid-cols-2 gap-y-1 text-[11px]">
                            <span className="text-slate-500">{t.orderLabel}:</span>
                            <span className="text-right font-semibold">{m.payoutCard.order_id}</span>
                            <span className="text-slate-500">{t.pointsEarnedLabel}</span>
                            <span className="text-right font-semibold">{m.payoutCard.points}</span>
                            <span className="text-slate-500">{t.rateLabel}</span>
                            <span className="text-right font-semibold">
                              ₹{m.payoutCard.rate_per_point}
                            </span>
                            <span className="text-slate-500 font-bold">{t.totalLabel}</span>
                            <span className="text-right font-extrabold text-sm text-emerald-800">
                              ₹{m.payoutCard.total_rupees?.toLocaleString('en-IN')}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                playBubbleAudio(
                                  m.id,
                                  m.payoutCard?.spoken_readback ||
                                    `₹${m.payoutCard?.total_rupees}`,
                                  language
                                )
                              }
                              className={`py-1.5 px-2 rounded-lg font-semibold text-[11px] flex items-center justify-center gap-1 transition ${
                                isPlaying
                                  ? 'bg-violet-600 text-white animate-pulse'
                                  : 'bg-violet-100 hover:bg-violet-200 text-violet-900'
                              }`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              {isPlaying ? t.waPlaying : activePlayLabel}
                            </button>
                            <button
                              type="button"
                              disabled={m.payoutCard.confirmed}
                              onClick={() => void handleConfirmPayout(m.id, m.payoutCard!)}
                              className="py-1.5 px-2 rounded-lg bg-[#075E54] hover:bg-[#064c44] text-white font-semibold text-[11px] disabled:opacity-60"
                            >
                              {m.payoutCard.confirmed ? t.payoutConfirmedBadge : t.confirmPayoutBtn}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Safe Dispute Audit Card */}
                  {m.disputeCard && (
                    <div className="mt-2 rounded-xl border border-indigo-200 bg-indigo-50/70 p-2.5 space-y-1 text-[11px]">
                      <div className="flex items-center justify-between font-bold text-indigo-950">
                        <span className="inline-flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                          Dispute Logged Safely
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          Trust Untouched
                        </span>
                      </div>
                      <div className="text-slate-700">
                        Assigned {m.disputeCard.assigned_qty} · Declared {m.disputeCard.declared_qty}{' '}
                        · Verified {m.disputeCard.confirmed_qty} · Checker:{' '}
                        {m.disputeCard.checker_name}
                      </div>
                    </div>
                  )}

                  {/* Visible Spoken Read-Back Audio Button on Every SakhiSetu Reply */}
                  {m.sender === 'sakhisetu' && (
                    <div className="mt-1.5 flex items-center justify-between gap-2 pt-1 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => playBubbleAudio(m.id, audioScript, bubbleLang)}
                        className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-lg transition ${
                          isPlaying
                            ? 'bg-violet-600 text-white animate-pulse'
                            : 'bg-violet-50 hover:bg-violet-100 text-violet-800'
                        }`}
                      >
                        <Volume2 className="w-3 h-3" />
                        {isPlaying ? t.waPlaying : (m.lang === language ? t.waPlayLabel : bubblePlayLabel)}
                      </button>
                      <span className="text-[10px] text-slate-400">{m.time}</span>
                    </div>
                  )}

                  {m.sender === 'member' && (
                    <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-slate-500">
                      <span>{m.time}</span>
                      <CheckCheck className="w-3 h-3 text-sky-500" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          <div ref={endRef} />
        </div>

        {/* Subtle Prompt Idea Popover */}
        {showIdeas && (
          <div className="absolute bottom-14 left-3 right-3 bg-white rounded-2xl border border-slate-200 shadow-xl p-2.5 space-y-1.5 z-20">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-bold text-slate-700">Try a voice message:</span>
              <button
                type="button"
                onClick={() => setShowIdeas(false)}
                className="text-[11px] text-slate-400 hover:text-slate-700"
              >
                Close
              </button>
            </div>
            <div className="flex flex-col gap-1">
              {PROMPT_IDEAS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendVoiceOrText(q, true)}
                  className="text-left text-xs px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-[#075E54] transition"
                >
                  &ldquo;{q}&rdquo;
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Live Recording Banner */}
        {listening && (
          <div className="bg-rose-50 border-t border-rose-200 px-3 py-1.5 flex items-center justify-between text-xs text-rose-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping" />
              <div className="flex items-end gap-[2px] h-4">
                {[50, 90, 60, 100, 70, 85, 45].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className="w-1 rounded-full bg-rose-500 animate-pulse"
                  />
                ))}
              </div>
              <span className="font-semibold">
                {t.waListening} · 0:{recSeconds < 10 ? `0${recSeconds}` : recSeconds}
              </span>
            </div>
            <button
              type="button"
              onClick={stopRecording}
              className="text-[11px] font-bold text-rose-700 hover:text-rose-950"
            >
              {t.waStopSend}
            </button>
          </div>
        )}

        {/* One-Tap Stage Quick-Reply Chips */}
        {stageQuickChips.length > 0 && (
          <div className="bg-[#EFEAE2] border-t border-[#E2DDD4] px-2.5 py-1.5 flex items-center gap-1.5 overflow-x-auto">
            {stageQuickChips.map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={sending}
                onClick={() => void sendVoiceOrText(chip, false)}
                className="px-2.5 py-1 rounded-full bg-white hover:bg-emerald-50 border border-emerald-200 text-[11px] font-medium text-[#075E54] whitespace-nowrap shrink-0 shadow-sm transition disabled:opacity-50"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        {/* Clean WhatsApp Bottom Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendVoiceOrText(input, false);
          }}
          className="bg-[#F0F2F5] px-2.5 py-2 flex items-center gap-1.5"
        >
          {!hidePromptIdeas && (
            <button
              type="button"
              onClick={() => setShowIdeas((v) => !v)}
              title="Need a prompt idea?"
              className={`px-2.5 py-2 rounded-full text-[11px] font-medium flex items-center gap-1 shrink-0 transition ${
                showIdeas
                  ? 'bg-amber-100 text-amber-900'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span className="hidden sm:inline">Ideas</span>
            </button>
          )}
          <input
            type="text"
            value={listening ? interimText || `${t.waListening}...` : input}
            readOnly={listening}
            onChange={(e) => setInput(e.target.value)}
            placeholder={stagePlaceholder}
            className={`flex-1 bg-white rounded-full px-3.5 py-2 text-xs border focus:outline-none ${
              listening ? 'border-rose-400 text-rose-800 italic' : 'border-slate-200'
            }`}
          />
          {input.trim() && !listening ? (
            <button
              type="submit"
              disabled={sending}
              className="w-9 h-9 rounded-full bg-[#075E54] text-white flex items-center justify-center shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleMic}
              className={`w-9 h-9 rounded-full text-white flex items-center justify-center shrink-0 transition ${
                listening ? 'bg-rose-600 animate-pulse' : 'bg-[#075E54]'
              }`}
              title={`Speak in ${language}`}
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          )}
        </form>
      </div>
    </div>
  );
};
