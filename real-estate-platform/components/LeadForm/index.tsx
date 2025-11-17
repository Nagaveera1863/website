/**
 * Advanced Lead Form System
 * 
 * Multiple form types with progressive disclosure, validation, and auto-save.
 * 
 * @component
 */

'use client';

import React, { useState, useEffect } from 'react';
import { LeadFormData, FormType } from '@/types/lead';
import styles from './LeadForm.module.css';

export interface LeadFormProps {
  formType: FormType;
  projectId?: string;
  propertyType?: string;
  location?: string;
  onSubmit: (data: LeadFormData) => Promise<void>;
  submitButtonText?: string;
  className?: string;
  showProgress?: boolean;
}

const LeadForm: React.FC<LeadFormProps> = ({
  formType,
  projectId,
  propertyType,
  location,
  onSubmit,
  submitButtonText,
  className = '',
  showProgress = true,
}) => {
  const [formData, setFormData] = useState<Partial<LeadFormData>>({
    formType,
    projectId,
    propertyType,
    location,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // Auto-save to localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`leadForm_${formType}`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData(prev => ({ ...prev, ...parsed }));
      } catch (e) {
        // Ignore parse errors
      }
    }
  }, [formType]);

  useEffect(() => {
    localStorage.setItem(`leadForm_${formType}`, JSON.stringify(formData));
  }, [formData, formType]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name?.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone?.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Form-specific validations
    if (formType === 'schedule_visit') {
      if (!formData.preferredDate) {
        newErrors.preferredDate = 'Please select a preferred date';
      }
      if (!formData.preferredTime) {
        newErrors.preferredTime = 'Please select a preferred time';
      }
    }

    if (formType === 'investment_consultation') {
      if (!formData.monthlyIncome || formData.monthlyIncome < 0) {
        newErrors.monthlyIncome = 'Please enter a valid monthly income';
      }
      if (!formData.investmentRange) {
        newErrors.investmentRange = 'Please select investment range';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      const leadData: LeadFormData = {
        name: formData.name!,
        phone: formData.phone!,
        email: formData.email,
        formType,
        projectId: formData.projectId || projectId,
        propertyType: formData.propertyType || propertyType,
        location: formData.location || location,
        propertyTypeInterest: formData.propertyTypeInterest,
        configurationInterest: formData.configurationInterest,
        budgetRange: formData.budgetRange,
        monthlyIncome: formData.monthlyIncome,
        investmentRange: formData.investmentRange,
        investmentType: formData.investmentType,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        visitType: formData.visitType,
        message: formData.message,
        source: formData.source || 'project_page',
        landingPage: typeof window !== 'undefined' ? window.location.href : '',
        deviceType: getDeviceType(),
        consentWhatsApp: formData.consentWhatsApp || false,
        consentEmail: formData.consentEmail || false,
        consentSMS: formData.consentSMS || false,
      };

      await onSubmit(leadData);
      
      // Clear saved form
      localStorage.removeItem(`leadForm_${formType}`);
      
      setIsSuccess(true);
      setFormData({});
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsSuccess(false);
        setCurrentStep(1);
      }, 3000);
    } catch (error) {
      console.error('Form submission error:', error);
      setErrors({ submit: 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getDeviceType = (): 'mobile' | 'desktop' | 'tablet' => {
    if (typeof window === 'undefined') return 'desktop';
    const width = window.innerWidth;
    if (width < 768) return 'mobile';
    if (width < 1024) return 'tablet';
    return 'desktop';
  };

  const handleFieldChange = (field: keyof LeadFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Progressive disclosure: Show more fields based on answers
  const shouldShowField = (field: string): boolean => {
    if (formType === 'quick_contact') {
      return ['name', 'phone'].includes(field);
    }
    
    if (formType === 'download_brochure') {
      return ['name', 'phone', 'email'].includes(field);
    }

    if (formType === 'detailed_inquiry') {
      if (field === 'propertyTypeInterest' && currentStep < 2) return false;
      if (field === 'budgetRange' && currentStep < 3) return false;
      return true;
    }

    return true;
  };

  const totalSteps = formType === 'detailed_inquiry' ? 3 : 1;

  if (isSuccess) {
    return (
      <div className={`${styles.formContainer} ${className}`}>
        <div className={styles.successMessage}>
          <svg className={styles.successIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <h3>Thank You!</h3>
          <p>We've received your inquiry. Our team will contact you shortly.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`${styles.formContainer} ${className}`}>
      {showProgress && totalSteps > 1 && (
        <div className={styles.progressBar}>
          <div 
            className={styles.progressFill} 
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
          <span className={styles.progressText}>Step {currentStep} of {totalSteps}</span>
        </div>
      )}

      {/* Basic Fields */}
      <div className={styles.formGroup}>
        <label htmlFor="name" className={styles.label}>
          Name <span className={styles.required}>*</span>
        </label>
        <input
          type="text"
          id="name"
          value={formData.name || ''}
          onChange={(e) => handleFieldChange('name', e.target.value)}
          className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
          placeholder="Enter your full name"
          required
        />
        {errors.name && <span className={styles.error}>{errors.name}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="phone" className={styles.label}>
          Phone <span className={styles.required}>*</span>
        </label>
        <input
          type="tel"
          id="phone"
          value={formData.phone || ''}
          onChange={(e) => handleFieldChange('phone', e.target.value.replace(/\D/g, ''))}
          className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
          placeholder="10-digit mobile number"
          maxLength={10}
          required
        />
        {errors.phone && <span className={styles.error}>{errors.phone}</span>}
      </div>

      {/* Email (for detailed forms) */}
      {shouldShowField('email') && formType !== 'quick_contact' && (
        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>
            Email {formType === 'download_brochure' && <span className={styles.required}>*</span>}
          </label>
          <input
            type="email"
            id="email"
            value={formData.email || ''}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            placeholder="your.email@example.com"
            required={formType === 'download_brochure'}
          />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </div>
      )}

      {/* Property Type Interest (progressive disclosure) */}
      {shouldShowField('propertyTypeInterest') && (
        <div className={styles.formGroup}>
          <label className={styles.label}>Interested In</label>
          <div className={styles.checkboxGroup}>
            {['Villa', 'Apartment', 'Plot', 'Commercial'].map((type) => (
              <label key={type} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={formData.propertyTypeInterest?.includes(type.toLowerCase()) || false}
                  onChange={(e) => {
                    const current = formData.propertyTypeInterest || [];
                    const updated = e.target.checked
                      ? [...current, type.toLowerCase()]
                      : current.filter(t => t !== type.toLowerCase());
                    handleFieldChange('propertyTypeInterest', updated);
                  }}
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Budget Range (progressive disclosure) */}
      {shouldShowField('budgetRange') && formType === 'detailed_inquiry' && (
        <div className={styles.formGroup}>
          <label className={styles.label}>Budget Range</label>
          <div className={styles.rangeGroup}>
            <select
              value={formData.budgetRange?.min || ''}
              onChange={(e) => handleFieldChange('budgetRange', {
                ...formData.budgetRange,
                min: Number(e.target.value),
              })}
              className={styles.select}
            >
              <option value="">Min Budget</option>
              <option value="500000">₹5 Lakhs</option>
              <option value="1000000">₹10 Lakhs</option>
              <option value="2500000">₹25 Lakhs</option>
              <option value="5000000">₹50 Lakhs</option>
              <option value="10000000">₹1 Crore</option>
            </select>
            <span className={styles.rangeSeparator}>to</span>
            <select
              value={formData.budgetRange?.max || ''}
              onChange={(e) => handleFieldChange('budgetRange', {
                ...formData.budgetRange,
                max: Number(e.target.value),
              })}
              className={styles.select}
            >
              <option value="">Max Budget</option>
              <option value="1000000">₹10 Lakhs</option>
              <option value="2500000">₹25 Lakhs</option>
              <option value="5000000">₹50 Lakhs</option>
              <option value="10000000">₹1 Crore</option>
              <option value="20000000">₹2 Crores</option>
              <option value="50000000">₹5 Crores+</option>
            </select>
          </div>
        </div>
      )}

      {/* Investment Consultation Fields */}
      {formType === 'investment_consultation' && (
        <>
          <div className={styles.formGroup}>
            <label htmlFor="monthlyIncome" className={styles.label}>
              Monthly Income <span className={styles.required}>*</span>
            </label>
            <input
              type="number"
              id="monthlyIncome"
              value={formData.monthlyIncome || ''}
              onChange={(e) => handleFieldChange('monthlyIncome', Number(e.target.value))}
              className={`${styles.input} ${errors.monthlyIncome ? styles.inputError : ''}`}
              placeholder="Enter monthly income"
              min="0"
              required
            />
            {errors.monthlyIncome && <span className={styles.error}>{errors.monthlyIncome}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Investment Type</label>
            <select
              value={formData.investmentType || ''}
              onChange={(e) => handleFieldChange('investmentType', e.target.value)}
              className={styles.select}
            >
              <option value="">Select...</option>
              <option value="self_use">Self Use</option>
              <option value="investment">Investment</option>
              <option value="rental">Rental Income</option>
            </select>
          </div>
        </>
      )}

      {/* Schedule Visit Fields */}
      {formType === 'schedule_visit' && (
        <>
          <div className={styles.formGroup}>
            <label htmlFor="preferredDate" className={styles.label}>
              Preferred Date <span className={styles.required}>*</span>
            </label>
            <input
              type="date"
              id="preferredDate"
              value={formData.preferredDate || ''}
              onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
              className={`${styles.input} ${errors.preferredDate ? styles.inputError : ''}`}
              min={new Date().toISOString().split('T')[0]}
              required
            />
            {errors.preferredDate && <span className={styles.error}>{errors.preferredDate}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="preferredTime" className={styles.label}>
              Preferred Time <span className={styles.required}>*</span>
            </label>
            <select
              id="preferredTime"
              value={formData.preferredTime || ''}
              onChange={(e) => handleFieldChange('preferredTime', e.target.value)}
              className={`${styles.select} ${errors.preferredTime ? styles.inputError : ''}`}
              required
            >
              <option value="">Select time</option>
              <option value="09:00">9:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="14:00">2:00 PM</option>
              <option value="15:00">3:00 PM</option>
              <option value="16:00">4:00 PM</option>
              <option value="17:00">5:00 PM</option>
            </select>
            {errors.preferredTime && <span className={styles.error}>{errors.preferredTime}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Visit Type</label>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="visitType"
                  value="physical"
                  checked={formData.visitType === 'physical'}
                  onChange={(e) => handleFieldChange('visitType', e.target.value)}
                />
                <span>Physical Site Visit</span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="visitType"
                  value="virtual"
                  checked={formData.visitType === 'virtual'}
                  onChange={(e) => handleFieldChange('visitType', e.target.value)}
                />
                <span>Virtual Tour</span>
              </label>
            </div>
          </div>
        </>
      )}

      {/* Message (for detailed forms) */}
      {formType === 'detailed_inquiry' && (
        <div className={styles.formGroup}>
          <label htmlFor="message" className={styles.label}>Message</label>
          <textarea
            id="message"
            value={formData.message || ''}
            onChange={(e) => handleFieldChange('message', e.target.value)}
            className={styles.textarea}
            placeholder="Tell us more about your requirements..."
            rows={4}
          />
        </div>
      )}

      {/* Consent Checkboxes */}
      {formType !== 'quick_contact' && (
        <div className={styles.formGroup}>
          <div className={styles.checkboxGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={formData.consentEmail || false}
                onChange={(e) => handleFieldChange('consentEmail', e.target.checked)}
              />
              <span>I agree to receive email updates</span>
            </label>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={formData.consentWhatsApp || false}
                onChange={(e) => handleFieldChange('consentWhatsApp', e.target.checked)}
              />
              <span>I agree to receive WhatsApp messages</span>
            </label>
          </div>
        </div>
      )}

      {/* Navigation Buttons (for multi-step) */}
      {totalSteps > 1 && (
        <div className={styles.buttonGroup}>
          {currentStep > 1 && (
            <button
              type="button"
              onClick={() => setCurrentStep(prev => prev - 1)}
              className={styles.buttonSecondary}
            >
              Previous
            </button>
          )}
          {currentStep < totalSteps ? (
            <button
              type="button"
              onClick={() => {
                if (validate()) {
                  setCurrentStep(prev => prev + 1);
                }
              }}
              className={styles.buttonPrimary}
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.buttonPrimary}
            >
              {isSubmitting ? 'Submitting...' : (submitButtonText || 'Submit')}
            </button>
          )}
        </div>
      )}

      {/* Single-step submit */}
      {totalSteps === 1 && (
        <button
          type="submit"
          disabled={isSubmitting}
          className={styles.buttonPrimary}
        >
          {isSubmitting ? 'Submitting...' : (submitButtonText || 'Submit')}
        </button>
      )}

      {errors.submit && <span className={styles.error}>{errors.submit}</span>}
    </form>
  );
};

export default LeadForm;
