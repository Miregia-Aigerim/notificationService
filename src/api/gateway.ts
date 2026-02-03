const API_BASE = import.meta.env.VITE_GATEWAY_BASE_URL || "http://localhost:8080";

export type NotificationType = "EMAIL" | "TELEGRAM" | "WHATSAPP";

export type NotificationCreateRequest = {
  type: NotificationType;
  recipient: string;
  text: string;
};

export type NotificationCreateResponse = {
  notificationId: string;
};

export type NotificationStatus = "NEW" | "PUBLISHED" | "PROCESSING" | "SENT" | "FAILED" | "DEAD";

export type NotificationResponse = {
  id: string;
  type: NotificationType;
  recipient: string;
  text: string;
  status: NotificationStatus;
  attempt: number;
  lastErrorCode: string | null;
  lastErrorMessage: string | null;
  providerMessageId: string | null;
  createdAt: string;
  updatedAt: string;
};

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Ошибка запроса");
  }

  return response.json() as Promise<T>;
}

export function createNotification(payload: NotificationCreateRequest) {
  return request<NotificationCreateResponse>("/notifications", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getNotification(id: string) {
  return request<NotificationResponse>(`/notifications/${id}`);
}

export function listNotifications(params?: {
  limit?: number;
  offset?: number;
  type?: NotificationType;
  status?: NotificationStatus;
  recipient?: string;
}) {
  const search = new URLSearchParams();
  if (params?.limit !== undefined) search.set("limit", String(params.limit));
  if (params?.offset !== undefined) search.set("offset", String(params.offset));
  if (params?.type) search.set("type", params.type);
  if (params?.status) search.set("status", params.status);
  if (params?.recipient) search.set("recipient", params.recipient);
  const query = search.toString();
  return request<NotificationResponse[]>(`/notifications${query ? `?${query}` : ""}`);
}

export interface ChannelStatsResponse {
  // Добавляем индексную сигнатуру для решения ошибки 7053
  [key: string]: {
    sent: number;
    pending: number;
  } | undefined;

}


export function getChannelStats() {
  return request<ChannelStatsResponse>(`/stats/channels`);
}

export type ScheduledNotificationRequest = {
  type: NotificationType;
  recipient: string;
  text: string;
  scheduledAt: string;
};

export type ScheduledNotificationResponse = {
  id: string;
  type: NotificationType;
  recipient: string;
  text: string;
  scheduledAt: string;
  createdAt: string;
  status: string;
};

export function scheduleNotification(payload: ScheduledNotificationRequest) {
  return request<ScheduledNotificationResponse>("/api/v1/scheduled-notifications", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getScheduledNotification(id: string) {
  return request<ScheduledNotificationResponse>(`/api/v1/scheduled-notifications/${id}`);
}

export function cancelScheduledNotification(id: string) {
  return request<void>(`/api/v1/scheduled-notifications/cancel/${id}`, {
    method: "PUT",
  });
}

export function listPendingScheduled() {
  return request<ScheduledNotificationResponse[]>("/api/v1/scheduled-notifications/pending");
}

export type BroadcastRequest = {
  type: NotificationType;
  text: string;
  recipients: string[];
};

export function sendBroadcast(payload: BroadcastRequest) {
  return fetch(`${API_BASE}/notifications/broadcast`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
    },
    body: JSON.stringify(payload),
  }).then(async (response) => {
    if (!response.ok) {
      const message = await response.text();
      throw new Error(message || "Ошибка запроса");
    }
    return response.text();
  });
}

export async function generateTelegramLink(userId?: string) {
  const query = userId ? `?userId=${encodeURIComponent(userId)}` : "";
  const response = await fetch(`${API_BASE}/api/telegram/generate-link${query}`, {
    method: "POST",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Ошибка запроса");
  }

  return response.text();
}


export interface StatsResponse {
  totalSent: number;
  pending: number;
  scheduled: number;
  avgDelivery: number; 
  distribution: Record<string, number>;
}

export function getStats() {
  return request<StatsResponse>("/api/v1/stats");
}
