
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-MY', {
    style: 'currency',
    currency: 'MYR',
    minimumFractionDigits: 2
  }).format(amount);
};

export const formatDate = (dateString: string, locale: 'en' | 'ms' = 'en'): string => {
  return new Intl.DateTimeFormat(locale === 'ms' ? 'ms-MY' : 'en-MY', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(dateString));
};

export const formatPhone = (phone: string): string => {
  // Normalize formatting for Malaysian numbers
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('60')) {
    return `+${cleaned.substring(0, 2)} ${cleaned.substring(2, 4)}-${cleaned.substring(4, 8)} ${cleaned.substring(8)}`;
  }
  if (cleaned.startsWith('01')) {
     return `+60 ${cleaned.substring(1, 3)}-${cleaned.substring(3, 7)} ${cleaned.substring(7)}`;
  }
  return phone;
};
