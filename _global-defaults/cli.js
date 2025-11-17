#!/usr/bin/env node
/**
 * CLI Wrapper for Global Template Engine
 * 
 * Usage:
 *   node cli.js detect
 *   node cli.js propose <project-id>
 *   node cli.js preview <project-id> <patch-id>
 *   node cli.js apply <project-id> <patch-id> --confirm
 *   node cli.js generate-seo --all
 *   node cli.js sync-from-cms
 */

const fs = require('fs');
const path = require('path');
const { generateProject } = require('./template-engine');
const { detectOutdatedProjects, proposePatches, previewPatch, applyPatch } = require('./refresh-engine');
const { generateSEOForAll, generateSEOForProject } = require('./seo-generator');

// Ensure logs directory exists
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
}

/**
 * Write log entry
 */
function writeLog(command, data) {
    const timestamp = new Date().toISOString();
    const logFile = path.join(logsDir, `cli-${timestamp.split('T')[0]}.log`);
    const logEntry = `[${timestamp}] ${command}: ${JSON.stringify(data, null, 2)}\n\n`;
    fs.appendFileSync(logFile, logEntry);
}

/**
 * Main CLI handler
 */
function main() {
    const args = process.argv.slice(2);
    const command = args[0];
    
    if (!command) {
        printUsage();
        process.exit(1);
    }
    
    try {
        switch (command) {
            case 'detect':
                handleDetect();
                break;
            case 'propose':
                handlePropose(args[1]);
                break;
            case 'preview':
                handlePreview(args[1], args[2]);
                break;
            case 'apply':
                handleApply(args[1], args[2], args.includes('--confirm'));
                break;
            case 'generate-seo':
                handleGenerateSEO(args.includes('--all'), args.includes('--dry-run'));
                break;
            case 'sync-from-cms':
                handleSyncFromCMS();
                break;
            default:
                console.error(`Unknown command: ${command}`);
                printUsage();
                process.exit(1);
        }
    } catch (error) {
        console.error(`Error: ${error.message}`);
        writeLog(command, { error: error.message, stack: error.stack });
        process.exit(1);
    }
}

/**
 * Handle detect command
 */
function handleDetect() {
    console.log('🔍 Scanning projects for outdated patterns...\n');
    
    const report = detectOutdatedProjects();
    
    console.log('📊 Detection Report\n');
    console.log(`Total Projects: ${report.totalProjects}`);
    console.log(`Projects Needing Updates: ${report.summary.projectsNeedingUpdates}`);
    console.log(`Total Issues: ${report.summary.totalIssues}`);
    console.log(`  - High Severity: ${report.summary.highSeverity}`);
    console.log(`  - Medium Severity: ${report.summary.mediumSeverity}`);
    console.log(`  - Low Severity: ${report.summary.lowSeverity}\n`);
    
    // Save report
    const reportPath = path.join(logsDir, `detect-${Date.now()}.json`);
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    console.log(`📄 Full report saved to: ${reportPath}\n`);
    
    // Show project details
    for (const project of report.projects) {
        if (project.totalIssues > 0) {
            console.log(`\n📁 ${project.projectName} (${project.projectId})`);
            console.log(`   Issues: ${project.totalIssues}`);
            console.log(`   Confidence Score: ${project.confidenceScore}%`);
            console.log(`   Suggested Patches: ${project.suggestedPatches.length}`);
        }
    }
    
    writeLog('detect', { summary: report.summary });
}

/**
 * Handle propose command
 */
function handlePropose(projectId) {
    if (!projectId) {
        console.error('Error: Project ID required');
        console.log('Usage: node cli.js propose <project-id>');
        process.exit(1);
    }
    
    console.log(`💡 Proposing patches for: ${projectId}\n`);
    
    const patches = proposePatches(projectId);
    
    if (patches.length === 0) {
        console.log('✅ No patches needed for this project.');
        return;
    }
    
    console.log(`Found ${patches.length} suggested patch(es):\n`);
    
    patches.forEach((patch, index) => {
        console.log(`${index + 1}. ${patch.patchTitle}`);
        console.log(`   ID: ${patch.patchId}`);
        console.log(`   Summary: ${patch.patchSummary}`);
        console.log(`   Severity: ${patch.severity}`);
        console.log(`   Issues: ${patch.issues}`);
        console.log(`   Estimated Time: ${patch.estimatedTimeHrs} hours\n`);
    });
    
    writeLog('propose', { projectId, patches: patches.length });
}

/**
 * Handle preview command
 */
