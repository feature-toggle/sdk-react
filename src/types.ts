import type {
  FeatureResponse,
  FeatureToggle,
} from "@feature-toggle-dev/sdk-typescript";

export type FeatureToggleProviderProps = {
  apiKey?: string;
  client?: FeatureToggle;
  /** SSE transport — forwarded to Core; default `auto`. */
  stream?: "auto" | "notify" | "off";
  /** Poll interval (seconds) when `stream: "off"` — forwarded to Core. */
  pollInterval?: number;
  initialFeatures?: FeatureResponse[];
  initialEtag?: string;
  autoInit?: boolean;
  children: React.ReactNode;
};

export type UseFeatureResult<T = unknown> = {
  enabled: boolean;
  value: T | undefined;
  loading: boolean;
  error: Error | null;
};

export type UseFeatureToggleResult = {
  init: () => Promise<void>;
  refresh: () => Promise<void>;
  getFeatures: (
    options?: Parameters<FeatureToggle["getFeatures"]>[0],
  ) => FeatureResponse[];
  loading: boolean;
  error: Error | null;
};

export type FeatureToggleContextValue = {
  client: FeatureToggle;
  loading: boolean;
  error: Error | null;
  init: () => Promise<void>;
  refresh: () => Promise<void>;
};
