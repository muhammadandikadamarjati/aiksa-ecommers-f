import { useState } from 'react';
import toast from 'react-hot-toast';

export const useAdminInvoice = () => {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const downloadInvoice = async (orderId: string, orderNumber: string) => {
    setLoadingId(orderId);
    try {
      const token = localStorage.getItem('accessToken');
      const res = await fetch(`/api/invoice/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
        credentials: 'include',
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Gagal memuat invoice');
      }

      const html = await res.text();
      const win = window.open('', '_blank');
      if (!win) { toast.error('Izinkan popup untuk melihat invoice.'); return; }
      win.document.write(html);
      win.document.close();
      win.onload = () => setTimeout(() => win.print(), 500);
      toast.success(`Invoice ${orderNumber} dibuka!`);
    } catch (err: any) {
      toast.error(err.message || 'Gagal mengunduh invoice.');
    } finally {
      setLoadingId(null);
    }
  };

  return { downloadInvoice, loadingId };
};