function handlePreview(projectId, patchId) {
    if (!projectId || !patchId) {
        console.error('Error: Project ID and Patch ID required');
        console.log('Usage: node cli.js preview <project-id> <patch-id>');
        process.exit(1);
    }
    
    console.log(`👀 Previewing patch: ${patchId} for project: ${projectId}\n`);
    
    const preview = previewPatch(projectId, patchId);
    
    console.log(`Patch: ${preview.patchTitle}`);
    console.log(`Summary: ${preview.patchSummary}`);
    console.log(`Estimated Time: ${preview.estimatedTimeHrs} hours\n`);
    console.log(`Files to Modify: ${preview.filesToModify.length}\n`);
    
    preview.filesToModify.forEach((file, index) => {
        console.log(`${index + 1}. ${file.file}`);
        console.log(`   Action: ${file.action}`);
        console.log(`   Preview: ${file.previewPath}\n`);
    });
    
    console.log('💡 Review preview files before applying. Use: node cli.js apply <project-id> <patch-id> --confirm');
    
    writeLog('preview', { projectId, patchId, filesModified: preview.filesToModify.length });
}

/**
 * Handle apply command
 */
function handleApply(projectId, patchId, confirm) {
    if (!projectId || !patchId) {
        console.error('Error: Project ID and Patch ID required');
        console.log('Usage: node cli.js apply <project-id> <patch-id> --confirm');
        process.exit(1);
    }
    
    if (!confirm) {
        console.error('❌ Error: Patch application requires explicit confirmation');
        console.log('Add --confirm flag to apply patch');
        console.log('Example: node cli.js apply <project-id> <patch-id> --confirm');
        process.exit(1);
    }
    
    console.log(`🔧 Applying patch: ${patchId} to project: ${projectId}\n`);
    
    // First show preview
    const preview = previewPatch(projectId, patchId);
    console.log(`\n⚠️  This will modify ${preview.filesToModify.length} file(s)`);
    console.log(`Estimated Time: ${preview.estimatedTimeHrs} hours\n`);
    
    // Apply patch
    const report = applyPatch(projectId, patchId, {
        dryRun: false,
        backup: true,
        confirm: true
    });
    
    if (report.success) {
        console.log('✅ Patch applied successfully!\n');
        console.log(`Files Modified: ${report.filesModified.length}`);
        if (report.backupPath) {
            console.log(`Backup Created: ${report.backupPath}`);
        }
    } else {
        console.log('❌ Patch application had errors:\n');
        report.errors.forEach(error => {
            console.log(`  - ${error.file || 'Unknown'}: ${error.error}`);
        });
    }
    
    // Save report
    const reportPath = path.join(logsDir, `apply-${projectId}-${patchId}-${Date.now()}.json`);
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    console.log(`\n📄 Report saved to: ${reportPath}`);
    
    writeLog('apply', { projectId, patchId, success: report.success, filesModified: report.filesModified.length });
}

/**
 * Handle generate-seo command
 */
function handleGenerateSEO(all, dryRun) {
    if (all) {
        console.log('📝 Generating SEO metadata for all projects...\n');
        
        const report = generateSEOForAll({ dryRun: dryRun !== false });
        
        console.log(`Total Projects: ${report.summary.total}`);
        console.log(`Generated: ${report.summary.generated}`);
        console.log(`Errors: ${report.summary.errors}`);
        
        if (report.summary.warnings.length > 0) {
            console.log(`\n⚠️  Warnings:`);
            report.summary.warnings.forEach(warning => console.log(`  - ${warning}`));
        }
        
        // Save report
        const reportPath = path.join(logsDir, `seo-generate-${Date.now()}.json`);
        fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
        console.log(`\n📄 Report saved to: ${reportPath}`);
        
        writeLog('generate-seo', { mode: 'all', dryRun, summary: report.summary });
    } else {
        console.log('Usage: node cli.js generate-seo --all [--dry-run]');
    }
}

/**
 * Handle sync-from-cms command
 */
function handleSyncFromCMS() {
    console.log('🔄 Syncing projects from CMS manifest...\n');
    console.log('This feature will regenerate projects from CMS manifest if needed.');
    console.log('Implementation pending - use generateProject() for now.');
    
    writeLog('sync-from-cms', { message: 'Feature pending' });
}

/**
 * Print usage information
 */
function printUsage() {
    console.log(`
Global Template Engine CLI

Usage:
  node cli.js <command> [options]

Commands:
  detect                          Scan all projects for outdated patterns
  propose <project-id>            Propose patches for a project
  preview <project-id> <patch-id> Preview a patch before applying
  apply <project-id> <patch-id> --confirm  Apply a patch (requires --confirm)
  generate-seo --all [--dry-run]  Generate SEO metadata for all projects
  sync-from-cms                   Sync projects from CMS manifest

Examples:
  node cli.js detect
  node cli.js propose sbr-queens-villa
  node cli.js preview sbr-queens-villa add-seo-meta
  node cli.js apply sbr-queens-villa add-seo-meta --confirm
  node cli.js generate-seo --all --dry-run
    `);
}

// Run CLI
if (require.main === module) {
    main();
}

module.exports = { main };

