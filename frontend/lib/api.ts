import { createClient } from "@/lib/supabase/client";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

async function getAuthHeader(): Promise<Record<string, string>> {
  const supabase = createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    throw new Error("Not authenticated");
  }

  return { Authorization: `Bearer ${session.access_token}` };
}

export interface DocumentRecord {
  id: string;
  original_filename: string;
  stored_filename: string;
  content_type: string | null;
  extension: string;
  size_bytes: number;
  status: "uploaded" | "embedded" | "failed";
  uploaded_at: string;
}

export async function fetchDocuments(): Promise<DocumentRecord[]> {
  const headers = await getAuthHeader();
  const res = await fetch(`${API_URL}/files`, { headers });

  if (!res.ok) {
    throw new Error(`Failed to fetch documents (${res.status})`);
  }

  const data = await res.json();
  return data.files;
}

export async function deleteDocument(id: string): Promise<void> {
  const headers = await getAuthHeader();
  const res = await fetch(`${API_URL}/files/${id}`, {
    method: "DELETE",
    headers,
  });

  if (!res.ok) {
    throw new Error(`Failed to delete document (${res.status})`);
  }
}

export async function uploadDocument(
  file: File,
  onProgress?: (percent: number) => void
): Promise<{ document_id: string; original_filename: string; chunks_created: number }> {
  const headers = await getAuthHeader();

  return new Promise((resolve, reject) => {
    const formData = new FormData();
    formData.append("file", file);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API_URL}/upload`);
    xhr.setRequestHeader("Authorization", headers.Authorization);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(JSON.parse(xhr.responseText));
      } else {
        try {
          const errBody = JSON.parse(xhr.responseText);
          reject(new Error(errBody.detail ?? `Upload failed (${xhr.status})`));
        } catch {
          reject(new Error(`Upload failed (${xhr.status})`));
        }
      }
    };

    xhr.onerror = () => reject(new Error("Network error during upload"));
    xhr.send(formData);
  });
}

export async function fetchDocument(id: string): Promise<DocumentRecord> {
  const headers = await getAuthHeader();
  const res = await fetch(`${API_URL}/files/${id}`, { headers });

  if (!res.ok) {
    throw new Error(`Failed to fetch document (${res.status})`);
  }

  return res.json();
}

export interface ChatSource {
  chunk_index: number;
  similarity: number;
  excerpt: string;
}

export interface ChatResponse {
  answer: string;
  sources: ChatSource[];
}

export async function sendChatMessage(
  documentId: string,
  question: string
): Promise<ChatResponse> {
  const headers = await getAuthHeader();
  const res = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: {
      ...headers,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ document_id: documentId, question }),
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => null);
    throw new Error(errBody?.detail ?? `Chat request failed (${res.status})`);
  }

  return res.json();
}

export async function deleteAccount(): Promise<void> {
  const headers = await getAuthHeader();
  const res = await fetch(`${API_URL}/account`, {
    method: "DELETE",
    headers,
  });

  if (!res.ok) {
    throw new Error(`Failed to delete account (${res.status})`);
  }
}
