const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface ServiceRequest {
  id: number;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  reporter_name: string;
  reporter_email: string;
  location: string;
  created_at: string;
  updated_at: string;
  status_updates?: StatusUpdate[];
}

export interface StatusUpdate {
  id: number;
  status: string;
  comment: string;
  created_at: string;
  updated_by: string;
}

export interface Stats {
  total: number;
  open: number;
  in_progress: number;
  resolved: number;
  closed: number;
  by_category: Record<string, number>;
}

export interface CreateRequestData {
  title: string;
  description: string;
  category: string;
  priority: string;
  reporter_name: string;
  reporter_email: string;
  location: string;
}

export interface UpdateRequestData {
  status: string;
  comment: string;
}

// Demo data for fallback when API is unavailable
const DEMO_REQUESTS: ServiceRequest[] = [
  {
    id: 1,
    title: 'Broken streetlight on Kerkstraat',
    description: 'The streetlight near house number 42 on Kerkstraat has been out for two weeks. The area is very dark at night, creating safety concerns for pedestrians and cyclists.',
    category: 'Infrastructure',
    priority: 'high',
    status: 'in_progress',
    reporter_name: 'Jan de Vries',
    reporter_email: 'jan@example.nl',
    location: 'Kerkstraat 42, Amsterdam',
    created_at: '2026-03-20T10:30:00Z',
    updated_at: '2026-03-22T14:15:00Z',
    status_updates: [
      { id: 1, status: 'open', comment: 'Request received and logged.', created_at: '2026-03-20T10:30:00Z', updated_by: 'System' },
      { id: 2, status: 'in_progress', comment: 'Maintenance team has been dispatched. Expected repair within 3 business days.', created_at: '2026-03-22T14:15:00Z', updated_by: 'Pieter Bakker' },
    ],
  },
  {
    id: 2,
    title: 'Pothole on Dorpsweg bicycle path',
    description: 'Large pothole has formed on the bicycle path near the intersection with Molenstraat. Multiple cyclists have reported near-accidents.',
    category: 'Roads',
    priority: 'urgent',
    status: 'open',
    reporter_name: 'Maria Jansen',
    reporter_email: 'maria@example.nl',
    location: 'Dorpsweg / Molenstraat, Utrecht',
    created_at: '2026-03-24T08:45:00Z',
    updated_at: '2026-03-24T08:45:00Z',
    status_updates: [
      { id: 3, status: 'open', comment: 'Request received and logged.', created_at: '2026-03-24T08:45:00Z', updated_by: 'System' },
    ],
  },
  {
    id: 3,
    title: 'Overflowing waste container at Marktplein',
    description: 'The underground waste container at Marktplein has been full since last Thursday. Waste is piling up around the container.',
    category: 'Waste',
    priority: 'medium',
    status: 'resolved',
    reporter_name: 'Kees van Dijk',
    reporter_email: 'kees@example.nl',
    location: 'Marktplein, Den Haag',
    created_at: '2026-03-18T16:20:00Z',
    updated_at: '2026-03-21T09:00:00Z',
    status_updates: [
      { id: 4, status: 'open', comment: 'Request received and logged.', created_at: '2026-03-18T16:20:00Z', updated_by: 'System' },
      { id: 5, status: 'in_progress', comment: 'Waste collection team scheduled for tomorrow morning.', created_at: '2026-03-19T11:00:00Z', updated_by: 'Anna de Groot' },
      { id: 6, status: 'resolved', comment: 'Container has been emptied and area cleaned.', created_at: '2026-03-21T09:00:00Z', updated_by: 'Anna de Groot' },
    ],
  },
  {
    id: 4,
    title: 'Graffiti on community center wall',
    description: 'Vandalism/graffiti has appeared on the south wall of the Buurtcentrum De Wijkplaats. Offensive content needs removal.',
    category: 'Public Order',
    priority: 'low',
    status: 'open',
    reporter_name: 'Sophie Mulder',
    reporter_email: 'sophie@example.nl',
    location: 'Wijkstraat 15, Rotterdam',
    created_at: '2026-03-25T12:00:00Z',
    updated_at: '2026-03-25T12:00:00Z',
    status_updates: [
      { id: 7, status: 'open', comment: 'Request received and logged.', created_at: '2026-03-25T12:00:00Z', updated_by: 'System' },
    ],
  },
  {
    id: 5,
    title: 'Fallen tree blocking Parkweg',
    description: 'A large oak tree has fallen across Parkweg after last night\'s storm. The road is completely blocked for both cars and bicycles.',
    category: 'Green Spaces',
    priority: 'urgent',
    status: 'resolved',
    reporter_name: 'Willem Smit',
    reporter_email: 'willem@example.nl',
    location: 'Parkweg, Eindhoven',
    created_at: '2026-03-15T07:30:00Z',
    updated_at: '2026-03-15T16:45:00Z',
    status_updates: [
      { id: 8, status: 'open', comment: 'Emergency request logged.', created_at: '2026-03-15T07:30:00Z', updated_by: 'System' },
      { id: 9, status: 'in_progress', comment: 'Emergency crew dispatched immediately.', created_at: '2026-03-15T08:00:00Z', updated_by: 'Henk Visser' },
      { id: 10, status: 'resolved', comment: 'Tree removed. Road cleared and reopened to traffic.', created_at: '2026-03-15T16:45:00Z', updated_by: 'Henk Visser' },
    ],
  },
  {
    id: 6,
    title: 'Playground equipment damage at Vondelpark',
    description: 'The swing set in the children\'s playground has a broken chain. Potentially dangerous for children.',
    category: 'Parks & Recreation',
    priority: 'high',
    status: 'in_progress',
    reporter_name: 'Lisa Bakker',
    reporter_email: 'lisa@example.nl',
    location: 'Vondelpark Playground, Amsterdam',
    created_at: '2026-03-23T09:15:00Z',
    updated_at: '2026-03-24T10:30:00Z',
    status_updates: [
      { id: 11, status: 'open', comment: 'Request received. Safety concern noted.', created_at: '2026-03-23T09:15:00Z', updated_by: 'System' },
      { id: 12, status: 'in_progress', comment: 'Area cordoned off. Replacement parts ordered.', created_at: '2026-03-24T10:30:00Z', updated_by: 'Tom de Boer' },
    ],
  },
  {
    id: 7,
    title: 'Noise complaint - construction site Hoofdstraat',
    description: 'Construction work starting at 6:00 AM, before permitted hours. This has been happening for the past week.',
    category: 'Public Order',
    priority: 'medium',
    status: 'closed',
    reporter_name: 'Erik Vermeer',
    reporter_email: 'erik@example.nl',
    location: 'Hoofdstraat 88, Groningen',
    created_at: '2026-03-10T06:30:00Z',
    updated_at: '2026-03-14T15:00:00Z',
    status_updates: [
      { id: 13, status: 'open', comment: 'Complaint registered.', created_at: '2026-03-10T06:30:00Z', updated_by: 'System' },
      { id: 14, status: 'in_progress', comment: 'Inspector will visit the site.', created_at: '2026-03-11T09:00:00Z', updated_by: 'Jan Kramer' },
      { id: 15, status: 'resolved', comment: 'Warning issued to construction company. They agreed to comply with permitted hours.', created_at: '2026-03-12T14:00:00Z', updated_by: 'Jan Kramer' },
      { id: 16, status: 'closed', comment: 'No further complaints received. Case closed.', created_at: '2026-03-14T15:00:00Z', updated_by: 'Jan Kramer' },
    ],
  },
];

