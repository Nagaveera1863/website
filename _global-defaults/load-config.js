/**
 * Global Configuration Loader
 * 
 * This script loads the default configuration and provides
 * a merge function to combine global defaults with project-specific overrides.
 */

const fs = require('fs');
const path = require('path');

// Path to default config
const CONFIG_PATH = path.join(__dirname, 'default-config.json');

/**
 * Load default configuration from JSON file
 * @returns {Object} Default configuration object
 */
function loadDefaultConfig() {
  try {
    const configData = fs.readFileSync(CONFIG_PATH, 'utf8');
    return JSON.parse(configData);
  } catch (error) {
    console.error('Error loading default config:', error);
    throw new Error(`Failed to load default config from ${CONFIG_PATH}`);
  }
}

/**
 * Merge project-specific overrides with global defaults
 * @param {Object} projectOverrides - Project-specific configuration overrides
 * @returns {Object} Merged configuration object
 */
function mergeConfig(projectOverrides = {}) {
  const defaults = loadDefaultConfig();
  
  // Deep merge function
  function deepMerge(target, source) {
    const output = { ...target };
    
    if (isObject(target) && isObject(source)) {
      Object.keys(source).forEach(key => {
        if (isObject(source[key])) {
          if (!(key in target)) {
            Object.assign(output, { [key]: source[key] });
          } else {
            output[key] = deepMerge(target[key], source[key]);
          }
        } else {
          Object.assign(output, { [key]: source[key] });
        }
      });
    }
    
    return output;
  }
  
  function isObject(item) {
    return item && typeof item === 'object' && !Array.isArray(item);
  }
  
  return deepMerge(defaults, projectOverrides);
}

/**
 * Get specific config value with fallback
 * @param {string} key - Configuration key (supports dot notation, e.g., 'social_links.facebook')
 * @param {Object} config - Configuration object (optional, uses defaults if not provided)
 * @returns {*} Configuration value or undefined
 */
function getConfigValue(key, config = null) {
  const cfg = config || loadDefaultConfig();
  const keys = key.split('.');
  let value = cfg;
  
  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      return undefined;
    }
  }
  
  return value;
}

// Export for Node.js usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    loadDefaultConfig,
    mergeConfig,
    getConfigValue
  };
}

// Export for browser usage (if needed)
if (typeof window !== 'undefined') {
  window.GlobalConfig = {
    loadDefaultConfig,
    mergeConfig,
    getConfigValue
  };
}

