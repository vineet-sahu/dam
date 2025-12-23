## Backend Integration Tests

Integration tests for the DAM platform that validate core functionality against a running Docker stack.

### Test Coverage

The test suite covers:

1. **Health Check**
   - API health endpoint responds correctly

2. **Authentication Flow**
   - User signup
   - User signin with cookie-based authentication

3. **Asset Management**
   - Asset upload
   - Asset retrieval
   - Owner-only asset deletion (403 for non-owners)

4. **Share Link Features**
   - Share link creation with expiry and download limits
   - Public access to shared assets
   - Password-protected shares
   - Password validation (correct and incorrect passwords)
   - Share link view count tracking

5. **Access Control**
   - Only asset owners can delete their assets
   - Share links respect expiry and download limits

### Prerequisites

- Docker services must be running:
  ```bash
  docker-compose up -d
  ```

- Backend dependencies installed:
  ```bash
  cd backend
  npm install
  ```

### Running Tests

```bash
cd backend
npm run test:integration
```

### Override API URL

```bash
cd backend
TEST_API_BASE_URL=http://localhost:3004 npm run test:integration
```

### Test Environment

- **API Base URL**: `http://localhost:3004` (default)
- **Test Users**: Created dynamically with unique emails
- **Test Assets**: Small text files for fast uploads

### Test Structure

Tests are located in `backend/test/integration/dam.core-flow.test.ts` and use:
- Jest for test framework
- Custom HTTP helpers for API calls
- Cookie-based authentication
- FormData for file uploads

### Adding New Tests

1. Create test cases in `dam.core-flow.test.ts`
2. Use helper functions from `helpers/http.ts`
3. Ensure unique test data (emails, tokens)
4. Clean up test data if needed (currently tests are isolated)