const DEMO_STATS: Stats = {
  total: 7,
  open: 2,
  in_progress: 2,
  resolved: 2,
  closed: 1,
  by_category: {
    'Infrastructure': 1,
    'Roads': 1,
    'Waste': 1,
    'Public Order': 2,
    'Green Spaces': 1,
    'Parks & Recreation': 1,
  },
};

const CATEGORIES = [
  'Infrastructure',
  'Roads',
  'Waste',
  'Public Order',
  'Green Spaces',
  'Parks & Recreation',
  'Water Management',
  'Housing',
  'Other',
];

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function getRequests(params?: {
  status?: string;
  category?: string;
  page?: number;
  per_page?: number;
}): Promise<{ items: ServiceRequest[]; total: number }> {
  try {
    const query = new URLSearchParams();
    if (params?.status) query.set('status', params.status);
    if (params?.category) query.set('category', params.category);
    if (params?.page) query.set('page', String(params.page));
    if (params?.per_page) query.set('per_page', String(params.per_page));
    const qs = query.toString();
    return await apiFetch<{ items: ServiceRequest[]; total: number }>(
      `/api/requests${qs ? `?${qs}` : ''}`
    );
  } catch {
    // Fallback to demo data with filtering
    let filtered = [...DEMO_REQUESTS];
    if (params?.status) {
      filtered = filtered.filter((r) => r.status === params.status);
    }
    if (params?.category) {
      filtered = filtered.filter((r) => r.category === params.category);
    }
    const page = params?.page || 1;
    const perPage = params?.per_page || 10;
    const start = (page - 1) * perPage;
    return {
      items: filtered.slice(start, start + perPage),
      total: filtered.length,
    };
  }
}

