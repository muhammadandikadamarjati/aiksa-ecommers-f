import { useState } from 'react';
import toast from 'react-hot-toast';

export const useInvoice = () => {
  const [loading, setLoading] = useState(false);

  const downloadInvoice = async (orderId: string, orderNumber: string) => {
    setLoading(true);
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

      // Open in new tab and trigger print dialog (browser saves as PDF)
      const win = window.open('', '_blank');
      if (!win) {
        toast.error('Popup diblokir. Izinkan popup untuk download invoice.');
        return;
      }

      win.document.write(html);
      win.document.close();

      // Wait for resources to load then print
      win.onload = () => {
        setTimeout(() => {
          win.print();
        }, 500);
      };

      toast.success(`Invoice ${orderNumber} siap diunduh!`);
    } catch (err: any) {
      toast.error(err.message || 'Gagal mengunduh invoice.');
    } finally {
      setLoading(false);
    }
  };

  return { downloadInvoice, loading };
};
