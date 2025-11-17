# CMS Manifest - Usage Guide

## Overview

The CMS Manifest (`cms-manifest.json`) is a central registry of all real estate landing page projects. It provides a single source of truth for project metadata, status, and configuration.

## File Location

`_global-defaults/cms-manifest.json`

## Structure

```json
{
  "projects": [
    {
      "id": "unique-project-id",
      "projectName": "Display Name",
      "folder": "folder-name-in-portal",
      "projectUrl": "https://project-url.com",
      "status": "created|in-progress|live|stale",
      "lastUpdated": "YYYY-MM-DD",
      "overrides": {
        "default_contact_cta_text": "Custom CTA"
      },
      "seo": {
        "title": "SEO Title",
        "description": "SEO Description",
        "canonical": "https://canonical-url.com",
        "og_image": "./path/to/og-image.jpg"
      }
    }
  ],
  "globalDefaultsRef": "/_global-defaults/default-config.json",
  "generatedOn": "YYYY-MM-DD",
  "version": "1.0.0"
}
```

## Project Fields

### Required Fields

- **id**: Unique identifier (lowercase, hyphens)
- **projectName**: Display name of the project
- **folder**: Folder name in `RealEstate-Builder-Portal/`
- **status**: Current status (see below)

### Optional Fields

- **projectUrl**: Live URL of the project
- **lastUpdated**: Last update date (YYYY-MM-DD)
- **overrides**: Project-specific configuration overrides
- **seo**: SEO metadata (title, description, canonical, og_image)

## Project Status

- **created**: Project folder created, initial setup
- **in-progress**: Currently being developed
- **live**: Published and live
- **stale**: Needs updates or refresh

## Adding Projects

### Method 1: Using Template Engine

When generating a new project, it's automatically added to CMS:

```javascript
const { generateProject, addProjectToCMS } = require('./template-engine');

// Generate project
await generateProject('My Project', 'https://myproject.com');

// Or manually add
addProjectToCMS({
    id: 'my-project',
    projectName: 'My Project',
    folder: 'my-project-folder',
    projectUrl: 'https://myproject.com',
    status: 'created'
});
```

### Method 2: Manual Edit

Edit `cms-manifest.json` directly:

```json
{
  "projects": [
    {
      "id": "new-project",
      "projectName": "New Project",
      "folder": "new-project-folder",
      "projectUrl": "https://newproject.com",
      "status": "created",
      "lastUpdated": "2024-01-20",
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

## Updating Projects

### Update Status

```javascript
const { updateProjectStatus } = require('./template-engine');

updateProjectStatus('my-project', 'live');
```

### Update SEO

```javascript
const manifest = JSON.parse(fs.readFileSync('cms-manifest.json', 'utf8'));
const project = manifest.projects.find(p => p.id === 'my-project');

project.seo.title = 'New SEO Title';
project.seo.description = 'New SEO Description';
project.lastUpdated = new Date().toISOString().split('T')[0];

fs.writeFileSync('cms-manifest.json', JSON.stringify(manifest, null, 2));
```

## Listing Projects

### All Projects

```javascript
const { listProjects } = require('./template-engine');

const all = listProjects();
```

### Filter by Status

```javascript
const live = listProjects({ status: 'live' });
const inProgress = listProjects({ status: 'in-progress' });
```

## Project Overrides

Projects can override global defaults:

```json
{
  "overrides": {
    "default_contact_cta_text": "Schedule Visit",
    "default_brochure_cta_text": "Get Brochure",
    "primary_mobile_numbers": ["+911234567890"]
  }
}
```

These overrides are merged with global config when generating/refreshing projects.

## SEO Metadata

Each project can have SEO metadata:

```json
{
  "seo": {
    "title": "Project Name - Luxury Properties | Company",
    "description": "Premium properties with world-class amenities...",
    "canonical": "https://project-url.com",
    "og_image": "./assets/logos/og-image.jpg"
  }
}
```

If empty, SEO generator will auto-generate based on project name and description.

## Best Practices

1. **Keep IDs Unique**: Use lowercase, hyphens, no spaces
2. **Update lastUpdated**: Always update when making changes
3. **Use Consistent Status**: Stick to defined status values
4. **Maintain SEO**: Keep SEO metadata up to date
5. **Version Control**: Commit manifest changes to git

## Integration with Other Systems

### Refresh Engine

Refresh engine reads from CMS manifest to scan projects:

```javascript
const { detectOutdatedProjects } = require('./refresh-engine');
// Automatically uses projects from cms-manifest.json
```

### SEO Generator

SEO generator uses CMS manifest for bulk generation:

```javascript
const { generateSEOForAll } = require('./seo-generator');
// Reads all projects from cms-manifest.json
```

### Template Engine

Template engine syncs with CMS:

```javascript
const { syncFromCMS } = require('./template-engine');
// Regenerates missing projects from manifest
```

## Troubleshooting

### Project Not Found

- Check project ID matches exactly (case-sensitive)
- Verify project exists in manifest
- Check folder path is correct

### Duplicate IDs

- Each project must have unique ID
- Check existing projects before adding
- Use descriptive IDs (e.g., `sbr-queens-villa` not `project1`)

### Invalid JSON

- Validate JSON syntax before saving
- Use JSON validator
- Check for trailing commas

## Example Workflow

1. **Generate New Project**
   ```bash
   node template-engine.js "New Project" "https://newproject.com"
   ```

2. **Add to CMS** (if not auto-added)
   ```javascript
   addProjectToCMS({ id: 'new-project', ... });
   ```

3. **Update Status When Live**
   ```javascript
   updateProjectStatus('new-project', 'live');
   ```

4. **Generate SEO**
   ```bash
   node cli.js generate-seo --all
   ```

5. **Detect Outdated Patterns**
   ```bash
   node cli.js detect
   ```

6. **Apply Patches if Needed**
   ```bash
   node cli.js apply new-project add-seo-meta --confirm
   ```

## Support

For questions:
- Check `cms-manifest.json` structure
- Review project examples in manifest
- Check logs in `_global-defaults/logs/`

