/**
 * EMICalculator Component
 * 
 * Interactive EMI calculator for home loans.
 * Calculates EMI based on loan amount, interest rate, and tenure.
 * 
 * @component
 * @example
 * ```tsx
 * <EMICalculator
 *   defaultPrice={5000000}
 *   priceRange={{ min: 2000000, max: 10000000 }}
 * />
 * ```
 */

'use client';

import React, { useState, useEffect } from 'react';
import { formatCurrency } from '@/lib/utils';
import styles from './EMICalculator.module.css';

export interface EMICalculatorProps {
  /** Default property price */
  defaultPrice?: number;
  /** Price range for slider */
  priceRange?: { min: number; max: number };
  /** Default down payment percentage */
  defaultDownPayment?: number;
  /** Default interest rate */
  defaultInterestRate?: number;
  /** Default loan tenure in years */
  defaultTenure?: number;
  /** Custom className */
  className?: string;
  /** On calculation change handler */
  onCalculationChange?: (result: EMIResult) => void;
}

export interface EMIResult {
  loanAmount: number;
  downPayment: number;
  principal: number;
  interestRate: number;
  tenure: number;
  emi: number;
  totalAmount: number;
  totalInterest: number;
}

const calculateEMI = (
  principal: number,
  rate: number,
  tenure: number
): { emi: number; totalAmount: number; totalInterest: number } => {
  const monthlyRate = rate / 12 / 100;
  const months = tenure * 12;

  if (monthlyRate === 0) {
    const emi = principal / months;
    return {
      emi,
      totalAmount: principal,
      totalInterest: 0,
    };
  }

  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  const totalAmount = emi * months;
  const totalInterest = totalAmount - principal;

  return {
    emi: Math.round(emi),
    totalAmount: Math.round(totalAmount),
    totalInterest: Math.round(totalInterest),
  };
};

export const EMICalculator: React.FC<EMICalculatorProps> = ({
  defaultPrice = 5000000,
  priceRange = { min: 1000000, max: 20000000 },
  defaultDownPayment = 20,
  defaultInterestRate = 8.5,
  defaultTenure = 20,
  className = '',
  onCalculationChange,
}) => {
  const [propertyPrice, setPropertyPrice] = useState(defaultPrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState(defaultDownPayment);
  const [interestRate, setInterestRate] = useState(defaultInterestRate);
  const [tenure, setTenure] = useState(defaultTenure);

  const downPayment = (propertyPrice * downPaymentPercent) / 100;
  const loanAmount = propertyPrice - downPayment;
  const result = calculateEMI(loanAmount, interestRate, tenure);

  useEffect(() => {
    if (onCalculationChange) {
      onCalculationChange({
        loanAmount,
        downPayment,
        principal: loanAmount,
        interestRate,
        tenure,
        ...result,
      });
    }
  }, [propertyPrice, downPaymentPercent, interestRate, tenure, loanAmount, downPayment, result, onCalculationChange]);

  return (
    <div className={`${styles.calculator} ${className}`}>
      <h3 className={styles.title}>EMI Calculator</h3>

      <div className={styles.form}>
        {/* Property Price */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Property Price
            <span className={styles.value}>{formatCurrency(propertyPrice)}</span>
          </label>
          <input
            type="range"
            min={priceRange.min}
            max={priceRange.max}
            step={100000}
            value={propertyPrice}
            onChange={(e) => setPropertyPrice(Number(e.target.value))}
            className={styles.slider}
          />
          <div className={styles.rangeLabels}>
            <span>{formatCurrency(priceRange.min)}</span>
            <span>{formatCurrency(priceRange.max)}</span>
          </div>
        </div>

        {/* Down Payment */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Down Payment ({downPaymentPercent}%)
            <span className={styles.value}>{formatCurrency(downPayment)}</span>
          </label>
          <input
            type="range"
            min={10}
            max={90}
            step={5}
            value={downPaymentPercent}
            onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
            className={styles.slider}
          />
          <div className={styles.rangeLabels}>
            <span>10%</span>
            <span>90%</span>
          </div>
        </div>

        {/* Interest Rate */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Interest Rate ({interestRate}% p.a.)
          </label>
          <input
            type="range"
            min={6}
            max={15}
            step={0.1}
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className={styles.slider}
          />
          <div className={styles.rangeLabels}>
            <span>6%</span>
            <span>15%</span>
          </div>
        </div>

        {/* Loan Tenure */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Loan Tenure ({tenure} years)
          </label>
          <input
            type="range"
            min={5}
            max={30}
            step={1}
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className={styles.slider}
          />
          <div className={styles.rangeLabels}>
            <span>5 years</span>
            <span>30 years</span>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className={styles.results}>
        <div className={styles.resultCard}>
          <div className={styles.resultLabel}>Loan Amount</div>
          <div className={styles.resultValue}>{formatCurrency(loanAmount)}</div>
        </div>

        <div className={`${styles.resultCard} ${styles.resultCardPrimary}`}>
          <div className={styles.resultLabel}>Monthly EMI</div>
          <div className={styles.resultValuePrimary}>{formatCurrency(result.emi)}</div>
        </div>

        <div className={styles.resultCard}>
          <div className={styles.resultLabel}>Total Amount</div>
          <div className={styles.resultValue}>{formatCurrency(result.totalAmount)}</div>
        </div>

        <div className={styles.resultCard}>
          <div className={styles.resultLabel}>Total Interest</div>
          <div className={styles.resultValue}>{formatCurrency(result.totalInterest)}</div>
        </div>
      </div>

      {/* Breakdown */}
      <div className={styles.breakdown}>
        <h4 className={styles.breakdownTitle}>Payment Breakdown</h4>
        <div className={styles.breakdownItem}>
          <span>Principal Amount</span>
          <span>{formatCurrency(loanAmount)}</span>
        </div>
        <div className={styles.breakdownItem}>
          <span>Total Interest</span>
          <span>{formatCurrency(result.totalInterest)}</span>
        </div>
        <div className={`${styles.breakdownItem} ${styles.breakdownTotal}`}>
          <span>Total Payment</span>
          <span>{formatCurrency(result.totalAmount)}</span>
        </div>
      </div>
    </div>
  );
};

export default EMICalculator;

