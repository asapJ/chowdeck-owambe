import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ASO_EBI_OPTIONS,
  DEMO_GUESTS,
  EVENT_INFO,
  LAGOS_ZONES,
  MEAL_OPTIONS,
  REGISTRY_ITEMS,
} from './data/eventData';
import type { OwambeState, StepId } from './types/owambe';
import { TopBar } from './components/TopBar';
import { StepNav } from './components/StepNav';
import { GuestLedger } from './components/GuestLedger';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { InviteScreen } from './components/screens/InviteScreen';
import { RsvpScreen } from './components/screens/RsvpScreen';
import { AsoEbiScreen } from './components/screens/AsoEbiScreen';
import { GiftingScreen } from './components/screens/GiftingScreen';
import { CheckoutSummaryScreen } from './components/screens/CheckoutSummaryScreen';
import { PassScreen } from './components/screens/PassScreen';

const INITIAL_STATE: OwambeState = {
  currentStep: 1,
  scheduleId: 'reception',
  guestName: 'Tunde Bakare',
  guestPhone: '+234 803 456 7890',
  attending: true,
  meal: MEAL_OPTIONS[0],
  fabricId: 'lace',
  deliveryMode: 'relay',
  lagosZone: 'Lekki Phase 1',
  deliveryAddress: '14 Admiralty Way, Lekki Phase 1',
  giftMode: 'cash',
  cashAmount: 50000,
  blessingNote: 'Wishing you both a lifetime of joy and peace!',
  coverFee: true,
  registryItemId: null,
};

