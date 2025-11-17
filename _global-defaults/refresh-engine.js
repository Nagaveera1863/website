/**
 * Refresh Engine
 * 
 * Detects outdated design patterns and proposes patches
 * to update projects to current best practices.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// ============================================
// PROJECT ROOT - ALL PROJECTS LOCATED HERE
// ============================================
// IMPORTANT: All projects MUST be under RealEstate-Builder-Portal
// NEVER scan projects under _global-defaults or any other folder
const PROJECT_ROOT = path.join(__dirname, '..', 'RealEstate-Builder-Portal');

// Note: glob is used but may need to be installed: npm install glob
// For now, using fs.readdirSync as fallback
let glob;
try {
    glob = require('glob');
} catch (e) {
    // Fallback implementation
    glob = {
        sync: (pattern, options) => {
            const files = [];
            const dir = options.cwd || process.cwd();
            function walkDir(currentDir) {
                const entries = fs.readdirSync(currentDir, { withFileTypes: true });
                for (const entry of entries) {
                    const fullPath = path.join(currentDir, entry.name);
                    if (entry.isDirectory()) {
                        walkDir(fullPath);
                    } else {
                        files.push(path.resolve(fullPath));
                    }
                }
            }
            walkDir(dir);
            return files.filter(f => pattern.split('*')[0] ? f.includes(pattern.split('*')[0]) : true);
        }
    };
}

/**
 * Scan all projects from CMS manifest
 * @returns {Array} List of project metadata
 */
function scanProjects() {
    const manifestPath = path.join(__dirname, 'cms-manifest.json');
    if (!fs.existsSync(manifestPath)) {
        throw new Error('CMS manifest not found. Run template engine first.');
    }
    
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    return manifest.projects || [];
}

/**
 * Detect outdated patterns in a project
 * @param {string} projectFolder - Path to project folder
 * @param {Object} projectMeta - Project metadata
 * @returns {Object} Detection report
 */
function detectOutdated(projectFolder, projectMeta) {
    const rulesPath = path.join(__dirname, 'refresh-rules.json');
    const rules = JSON.parse(fs.readFileSync(rulesPath, 'utf8'));
    
    const report = {
        projectId: projectMeta.id,
        projectName: projectMeta.projectName,
        folder: projectFolder,
        timestamp: new Date().toISOString(),
        issuesDetected: [],
        suggestedPatches: [],
        confidenceScore: 0,
        totalIssues: 0
    };
    
    if (!fs.existsSync(projectFolder)) {
        report.issuesDetected.push({
            id: 'project-not-found',
            severity: 'high',
            description: `Project folder not found: ${projectFolder}`,
            file: null,
            line: null
        });
        return report;
    }
    
    // Check each rule
    for (const rule of rules.rules) {
        const ruleResults = checkRule(rule, projectFolder);
        
        if (ruleResults.issues.length > 0) {
            report.issuesDetected.push(...ruleResults.issues);
            report.totalIssues += ruleResults.issues.length;
            
            // Add suggested patch
            if (rule.patchId) {
                const existingPatch = report.suggestedPatches.find(p => p.patchId === rule.patchId);
                if (!existingPatch) {
                    report.suggestedPatches.push({
                        patchId: rule.patchId,
                        patchTitle: rule.name,
                        patchSummary: rule.description,
                        estimatedTimeHrs: rules.severityLevels[rule.severity]?.estimatedTimeHrs || 1,
                        severity: rule.severity,
                        issues: ruleResults.issues.length
                    });
                } else {
                    existingPatch.issues += ruleResults.issues.length;
                }
            }
        }
    }
    
    // Calculate confidence score (0-100)
    // Higher score = more issues detected (higher confidence in need for updates)
    report.confidenceScore = Math.min(100, Math.round((report.totalIssues / 10) * 100));
    
    return report;
}

/**
 * Check a single rule against project
 */
function checkRule(rule, projectFolder) {
    const results = {
        issues: [],
        passed: true
    };
    
    for (const check of rule.checks) {
        try {
            const checkResult = performCheck(check, projectFolder);
            if (!checkResult.passed) {
                results.issues.push({
                    id: rule.id,
                    severity: rule.severity,
                    description: check.message || rule.description,
                    file: checkResult.file || null,
                    line: checkResult.line || null,
                    suggestion: checkResult.suggestion || null
                });
                results.passed = false;
            }
        } catch (error) {
            results.issues.push({
                id: rule.id,
                severity: rule.severity,
                description: `Check failed: ${error.message}`,
                file: null,
                line: null
            });
            results.passed = false;
        }
    }
    
    return results;
}

/**
 * Perform a single check
 */
