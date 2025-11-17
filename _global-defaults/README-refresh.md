# Refresh Engine & SEO Generator - Documentation

## Overview

The Global Template Engine has been extended with three powerful modules:

1. **Refresh Engine** - Detects outdated design patterns and proposes patches
2. **Central CMS JSON** - Single manifest to manage all projects
3. **Bulk SEO Metadata Generator** - Auto-generates meta tags and JSON-LD

## Table of Contents

- [Refresh Engine](#refresh-engine)
- [CMS Manifest](#cms-manifest)
- [SEO Generator](#seo-generator)
- [CLI Usage](#cli-usage)
- [Safety & Best Practices](#safety--best-practices)

---

## Refresh Engine

### How Detection Works

The refresh engine scans projects using heuristics defined in `refresh-rules.json`. Each rule contains:

- **ID**: Unique identifier
- **Name**: Human-readable name
- **Severity**: high, medium, or low
- **Checks**: Array of checks to perform
- **Patch ID**: Associated patch template

### Detection Process

1. **Scan Projects**: Reads projects from `cms-manifest.json`
2. **Check Rules**: Applies each rule's checks to project files
3. **Generate Report**: Creates detailed report with:
   - Issues detected
   - Suggested patches
   - Confidence score (0-100)

### Example: Detect Outdated Projects

```javascript
const { detectOutdatedProjects } = require('./refresh-engine');

const report = detectOutdatedProjects();
console.log(`Found ${report.summary.totalIssues} issues across ${report.totalProjects} projects`);
```

### CLI Command

```bash
node cli.js detect
```

This will:
- Scan all projects in CMS manifest
- Generate a detailed report
- Save report to `logs/detect-{timestamp}.json`

---

## Proposing Patches

### How It Works

1. **Detect Issues**: Run detection on a project
2. **Map to Patches**: Issues are mapped to patch templates
3. **Generate Proposal**: Returns list of suggested patches with:
   - Patch title and summary
   - Estimated time
   - Number of issues it fixes

### Example: Propose Patches

```javascript
const { proposePatches } = require('./refresh-engine');

const patches = proposePatches('sbr-queens-villa');
patches.forEach(patch => {
    console.log(`${patch.patchTitle}: ${patch.estimatedTimeHrs} hours`);
});
```

### CLI Command

```bash
node cli.js propose sbr-queens-villa
```

---

## Previewing Patches

### How It Works

Before applying a patch, you can preview what will change:

1. **Load Patch**: Reads patch template from `_global-templates/patches/`
2. **Generate Preview**: Creates `.preview` files showing changes
3. **Show Diff**: Displays files that will be modified

### Example: Preview Patch

```javascript
const { previewPatch } = require('./refresh-engine');

const preview = previewPatch('sbr-queens-villa', 'add-seo-meta');
console.log(`Will modify ${preview.filesToModify.length} files`);
```

### CLI Command

```bash
node cli.js preview sbr-queens-villa add-seo-meta
```

This creates preview files (`.preview` extension) that you can review before applying.

---

## Applying Patches

### Safety Features

1. **Explicit Confirmation Required**: Must use `--confirm` flag
2. **Automatic Backups**: Creates timestamped backup before applying
3. **Rollback on Failure**: Automatically restores from backup if patch fails
4. **Dry Run Mode**: Test patches without making changes

### Example: Apply Patch

```javascript
const { applyPatch } = require('./refresh-engine');

const report = applyPatch('sbr-queens-villa', 'add-seo-meta', {
    dryRun: false,
    backup: true,
    confirm: true
});

if (report.success) {
    console.log(`Backup created: ${report.backupPath}`);
}
```

### CLI Command

```bash
node cli.js apply sbr-queens-villa add-seo-meta --confirm
```

**⚠️ Important**: Always preview patches before applying!

---

## Available Patches

### 1. add-seo-meta
- **Severity**: High
- **Time**: 0.5 hours
- **Fixes**: Missing og:title, og:image, canonical tags

### 2. modal-focus-trap
- **Severity**: High
- **Time**: 1 hour
- **Fixes**: Missing ARIA attributes and focus trap in modals

### 3. add-lazy-loading
- **Severity**: Medium
- **Time**: 0.5 hours
- **Fixes**: Missing lazy loading on below-fold images

### 4. add-dataLayer-events
- **Severity**: Low
- **Time**: 1 hour
- **Fixes**: Missing analytics event tracking

### 5. hero-optimizations
- **Severity**: High
- **Time**: 2 hours
- **Fixes**: Missing srcset, WebP fallbacks, CTA above fold

---

## CMS Manifest

### Structure

The CMS manifest (`cms-manifest.json`) contains:

```json
{
  "projects": [
    {
      "id": "project-id",
      "projectName": "Project Name",
      "folder": "folder-name",
      "projectUrl": "https://example.com",
      "status": "live|in-progress|created|stale",
      "lastUpdated": "YYYY-MM-DD",
      "overrides": {},
      "seo": {
        "title": "",
        "description": "",
        "canonical": "",
        "og_image": ""
      }
    }
  ]
}
```

### Adding Projects

```javascript
const { addProjectToCMS } = require('./template-engine');

addProjectToCMS({
    id: 'my-project',
    projectName: 'My Project',
    folder: 'my-project-folder',
    projectUrl: 'https://myproject.com',
    status: 'created'
});
```

### Updating Status

```javascript
const { updateProjectStatus } = require('./template-engine');

updateProjectStatus('my-project', 'live');
```

### Listing Projects

```javascript
const { listProjects } = require('./template-engine');

// All projects
const all = listProjects();

// Filter by status
const live = listProjects({ status: 'live' });
```

---

## SEO Generator

### Generate SEO for Single Project

```javascript
const { generateSEOForProject } = require('./seo-generator');
const { loadDefaultConfig } = require('./load-config');

const projectMeta = {
    projectName: 'My Project',
    projectUrl: 'https://myproject.com',
    folder: 'my-project'
};

const globalConfig = loadDefaultConfig();
const seoData = generateSEOForProject(projectMeta, globalConfig);

console.log(seoData.title); // Generated title
console.log(seoData.description); // Generated description
```

### Generate SEO for All Projects

```javascript
const { generateSEOForAll } = require('./seo-generator');

// Dry run (preview only)
const report = await generateSEOForAll({ dryRun: true });

// Actually generate files
const report = await generateSEOForAll({ dryRun: false });
```

### CLI Command

```bash
# Preview only
node cli.js generate-seo --all --dry-run

# Generate files
node cli.js generate-seo --all
```

### Generated Files

For each project, generates:
- `seo-meta.json` - Complete SEO metadata
- Can be used to inject into HTML

### SEO Features

- **Title Generation**: Max 60 characters, includes project name, city, property type
- **Description Generation**: Max 155 characters, unique per project
- **Keywords**: Auto-generated from project data
- **Open Graph Tags**: Complete OG metadata
- **Twitter Cards**: Twitter-specific meta tags
- **JSON-LD**: Structured data (ResidentialComplex, WebPage, BreadcrumbList)

---

## CLI Usage

### Commands

```bash
# Detect outdated patterns
node cli.js detect

# Propose patches for a project
node cli.js propose <project-id>

# Preview a patch
node cli.js preview <project-id> <patch-id>

# Apply a patch (requires --confirm)
node cli.js apply <project-id> <patch-id> --confirm

# Generate SEO for all projects
node cli.js generate-seo --all [--dry-run]

# Sync from CMS
node cli.js sync-from-cms
```

### Examples

```bash
# Scan all projects
node cli.js detect

# See what patches are available for a project
node cli.js propose sbr-queens-villa

# Preview a specific patch
node cli.js preview sbr-queens-villa add-seo-meta

# Apply the patch (after reviewing preview)
node cli.js apply sbr-queens-villa add-seo-meta --confirm

# Generate SEO metadata
node cli.js generate-seo --all --dry-run
```

---

## Safety & Best Practices

### Before Applying Patches

1. **Always Preview First**: Use `preview` command to see what will change
2. **Review Preview Files**: Check `.preview` files in project folder
3. **Test in Dry Run**: Use `dryRun: true` to test without changes
4. **Backup Automatically**: Backups are created automatically, but verify

### After Applying Patches

1. **Check Backup Location**: Note the backup path in the report
2. **Test Locally**: Open `index.html` and test functionality
3. **Check Console**: Look for JavaScript errors
4. **Validate HTML**: Run HTML validator
5. **Test Accessibility**: Check ARIA attributes if modal/accessibility patches applied

### Rollback

If a patch fails or causes issues:

1. **Automatic Rollback**: System automatically restores from backup on failure
2. **Manual Rollback**: Copy backup folder back to project folder
3. **Check Logs**: Review `logs/` directory for detailed reports

### Logs

All actions are logged to:
- `_global-defaults/logs/cli-{date}.log` - CLI command log
- `_global-defaults/logs/detect-{timestamp}.json` - Detection reports
- `_global-defaults/logs/apply-{project}-{patch}-{timestamp}.json` - Patch application reports

---

## Troubleshooting

### "Project not found" Error

- Check `cms-manifest.json` for correct project ID
- Verify project folder exists in `RealEstate-Builder-Portal/`
- **IMPORTANT**: All projects MUST be located under `RealEstate-Builder-Portal/`
- Projects should NEVER be created under `_global-defaults/` or any other folder

### "Patch not found" Error

- Check `_global-templates/patches/` for patch file
- Verify patch ID matches filename (without `.patch` extension)

### Preview Files Not Created

- Check file permissions
- Verify project folder is writable
- Check for errors in logs

### Patch Application Fails

- Check backup was created
- Review error messages in report
- Verify file paths are correct
- Check for syntax errors in patch template

---

## Next Steps

1. **Run Initial Detection**: `node cli.js detect`
2. **Review Reports**: Check `logs/` directory
3. **Propose Patches**: Use `propose` command for projects needing updates
4. **Preview Patches**: Always preview before applying
5. **Apply Carefully**: Use `--confirm` only after reviewing previews
6. **Generate SEO**: Run SEO generator for all projects

---

## Support

For issues or questions:
- Check logs in `_global-defaults/logs/`
- Review patch templates in `_global-templates/patches/`
- Check `refresh-rules.json` for detection rules
- Review `cms-manifest.json` for project data

