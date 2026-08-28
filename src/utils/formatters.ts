/**
 * Indian Number Formatting and Currency Helper
 */

export function formatIndianNumber(num: number): string {
  if (isNaN(num)) return '0';
  const isNegative = num < 0;
  const absNum = Math.abs(Math.round(num));
  const str = absNum.toString();
  
  if (str.length <= 3) {
    return (isNegative ? '-' : '') + str;
  }
  
  const lastThree = str.substring(str.length - 3);
  const otherNumbers = str.substring(0, str.length - 3);
  const formattedOther = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  
  return (isNegative ? '-' : '') + formattedOther + ',' + lastThree;
}

export function formatCurrency(
  amount: number,
  currency: string = 'INR',
  numberFormat: 'indian' | 'international' = 'indian',
  showSymbol: boolean = true
): string {
  const symbolMap: Record<string, string> = {
    INR: '₹',
    USD: '$',
    EUR: '€',
    GBP: '£',
    JPY: '¥',
    AED: 'AED ',
    CAD: 'CA$',
    AUD: 'AU$',
    SGD: 'S$',
  };

  const symbol = showSymbol ? (symbolMap[currency] || `${currency} `) : '';
  
  if (currency === 'INR' || numberFormat === 'indian') {
    return `${symbol}${formatIndianNumber(amount)}`;
  }
  
  // International formatting
  const formatted = Math.abs(amount).toLocaleString('en-US', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  });
  return `${amount < 0 ? '-' : ''}${symbol}${formatted}`;
}

export function formatCompactCurrency(
  amount: number,
  currency: string = 'INR'
): string {
  const symbol = currency === 'INR' ? '₹' : '$';
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';

  if (currency === 'INR') {
    if (abs >= 10000000) {
      return `${sign}${symbol}${(abs / 10000000).toFixed(2)} Cr`;
    }
    if (abs >= 100000) {
      return `${sign}${symbol}${(abs / 100000).toFixed(1)} L`;
    }
    if (abs >= 1000) {
      return `${sign}${symbol}${(abs / 1000).toFixed(1)} k`;
    }
    return `${sign}${symbol}${abs}`;
  }

  // International compact
  if (abs >= 1000000000) return `${sign}${symbol}${(abs / 1000000000).toFixed(1)}B`;
  if (abs >= 1000000) return `${sign}${symbol}${(abs / 1000000).toFixed(1)}M`;
  if (abs >= 1000) return `${sign}${symbol}${(abs / 1000).toFixed(1)}K`;
  return `${sign}${symbol}${abs}`;
}

export function formatDate(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function calculateSIP(
  monthlyInvestment: number,
  annualRate: number,
  tenureYears: number
) {
  return calculateSIPReturn(monthlyInvestment, annualRate, tenureYears);
}

export function calculateSIPReturn(
  monthlyInvestment: number,
  annualRate: number,
  tenureYears: number
) {
  const monthlyRate = annualRate / 12 / 100;
  const months = tenureYears * 12;
  const totalInvested = monthlyInvestment * months;
  
  if (monthlyRate === 0) {
    return {
      investedAmount: totalInvested,
      totalInvested,
      estimatedReturns: 0,
      totalReturns: 0,
      futureValue: totalInvested,
      yearlyBreakdown: [],
    };
  }

  // FV = P * [((1 + r)^n - 1) / r] * (1 + r)
  const futureValue =
    monthlyInvestment *
    ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
    (1 + monthlyRate);
  const totalReturns = futureValue - totalInvested;

  const yearlyBreakdown = [];
  for (let year = 1; year <= tenureYears; year++) {
    const n = year * 12;
    const invested = monthlyInvestment * n;
    const fv =
      monthlyInvestment *
      ((Math.pow(1 + monthlyRate, n) - 1) / monthlyRate) *
      (1 + monthlyRate);
    yearlyBreakdown.push({
      year: `Year ${year}`,
      invested: Math.round(invested),
      value: Math.round(fv),
      returns: Math.round(fv - invested),
    });
  }

  return {
    investedAmount: Math.round(totalInvested),
    totalInvested: Math.round(totalInvested),
    estimatedReturns: Math.round(totalReturns),
    totalReturns: Math.round(totalReturns),
    futureValue: Math.round(futureValue),
    yearlyBreakdown,
  };
}

export function calculateEMI(
  principal: number,
  annualInterestRate: number,
  tenureYearsOrMonths: number
) {
  // If tenure is <= 40, treat as years, else months
  const tenureMonths = tenureYearsOrMonths <= 40 ? tenureYearsOrMonths * 12 : tenureYearsOrMonths;
  const monthlyRate = annualInterestRate / 12 / 100;
  if (monthlyRate === 0) {
    const emi = principal / tenureMonths;
    return {
      monthlyEMI: Math.round(emi),
      emi: Math.round(emi),
      totalInterest: 0,
      totalPayment: principal,
      schedule: [],
    };
  }

  // EMI = [P x R x (1+R)^N]/[(1+R)^N-1]
  const emi =
    (principal *
      monthlyRate *
      Math.pow(1 + monthlyRate, tenureMonths)) /
    (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  const totalPayment = emi * tenureMonths;
  const totalInterest = totalPayment - principal;

  // Generate schedule snippet
  let balance = principal;
  const schedule = [];
  for (let i = 1; i <= Math.min(tenureMonths, 24); i++) {
    const interest = balance * monthlyRate;
    const principalPaid = emi - interest;
    balance -= principalPaid;
    schedule.push({
      month: i,
      emi: Math.round(emi),
      principalPaid: Math.round(principalPaid),
      interestPaid: Math.round(interest),
      remainingBalance: Math.max(0, Math.round(balance)),
    });
  }

  return {
    monthlyEMI: Math.round(emi),
    emi: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment),
    schedule,
  };
}

export function exportToCSV(filename: string, rows: object[]) {
  if (!rows || !rows.length) return;
  const separator = ',';
  const keys = Object.keys(rows[0]);
  const csvContent =
    keys.join(separator) +
    '\n' +
    rows
      .map(row => {
        return keys
          .map(k => {
            let cell = (row as any)[k] === null || (row as any)[k] === undefined ? '' : (row as any)[k];
            cell = cell instanceof Date ? cell.toLocaleString() : cell.toString();
            cell = cell.replace(/"/g, '""');
            if (cell.search(/("|,|\n)/g) >= 0) {
              cell = `"${cell}"`;
            }
            return cell;
          })
          .join(separator);
      })
      .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
