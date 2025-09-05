declare interface ApiKey extends Document {
  key: string;
  revokedAt: Date | null;
  permissions: string[];
  version: number;
  revokedStatus: boolean;
  dailyUsage: number;
  lastUsedAt: Date | null;
  maxUsage: number;
  expiresAt: Date | null;
}