export async function getRequest(id: number): Promise<ServiceRequest> {
  try {
    return await apiFetch<ServiceRequest>(`/api/requests/${id}`);
  } catch {
    const found = DEMO_REQUESTS.find((r) => r.id === id);
    if (!found) throw new Error('Request not found');
    return found;
  }
}

export async function createRequest(data: CreateRequestData): Promise<ServiceRequest> {
  try {
    return await apiFetch<ServiceRequest>('/api/requests', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  } catch {
    // Simulate creation with demo data
    const newRequest: ServiceRequest = {
      id: DEMO_REQUESTS.length + 1,
      ...data,
      priority: data.priority as ServiceRequest['priority'],
      status: 'open',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      status_updates: [
        {
          id: 100,
          status: 'open',
          comment: 'Request received and logged.',
          created_at: new Date().toISOString(),
          updated_by: 'System',
        },
      ],
    };
    DEMO_REQUESTS.push(newRequest);
    return newRequest;
  }
}

export async function updateRequest(
  id: number,
  data: UpdateRequestData
): Promise<ServiceRequest> {
  try {
    return await apiFetch<ServiceRequest>(`/api/requests/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  } catch {
    const found = DEMO_REQUESTS.find((r) => r.id === id);
    if (!found) throw new Error('Request not found');
    found.status = data.status as ServiceRequest['status'];
    found.updated_at = new Date().toISOString();
    if (!found.status_updates) found.status_updates = [];
    found.status_updates.push({
      id: Date.now(),
      status: data.status,
      comment: data.comment,
      created_at: new Date().toISOString(),
      updated_by: 'Citizen Portal',
    });
    return found;
  }
}

export async function deleteRequest(id: number): Promise<void> {
  try {
    await apiFetch(`/api/requests/${id}`, { method: 'DELETE' });
  } catch {
    const index = DEMO_REQUESTS.findIndex((r) => r.id === id);
    if (index !== -1) DEMO_REQUESTS.splice(index, 1);
  }
}

export async function getStats(): Promise<Stats> {
  try {
    return await apiFetch<Stats>('/api/stats');
  } catch {
    return DEMO_STATS;
  }
}

export async function getCategories(): Promise<string[]> {
  try {
    return await apiFetch<string[]>('/api/categories');
  } catch {
    return CATEGORIES;
  }
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('nl-NL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDateShort(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('nl-NL', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
