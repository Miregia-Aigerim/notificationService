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
