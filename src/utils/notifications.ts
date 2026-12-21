import type { AstraNotificationItem } from '../components/AstraNotificationBell.vue';

export interface PortalNotificationRecord {
    id: string;
    title: string;
    description?: string;
    variant?: 'info' | 'warning' | 'success' | 'danger';
    to?: string | null;
    read: boolean;
    created_at?: string | null;
}

export function formatNotificationTime(isoDate?: string | null): string | undefined {
    if (!isoDate) {
        return undefined;
    }

    const parsed = new Date(isoDate);
    if (Number.isNaN(parsed.getTime())) {
        return undefined;
    }

    return parsed.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
    });
}

export function formatNotificationDateTime(isoDate?: string | null): string | undefined {
    if (!isoDate) {
        return undefined;
    }

    const parsed = new Date(isoDate);
    if (Number.isNaN(parsed.getTime())) {
        return undefined;
    }

    const day = String(parsed.getDate()).padStart(2, '0');
    const month = String(parsed.getMonth() + 1).padStart(2, '0');
    const year = String(parsed.getFullYear());
    const hours = String(parsed.getHours()).padStart(2, '0');
    const minutes = String(parsed.getMinutes()).padStart(2, '0');

    return `${day}/${month}/${year} ${hours}:${minutes}`;
}

export function mapPortalNotification(record: PortalNotificationRecord): AstraNotificationItem {
    return {
        id: record.id,
        title: record.title,
        description: record.description,
        time: formatNotificationTime(record.created_at),
        read: record.read,
        to: record.to ?? undefined,
        variant: record.variant ?? 'info',
    };
}