function performCheck(check, projectFolder) {
    switch (check.type) {
        case 'file-size':
            return checkFileSize(check, projectFolder);
        case 'html-content':
            return checkHTMLContent(check, projectFolder);
        case 'html-attribute':
            return checkHTMLAttribute(check, projectFolder);
        case 'file-format':
            return checkFileFormat(check, projectFolder);
        case 'css-class':
            return checkCSSClass(check, projectFolder);
        case 'js-content':
            return checkJSContent(check, projectFolder);
        default:
            return { passed: true };
    }
}

/**
 * Check file size
 */
function checkFileSize(check, projectFolder) {
    const glob = require('glob');
    const files = glob.sync(check.path, { cwd: projectFolder, absolute: true });
    
    for (const file of files) {
        if (fs.existsSync(file)) {
            const stats = fs.statSync(file);
            const sizeMB = stats.size / (1024 * 1024);
            const sizeKB = stats.size / 1024;
            
            if (check.maxSizeMB && sizeMB > check.maxSizeMB) {
                return {
                    passed: false,
                    file: path.relative(projectFolder, file),
                    suggestion: `File is ${sizeMB.toFixed(2)}MB, should be under ${check.maxSizeMB}MB. Consider optimization.`
                };
            }
            
            if (check.maxSizeKB && sizeKB > check.maxSizeKB) {
                return {
                    passed: false,
                    file: path.relative(projectFolder, file),
                    suggestion: `File is ${sizeKB.toFixed(2)}KB, should be under ${check.maxSizeKB}KB. Consider optimization.`
                };
            }
        }
    }
    
    return { passed: true };
}

/**
 * Check HTML content
 */
