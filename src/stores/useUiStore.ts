import { create } from 'zustand';

interface UiState {
  // Navigation
  currentTab: string;
  isLoading: boolean;
  
  // Modal states
  isDepositModalOpen: boolean;
  isWithdrawModalOpen: boolean;
  isTransferModalOpen: boolean;
  
  // Bottom sheet
  bottomSheetContent: React.ReactNode | null;
  isBottomSheetOpen: boolean;
  
  // Actions
  setCurrentTab: (tab: string) => void;
  setLoading: (loading: boolean) => void;
  openDepositModal: () => void;
  closeDepositModal: () => void;
  openWithdrawModal: () => void;
  closeWithdrawModal: () => void;
  openTransferModal: () => void;
  closeTransferModal: () => void;
  openBottomSheet: (content: React.ReactNode) => void;
  closeBottomSheet: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  currentTab: 'home',
  isLoading: false,
  
  isDepositModalOpen: false,
  isWithdrawModalOpen: false,
  isTransferModalOpen: false,
  
  bottomSheetContent: null,
  isBottomSheetOpen: false,
  
  setCurrentTab: (tab) => set({ currentTab: tab }),
  setLoading: (loading) => set({ isLoading: loading }),
  
  openDepositModal: () => set({ isDepositModalOpen: true }),
  closeDepositModal: () => set({ isDepositModalOpen: false }),
  
  openWithdrawModal: () => set({ isWithdrawModalOpen: true }),
  closeWithdrawModal: () => set({ isWithdrawModalOpen: false }),
  
  openTransferModal: () => set({ isTransferModalOpen: true }),
  closeTransferModal: () => set({ isTransferModalOpen: false }),
  
  openBottomSheet: (content) => set({ 
    bottomSheetContent: content, 
    isBottomSheetOpen: true 
  }),
  closeBottomSheet: () => set({ 
    bottomSheetContent: null, 
    isBottomSheetOpen: false 
  }),
}));