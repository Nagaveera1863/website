/**
 * Validation utilities for lead submission
 * Uses the same validation logic as frontend
 */

/**
 * Validate Indian mobile number
 */
function validateIndianMobile(mobile) {
    if (!mobile) return { valid: false, message: 'Mobile number is required' };
    
    const cleaned = mobile.replace(/[\s\-\(\)]/g, '');
    
    if (cleaned.length !== 10) {
        return { 
            valid: false, 
            message: cleaned.length < 10 
                ? 'Mobile number must be 10 digits' 
                : 'Mobile number must be exactly 10 digits' 
        };
    }
    
    if (!/^\d+$/.test(cleaned)) {
        return { valid: false, message: 'Mobile number must contain only digits' };
    }
    
    const firstDigit = parseInt(cleaned[0], 10);
    if (firstDigit < 6 || firstDigit > 9) {
        return { valid: false, message: 'Mobile number must start with 6, 7, 8, or 9' };
    }
    
    return { valid: true, cleaned: cleaned };
}

/**
 * Advanced fraud pattern detection
 */
function isFraudPattern(num) {
    if (!num) return true;
    
    const cleaned = num.replace(/\D/g, '');
    
    if (cleaned.length < 10) return false;
    
    // Block known bot patterns
    const fraudStarts = ["7000", "8000", "9000", "6666"];
    if (fraudStarts.some(start => cleaned.startsWith(start))) {
        return true;
    }
    
    // Block alternating patterns
    if (/^(\d)(\d)\1\2\1\2\1\2\1\2$/.test(cleaned)) {
        return true;
    }
    
    // Block palindromes
    if (cleaned === cleaned.split("").reverse().join("")) {
        return true;
    }
    
    // Block repeated digits
    if (/^(\d)\1{9}$/.test(cleaned)) {
        return true;
    }
    
    // Block ascending sequences
    let isAscending = true;
    for (let i = 1; i < cleaned.length; i++) {
        if (parseInt(cleaned[i]) !== parseInt(cleaned[i-1]) + 1) {
            isAscending = false;
            break;
        }
    }
    if (isAscending) return true;
    
    // Block descending sequences
    let isDescending = true;
    for (let i = 1; i < cleaned.length; i++) {
        if (parseInt(cleaned[i]) !== parseInt(cleaned[i-1]) - 1) {
            isDescending = false;
            break;
        }
    }
    if (isDescending) return true;
    
    // Block repeated groups
    if (/(\d{2})\1{4}/.test(cleaned)) {
        return true;
    }
    
    return false;
}

/**
 * Validate lead submission data
 */
function validateLeadData(data) {
    const errors = [];
    
    // Validate name
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Name must be at least 2 characters');
    }
    
    // Validate mobile
    if (!data.mobile) {
        errors.push('Mobile number is required');
    } else {
        const mobileValidation = validateIndianMobile(data.mobile);
        if (!mobileValidation.valid) {
            errors.push(mobileValidation.message);
        } else {
            // Check for fraud patterns
            if (isFraudPattern(mobileValidation.cleaned)) {
                errors.push('Invalid mobile number format');
            }
        }
    }
    
    // Validate project name
    if (!data.projectName || data.projectName.trim().length === 0) {
        errors.push('Project name is required');
    }
    
    return {
        valid: errors.length === 0,
        errors: errors,
        cleaned: {
            name: data.name ? data.name.trim() : '',
            mobile: data.mobile ? validateIndianMobile(data.mobile).cleaned : '',
            projectName: data.projectName ? data.projectName.trim() : '',
            pageURL: data.pageURL || '',
            source: data.source || 'landing-page',
            utm: data.utm || {},
            userAgent: data.userAgent || '',
            timestamp: new Date().toISOString()
        }
    };
}

/**
 * Detect bot from user agent
 */
function isBotUserAgent(userAgent) {
    if (!userAgent) return false;
    
    const ua = userAgent.toLowerCase();
    const botPatterns = [
        'headless',
        'puppeteer',
        'phantomjs',
        'bot',
        'selenium',
        'webdriver',
        'crawler',
        'spider'
    ];
    
    return botPatterns.some(pattern => ua.includes(pattern));
}

module.exports = {
    validateIndianMobile,
    isFraudPattern,
    validateLeadData,
    isBotUserAgent
};