function checkHTMLContent(check, projectFolder) {
    const htmlFiles = findHTMLFiles(projectFolder);
    
    for (const htmlFile of htmlFiles) {
        const content = fs.readFileSync(htmlFile, 'utf8');
        
        // Check for required selectors
        if (check.required) {
            for (const selector of check.required) {
                // Simple selector check (basic implementation)
                if (!content.includes(selector.replace(/[.#]/g, ''))) {
                    return {
                        passed: false,
                        file: path.relative(projectFolder, htmlFile),
                        suggestion: `Missing required element: ${selector}`
                    };
                }
            }
        }
        
        // Check for max inline size
        if (check.maxInlineSizeKB) {
            const styleMatches = content.match(/<style[^>]*>([\s\S]*?)<\/style>/gi);
            if (styleMatches) {
                const totalSize = styleMatches.reduce((sum, match) => sum + match.length, 0);
                const sizeKB = totalSize / 1024;
                if (sizeKB > check.maxInlineSizeKB) {
                    return {
                        passed: false,
                        file: path.relative(projectFolder, htmlFile),
                        suggestion: `Inline CSS is ${sizeKB.toFixed(2)}KB, should be under ${check.maxInlineSizeKB}KB`
                    };
                }
            }
        }
    }
    
    return { passed: true };
}

/**
 * Check HTML attributes
 */
function checkHTMLAttribute(check, projectFolder) {
    const htmlFiles = findHTMLFiles(projectFolder);
    
    for (const htmlFile of htmlFiles) {
        const content = fs.readFileSync(htmlFile, 'utf8');
        
        // Simple regex-based check (for production, use proper HTML parser)
        if (check.requiredAttributes) {
            for (const attr of check.requiredAttributes) {
                // Check if selector exists
                const selectorPattern = check.selector.replace(/[.#]/g, '');
                if (content.includes(selectorPattern)) {
                    // Check if attribute exists
                    const attrPattern = new RegExp(`${attr}\\s*=`, 'i');
                    if (!attrPattern.test(content)) {
                        return {
                            passed: false,
                            file: path.relative(projectFolder, htmlFile),
                            suggestion: `Missing required attribute: ${attr} on ${check.selector}`
                        };
                    }
                }
            }
        }
    }
    
    return { passed: true };
}

/**
 * Check file format
 */
function checkFileFormat(check, projectFolder) {
    // This would check for WebP versions
    // Simplified implementation
    return { passed: true };
}

/**
 * Check CSS class
 */
function checkCSSClass(check, projectFolder) {
    const cssDir = path.join(projectFolder, 'css');
    const cssFiles = fs.existsSync(cssDir) 
        ? fs.readdirSync(cssDir).filter(f => f.endsWith('.css')).map(f => path.join(cssDir, f))
        : [];
    
    for (const cssFile of cssFiles) {
        const content = fs.readFileSync(cssFile, 'utf8');
        const selectorPattern = check.selector.replace(/[.#]/g, '');
        
        if (content.includes(selectorPattern)) {
            if (check.requiredClasses) {
                for (const className of check.requiredClasses) {
                    if (!content.includes(className)) {
                        return {
                            passed: false,
                            file: path.relative(projectFolder, cssFile),
                            suggestion: `Missing CSS class: ${className} for ${check.selector}`
                        };
                    }
                }
            }
        }
    }
    
    return { passed: true };
}

/**
 * Check JavaScript content
 */
function checkJSContent(check, projectFolder) {
    const jsFile = path.join(projectFolder, check.file);
    
    if (!fs.existsSync(jsFile)) {
        return {
            passed: false,
            file: check.file,
            suggestion: `JavaScript file not found: ${check.file}`
        };
    }
    
    const content = fs.readFileSync(jsFile, 'utf8');
    
    if (check.requiredCode) {
        for (const codePattern of check.requiredCode) {
            if (!content.toLowerCase().includes(codePattern.toLowerCase())) {
                return {
                    passed: false,
                    file: check.file,
                    suggestion: `Missing required code pattern: ${codePattern}`
                };
            }
        }
    }
    
    return { passed: true };
}

/**
 * Find HTML files in project
 */
function findHTMLFiles(projectFolder) {
    const htmlFiles = [];
    const indexHtml = path.join(projectFolder, 'index.html');
    
    if (fs.existsSync(indexHtml)) {
        htmlFiles.push(indexHtml);
    }
    
    // Also check for other HTML files
    const files = fs.readdirSync(projectFolder);
    for (const file of files) {
        if (file.endsWith('.html')) {
            htmlFiles.push(path.join(projectFolder, file));
        }
    }
    
    return htmlFiles;
}

/**
 * Detect outdated patterns in all projects
 * @returns {Object} Aggregated report
 */
function detectOutdatedProjects() {
    const projects = scanProjects();
    const projectsDir = PROJECT_ROOT;
    
    const report = {
        timestamp: new Date().toISOString(),
        totalProjects: projects.length,
        projects: [],
        summary: {
            totalIssues: 0,
            highSeverity: 0,
            mediumSeverity: 0,
            lowSeverity: 0,
            projectsNeedingUpdates: 0
        }
    };
    
    for (const project of projects) {
        const projectFolder = path.join(projectsDir, project.folder);
        const projectReport = detectOutdated(projectFolder, project);
        
        report.projects.push(projectReport);
        report.summary.totalIssues += projectReport.totalIssues;
        
        // Count by severity
        const severityCounts = projectReport.issuesDetected.reduce((acc, issue) => {
            acc[issue.severity] = (acc[issue.severity] || 0) + 1;
            return acc;
        }, {});
        
        report.summary.highSeverity += severityCounts.high || 0;
        report.summary.mediumSeverity += severityCounts.medium || 0;
        report.summary.lowSeverity += severityCounts.low || 0;
        
        if (projectReport.totalIssues > 0) {
            report.summary.projectsNeedingUpdates++;
        }
    }
    
    return report;
}

/**
 * Propose patches for a project
 * @param {string} projectId - Project ID
 * @returns {Array} List of proposed patches
 */
function proposePatches(projectId) {
    const projects = scanProjects();
    const project = projects.find(p => p.id === projectId);
    
    if (!project) {
        throw new Error(`Project not found: ${projectId}`);
    }
    
    const projectsDir = PROJECT_ROOT;
    const projectFolder = path.join(projectsDir, project.folder);
    const detectionReport = detectOutdated(projectFolder, project);
    
    return detectionReport.suggestedPatches;
}

/**
 * Preview a patch before applying
 * @param {string} projectId - Project ID
 * @param {string} patchId - Patch ID
 * @returns {Object} Patch preview with diffs
 */
function previewPatch(projectId, patchId) {
    const projects = scanProjects();
    const project = projects.find(p => p.id === projectId);
    
    if (!project) {
        throw new Error(`Project not found: ${projectId}`);
    }
    
    const projectsDir = PROJECT_ROOT;
    const projectFolder = path.join(projectsDir, project.folder);
    const patchesDir = path.join(__dirname, '..', '_global-templates', 'patches');
    const patchFile = path.join(patchesDir, `${patchId}.patch`);
    
    if (!fs.existsSync(patchFile)) {
        throw new Error(`Patch not found: ${patchId}`);
    }
    
    const patchContent = fs.readFileSync(patchFile, 'utf8');
    const patch = JSON.parse(patchContent);
    
    // Generate preview diffs
    const preview = {
        projectId: projectId,
        projectName: project.projectName,
        patchId: patchId,
        patchTitle: patch.title,
        patchSummary: patch.summary,
        filesToModify: [],
        estimatedTimeHrs: patch.estimatedTimeHrs || 1,
        preview: {}
    };
    
    // For each file in patch, show what would change
    for (const fileChange of patch.changes) {
        const filePath = path.join(projectFolder, fileChange.file);
        const currentContent = fs.existsSync(filePath) 
            ? fs.readFileSync(filePath, 'utf8')
            : '';
        
        preview.filesToModify.push({
            file: fileChange.file,
            action: fileChange.action, // 'modify', 'create', 'delete'
            currentSize: currentContent.length,
            previewPath: `${filePath}.preview`
        });
        
        // Create preview file
        let previewContent = '';
        if (fileChange.action === 'modify') {
            previewContent = applyFileChanges(currentContent, fileChange.changes);
        } else if (fileChange.action === 'create') {
            previewContent = fileChange.content || '';
        }
        
        if (previewContent) {
            fs.writeFileSync(`${filePath}.preview`, previewContent);
        }
        
        // Generate diff (simplified)
        preview.preview[fileChange.file] = {
            action: fileChange.action,
            linesChanged: fileChange.changes?.length || 0,
            previewFile: `${fileChange.file}.preview`
        };
    }
    
    return preview;
}

/**
 * Apply file changes (simplified implementation)
 */
function applyFileChanges(content, changes) {
    let modified = content;
    
    for (const change of changes) {
        if (change.type === 'replace') {
            modified = modified.replace(change.find, change.replace);
        } else if (change.type === 'insert') {
            modified = modified.replace(change.after, change.after + '\n' + change.insert);
        } else if (change.type === 'append') {
            modified += '\n' + change.append;
        }
    }
    
    return modified;
}

/**
 * Apply a patch to a project
 * @param {string} projectId - Project ID
 * @param {string} patchId - Patch ID
 * @param {Object} options - Options { dryRun, backup, confirm }
 * @returns {Object} Application report
 */
function applyPatch(projectId, patchId, options = {}) {
    const { dryRun = true, backup = true, confirm = false } = options;
    
    if (!confirm && !dryRun) {
        throw new Error('Patch application requires explicit confirmation. Set confirm=true or use dryRun=true');
    }
    
    const projects = scanProjects();
    const project = projects.find(p => p.id === projectId);
    
    if (!project) {
        throw new Error(`Project not found: ${projectId}`);
    }
    
    const projectsDir = PROJECT_ROOT;
    const projectFolder = path.join(projectsDir, project.folder);
    const patchesDir = path.join(__dirname, '..', '_global-templates', 'patches');
    const patchFile = path.join(patchesDir, `${patchId}.patch`);
    
    if (!fs.existsSync(patchFile)) {
        throw new Error(`Patch not found: ${patchId}`);
    }
    
    const patch = JSON.parse(fs.readFileSync(patchFile, 'utf8'));
    const report = {
        projectId: projectId,
        projectName: project.projectName,
        patchId: patchId,
        timestamp: new Date().toISOString(),
        dryRun: dryRun,
        backupPath: null,
        filesModified: [],
        errors: [],
        success: false
    };
    
    try {
        // Create backup
        if (backup && !dryRun) {
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const backupPath = `${projectFolder}.backup.${timestamp}`;
            copyDirectory(projectFolder, backupPath);
            report.backupPath = backupPath;
        }
        
        // Apply patch
        for (const fileChange of patch.changes) {
            const filePath = path.join(projectFolder, fileChange.file);
            
            try {
                if (fileChange.action === 'modify') {
                    const currentContent = fs.readFileSync(filePath, 'utf8');
                    const newContent = applyFileChanges(currentContent, fileChange.changes);
                    
                    if (!dryRun) {
                        fs.writeFileSync(filePath, newContent);
                    }
                    
                    report.filesModified.push({
                        file: fileChange.file,
                        action: 'modified',
                        size: newContent.length
                    });
                } else if (fileChange.action === 'create') {
                    if (!dryRun) {
                        const dir = path.dirname(filePath);
                        if (!fs.existsSync(dir)) {
                            fs.mkdirSync(dir, { recursive: true });
                        }
                        fs.writeFileSync(filePath, fileChange.content || '');
                    }
                    
                    report.filesModified.push({
                        file: fileChange.file,
                        action: 'created'
                    });
                }
            } catch (error) {
                report.errors.push({
                    file: fileChange.file,
                    error: error.message
                });
            }
        }
        
        report.success = report.errors.length === 0;
        
        // Clean up preview files
        if (!dryRun) {
            const previewFiles = glob.sync('**/*.preview', { cwd: projectFolder, absolute: true });
            previewFiles.forEach(file => fs.unlinkSync(file));
        }
        
    } catch (error) {
        report.errors.push({ error: error.message });
        
        // Rollback if backup exists
        if (report.backupPath && fs.existsSync(report.backupPath)) {
            // Restore from backup
            copyDirectory(report.backupPath, projectFolder);
            report.rollback = true;
        }
    }
    
    return report;
}

/**
 * Copy directory recursively
 */
function copyDirectory(src, dest) {
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
    }
    
    const entries = fs.readdirSync(src, { withFileTypes: true });
    
    for (const entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);
        
        if (entry.isDirectory()) {
            copyDirectory(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        scanProjects,
        detectOutdated,
        detectOutdatedProjects,
        proposePatches,
        previewPatch,
        applyPatch
    };
}

