# Consolidated Reporting API

This directory contains the consolidated reporting API structure that replaces the individual API folders for reporting-related tables.

## Structure

- `reporting.service.ts` - Consolidated service class with methods for all reporting tables
- `reporting.controller.ts` - Consolidated controller class with HTTP handlers for all reporting tables  
- `reporting.routes.ts` - Consolidated routes with all REST endpoints
- `README.md` - This documentation file

## API Endpoints

All reporting endpoints are now under `/api/reporting/` prefix:

### Artifacts
- `GET /api/reporting/artifacts` - Get all artifacts
- `GET /api/reporting/artifacts/:id` - Get artifact by ID
- `POST /api/reporting/artifacts` - Create new artifact
- `PUT /api/reporting/artifacts/:id` - Update artifact
- `DELETE /api/reporting/artifacts/:id` - Delete artifact

### Components
- `GET /api/reporting/components` - Get all components
- `GET /api/reporting/components/:id` - Get component by ID
- `POST /api/reporting/components` - Create new component
- `PUT /api/reporting/components/:id` - Update component
- `DELETE /api/reporting/components/:id` - Delete component

### Modules
- `GET /api/reporting/modules` - Get all modules
- `GET /api/reporting/modules/:id` - Get module by ID
- `POST /api/reporting/modules` - Create new module
- `PUT /api/reporting/modules/:id` - Update module
- `DELETE /api/reporting/modules/:id` - Delete module

### Objects
- `GET /api/reporting/objects` - Get all objects
- `GET /api/reporting/objects/:id` - Get object by ID
- `POST /api/reporting/objects` - Create new object
- `PUT /api/reporting/objects/:id` - Update object
- `DELETE /api/reporting/objects/:id` - Delete object

### Activity Logs
- `GET /api/reporting/activity-logs` - Get all activity logs
- `GET /api/reporting/activity-logs/:id` - Get activity log by ID
- `POST /api/reporting/activity-logs` - Create new activity log
- `PUT /api/reporting/activity-logs/:id` - Update activity log
- `DELETE /api/reporting/activity-logs/:id` - Delete activity log

### Open Questions
- `GET /api/reporting/open-questions` - Get all open questions
- `GET /api/reporting/open-questions/:id` - Get open question by ID
- `POST /api/reporting/open-questions` - Create new open question
- `PUT /api/reporting/open-questions/:id` - Update open question
- `DELETE /api/reporting/open-questions/:id` - Delete open question

### Resources
- `GET /api/reporting/resources` - Get all resources
- `GET /api/reporting/resources/:id` - Get resource by ID
- `POST /api/reporting/resources` - Create new resource
- `PUT /api/reporting/resources/:id` - Update resource
- `DELETE /api/reporting/resources/:id` - Delete resource

### Systems
- `GET /api/reporting/systems` - Get all systems
- `GET /api/reporting/systems/:id` - Get system by ID
- `POST /api/reporting/systems` - Create new system
- `PUT /api/reporting/systems/:id` - Update system
- `DELETE /api/reporting/systems/:id` - Delete system

### Updates
- `GET /api/reporting/updates` - Get all updates
- `GET /api/reporting/updates/:id` - Get update by ID
- `POST /api/reporting/updates` - Create new update
- `PUT /api/reporting/updates/:id` - Update update
- `DELETE /api/reporting/updates/:id` - Delete update

## Migration Notes

**Breaking Changes:**
- All reporting endpoints have moved from their individual paths (e.g., `/api/artifacts`) to the consolidated path (e.g., `/api/reporting/artifacts`)
- Frontend applications using these APIs will need to update their API calls to use the new paths

**Database Tables:**
- `artifacts` - Artifacts table
- `components` - Components table  
- `modules` - Modules table
- `objects` - Objects table
- `energy_activity_log` - Activity logs table
- `open_questions` - Open questions table
- `resources` - Resources table
- `systems` - Systems table
- `updates` - Updates table

## Benefits

1. **Better Organization** - Related functionality is grouped together
2. **Easier Maintenance** - Single location for all reporting-related code
3. **Consistent Structure** - All reporting endpoints follow the same patterns
4. **Reduced Duplication** - Common patterns are implemented once
5. **Type Safety** - Full TypeScript support with proper error handling

## Usage Example

```typescript
// Get all artifacts
const response = await fetch('/api/reporting/artifacts');
const artifacts = await response.json();

// Create new component
const newComponent = await fetch('/api/reporting/components', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'New Component', description: 'Component description' })
});
```