export const App: React.FC = () => {
  const [state, setState] = useState<OwambeState>(INITIAL_STATE);
  const [isPaid, setIsPaid] = useState<boolean>(false);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({
    message: '',
    visible: false,
  });
  const toastTimerRef = useRef<number | null>(null);
  const demoIndexRef = useRef<number>(0);

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Keep the footer's height in sync with the full page header.
  useEffect(() => {
    const syncHeaderHeight = () => {
      const header = document.querySelector<HTMLElement>('.site-header');
      if (header) {
        document.documentElement.style.setProperty(
          '--header-total-h',
          `${header.getBoundingClientRect().height}px`
        );
      }
    };
    syncHeaderHeight();
    window.addEventListener('resize', syncHeaderHeight);
    document.fonts?.ready.then(syncHeaderHeight);
    return () => window.removeEventListener('resize', syncHeaderHeight);
  }, []);

  const goToStep = useCallback((step: StepId) => {
    setState((prev) => ({ ...prev, currentStep: step }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const asoTotal = useMemo(() => {
    const fabric = ASO_EBI_OPTIONS.find((item) => item.id === state.fabricId);
    if (!fabric || fabric.price === 0) return 0;
    if (state.deliveryMode !== 'relay') return fabric.price;
    const zone = LAGOS_ZONES.find((z) => z.name === state.lagosZone);
    return fabric.price + (zone?.fee ?? 3500);
  }, [state.fabricId, state.deliveryMode, state.lagosZone]);

  const grandTotal = useMemo(() => {
    let giftTotal = 0;
    if (state.giftMode === 'cash' && state.cashAmount > 0) {
      const fee = state.coverFee ? Math.round(state.cashAmount * 0.02) : 0;
      giftTotal = state.cashAmount + fee;
    } else if (state.giftMode === 'chowstore' && state.registryItemId) {
      const item = REGISTRY_ITEMS.find((r) => r.id === state.registryItemId);
      giftTotal = item?.price ?? 0;
    }
    return asoTotal + giftTotal;
  }, [asoTotal, state.giftMode, state.cashAmount, state.coverFee, state.registryItemId]);

  useEffect(() => {
    setIsPaid(false);
  }, [grandTotal]);

  const isStep5Unlocked = state.currentStep === 5 && (grandTotal === 0 || isPaid);
  const showPassCard = isStep5Unlocked && state.attending;

  const handleCantMakeIt = () => {
    setState((prev) => ({
      ...prev,
      attending: false,
      fabricId: 'none',
      currentStep: 4,
    }));
    showToast('Switched to Sending Blessings mode');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAutofillDemo = () => {
    const pick = DEMO_GUESTS[demoIndexRef.current % DEMO_GUESTS.length];
    demoIndexRef.current += 1;
    setState((prev) => ({
      ...prev,
      guestName: pick.name,
      guestPhone: pick.phone,
    }));
    showToast(`Filled sample guest: ${pick.name}`);
  };

  const handleSkipAsoEbi = () => {
    setState((prev) => ({
      ...prev,
      fabricId: 'none',
      currentStep: 4,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSkipGifting = () => {
    setState((prev) => ({
      ...prev,
      cashAmount: 0,
      registryItemId: null,
      currentStep: 5,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompletePass = () => {
    if (grandTotal === 0) {
      showToast(
        state.attending
          ? 'Confirmed! Entry pass generated.'
          : 'Blessings sent to Tobi & Ada.'
      );
    }
    goToStep(5);
  };

  const handlePaymentSuccess = () => {
    setIsPaid(true);
    showToast(
      state.attending
        ? 'Payment confirmed! Your entry pass is ready.'
        : 'Payment confirmed! Thank you for your blessing.'
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="site-header">
        <TopBar onResetHome={() => goToStep(1)} />
        <StepNav
          currentStep={state.currentStep}
          attending={state.attending}
          onSelectStep={goToStep}
        />
      </header>

      <main
        className={`workspace-stage${!showPassCard ? ' workspace-stage--single' : ''}`}
        aria-label="Chowdeck Owambe RSVP Workspace"
      >
        <div className="workspace-main">
          {state.currentStep === 1 && (
            <InviteScreen
              scheduleId={state.scheduleId}
              onSelectSchedule={(scheduleId) =>
                setState((prev) => ({ ...prev, scheduleId }))
              }
              onShowVenuePin={() => showToast(EVENT_INFO.venueFull)}
              onGoToStep={goToStep}
              onCantMakeIt={handleCantMakeIt}
            />
          )}

          {state.currentStep === 2 && (
            <RsvpScreen
              guestName={state.guestName}
              guestPhone={state.guestPhone}
              attending={state.attending}
              meal={state.meal}
              onChangeName={(guestName) =>
                setState((prev) => ({ ...prev, guestName }))
              }
              onChangePhone={(guestPhone) =>
                setState((prev) => ({ ...prev, guestPhone }))
              }
              onChangeAttending={(attending) =>
                setState((prev) => ({ ...prev, attending }))
              }
              onChangeMeal={(meal) => setState((prev) => ({ ...prev, meal }))}
              onAutofillDemo={handleAutofillDemo}
              onGoToStep={goToStep}
            />
          )}

          {state.currentStep === 3 && (
            <AsoEbiScreen
              fabricId={state.fabricId}
              deliveryMode={state.deliveryMode}
              lagosZone={state.lagosZone}
              deliveryAddress={state.deliveryAddress}
              asoTotal={asoTotal}
              onSelectFabric={(fabricId) =>
                setState((prev) => ({ ...prev, fabricId }))
              }
              onSkipAsoEbi={handleSkipAsoEbi}
              onChangeDeliveryMode={(deliveryMode) =>
                setState((prev) => ({ ...prev, deliveryMode }))
              }
              onChangeZone={(lagosZone) =>
                setState((prev) => ({ ...prev, lagosZone }))
              }
              onChangeAddress={(deliveryAddress) =>
                setState((prev) => ({ ...prev, deliveryAddress }))
              }
              onGoToStep={goToStep}
            />
          )}

          {state.currentStep === 4 && (
            <GiftingScreen
              attending={state.attending}
              giftMode={state.giftMode}
              cashAmount={state.cashAmount}
              blessingNote={state.blessingNote}
              coverFee={state.coverFee}
              registryItemId={state.registryItemId}
              grandTotal={grandTotal}
              onChangeGiftMode={(giftMode) =>
                setState((prev) => ({ ...prev, giftMode }))
              }
              onChangeCashAmount={(cashAmount) =>
                setState((prev) => ({ ...prev, cashAmount }))
              }
              onChangeBlessingNote={(blessingNote) =>
                setState((prev) => ({ ...prev, blessingNote }))
              }
              onToggleCoverFee={(coverFee) =>
                setState((prev) => ({ ...prev, coverFee }))
              }
              onToggleRegistryItem={(id) =>
                setState((prev) => ({
                  ...prev,
                  registryItemId: prev.registryItemId === id ? null : id,
                }))
              }
              onSkipGifting={handleSkipGifting}
              onCompletePass={handleCompletePass}
              onGoToStep={goToStep}
            />
          )}

          {state.currentStep === 5 && !isStep5Unlocked && (
            <CheckoutSummaryScreen
              attending={state.attending}
              fabricId={state.fabricId}
              deliveryMode={state.deliveryMode}
              lagosZone={state.lagosZone}
              giftMode={state.giftMode}
              cashAmount={state.cashAmount}
              coverFee={state.coverFee}
              registryItemId={state.registryItemId}
              grandTotal={grandTotal}
              onPaymentSuccess={handlePaymentSuccess}
              onGoToStep={goToStep}
            />
          )}

          {isStep5Unlocked && (
            <PassScreen
              attending={state.attending}
              guestName={state.guestName}
              giftMode={state.giftMode}
              cashAmount={state.cashAmount}
              blessingNote={state.blessingNote}
              registryItemId={state.registryItemId}
              grandTotal={grandTotal}
              onSendWhatsApp={() =>
                showToast(
                  state.attending
                    ? `Entry Pass dispatched to WhatsApp (${state.guestPhone})`
                    : `Gift receipt dispatched to WhatsApp (${state.guestPhone})`
                )
              }
              onSaveWallet={() => showToast('Pass saved to Mobile Wallet')}
              onGoToStep={goToStep}
            />
          )}
        </div>

        {showPassCard && (
          <div className="workspace-rail">
            <GuestLedger
              guestName={state.guestName}
              guestPhone={state.guestPhone}
              attending={state.attending}
              meal={state.meal}
              fabricId={state.fabricId}
              deliveryMode={state.deliveryMode}
              lagosZone={state.lagosZone}
              giftMode={state.giftMode}
              cashAmount={state.cashAmount}
              registryItemId={state.registryItemId}
              grandTotal={grandTotal}
            />
          </div>
        )}
      </main>

      <Footer />

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
};

export default App;
