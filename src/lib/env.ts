// Environment configuration for VeloxPay
export const env = {
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/v1',
  SOLANA_RPC: import.meta.env.VITE_SOLANA_RPC || 'https://api.devnet.solana.com',
  USDC_MINT: import.meta.env.VITE_USDC_MINT || '',
  ONRAMP_PROVIDER_URL: import.meta.env.VITE_ONRAMP_PROVIDER_URL || '',
  OFFRAMP_PROVIDER_URL: import.meta.env.VITE_OFFRAMP_PROVIDER_URL || '',
  NODE_ENV: import.meta.env.NODE_ENV || 'development',
} as const;

export const isDevelopment = env.NODE_ENV === 'development';
export const isProduction = env.NODE_ENV === 'production';