# Google Drive Image Upload Setup

This guide explains how to use the Google Drive image upload feature in the application.

## Overview

The application now includes a complete Google Drive integration for uploading images. The system uses OAuth 2.0 authentication to securely connect to Google Drive and upload image files.

## Components Created

### 1. Frontend Components

#### `ImageDriveUpload.tsx`
A React component that provides a complete interface for:
- Google OAuth authentication
- Image file selection with preview
- Upload progress tracking
- Display of uploaded images with view/download links

**Location:** `elimurise1/src/components/ImageDriveUpload.tsx`

**Usage:**
```tsx
import ImageDriveUpload from '../components/ImageDriveUpload';

<ImageDriveUpload
  onUploadSuccess={(file) => console.log('Uploaded:', file)}
  onUploadError={(error) => console.error('Error:', error)}
  onImageSelect={(imageUrl) => setSelectedImage(imageUrl)}
  maxFileSize={10}
/>
```

#### `GoogleOAuthRedirect.tsx`
Handles the OAuth callback from Google after user authentication.

**Location:** `elimurise1/src/pages/GoogleOAuthRedirect.tsx`

### 2. Service Layer

#### `googleImageUploadService.ts`
A service class that handles:
- OAuth 2.0 authentication flow
- Token exchange and refresh
- Image upload to Google Drive
- Folder creation and management

**Location:** `elimurise1/src/services/googleImageUploadService.ts`

**Key Methods:**
```typescript
// Generate auth URL for OAuth flow
const authUrl = googleImageUploadService.generateAuthUrl();

// Exchange code for tokens
await googleImageUploadService.exchangeCodeForToken(code);

// Upload image
await googleImageUploadService.uploadImage(file, folderId, onProgress);

// Check if signed in
const isSignedIn = googleImageUploadService.isSignedIn();
```

### 3. URL Constants

#### `constants.ts`
Added Google OAuth URLs and API endpoints:
- `GOOGLE_OAUTH` - OAuth configuration
- `GOOGLE_APIS` - API endpoints
- `GOOGLE_OAUTH.SCOPES` - Available OAuth scopes

**Location:** `elimurise1/src/utils/constants.ts`

#### `googleOAuthUrls.ts`
Utility functions for generating OAuth URLs:
- `generateGoogleAuthUrl()` - Generate authorization URL
- `generateTokenExchangeUrl()` - Generate token exchange URL
- `generateTokenRefreshUrl()` - Generate refresh URL
- And more...

**Location:** `elimurise1/src/utils/googleOAuthUrls.ts`

## Features

### 1. Image Upload Features
- ✅ Multiple image selection
- ✅ Image preview
- ✅ File size validation (default: 10MB max)
- ✅ Progress tracking during upload
- ✅ View uploaded images
- ✅ Download images from Google Drive
- ✅ Support for JPEG, PNG, GIF, WebP

### 2. Authentication Features
- ✅ Google OAuth 2.0 integration
- ✅ Automatic token refresh
- ✅ Persistent authentication (localStorage)
- ✅ Sign in/out functionality

### 3. Google Drive Integration
- ✅ Direct upload to Google Drive
- ✅ Preserve file metadata
- ✅ Get view and download links
- ✅ Thumbnail support

## Setup Instructions

### 1. Configure Google Cloud Console

The credentials are already configured in the service file:
- **Client ID:** `1056323070211-jc21517cqebttjhp98sc664ujb83k9bq.apps.googleusercontent.com`
- **Client Secret:** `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`
- **Redirect URI:** `http://localhost:5173/home/oauthclientredirect`

### 2. Add Route for OAuth Redirect

Add this route to your router configuration:

```typescript
import GoogleOAuthRedirect from '../pages/GoogleOAuthRedirect';

// In your routes array
{
  path: '/home/oauthclientredirect',
  element: <GoogleOAuthRedirect />
}
```

### 3. Add to Project Page

Import and use the component in your project upload page:

```typescript
import ImageDriveUpload from '../components/ImageDriveUpload';

// In your component
<ImageDriveUpload
  onUploadSuccess={(file) => {
    console.log('Image uploaded:', file);
    // Handle uploaded file
  }}
  onImageSelect={(url) => setImageUrl(url)}
/>
```

## How It Works

### 1. Authentication Flow
1. User clicks "Sign in with Google"
2. Redirects to Google OAuth consent screen
3. User grants permissions
4. Redirects back with authorization code
5. Exchange code for access/refresh tokens
6. Store tokens in localStorage

### 2. Upload Flow
1. User selects images
2. Images are validated (type, size)
3. Preview is generated
4. User clicks "Upload to Google Drive"
5. Service uploads each image via Google Drive API
6. Progress is tracked and displayed
7. Uploaded files are shown with view/download links

### 3. Token Management
- Access tokens are stored in localStorage
- Tokens automatically refresh when expired
- Sign out clears all tokens

## API Reference

### ImageDriveUpload Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| onUploadSuccess | (file: UploadedFile) => void | - | Called when upload succeeds |
| onUploadError | (error: string) => void | - | Called on upload error |
| onImageSelect | (url: string) => void | - | Called when image is selected |
| maxFileSize | number | 10 | Max file size in MB |
| className | string | '' | Additional CSS classes |

### googleImageUploadService Methods

| Method | Returns | Description |
|--------|---------|-------------|
| generateAuthUrl() | string | Get OAuth authorization URL |
| exchangeCodeForToken(code: string) | Promise | Exchange code for tokens |
| refreshAccessToken() | Promise<string> | Refresh access token |
| uploadImage(file: File, folderId?: string, onProgress?: Function) | Promise | Upload image to Drive |
| createFolder(name: string, parentId?: string) | Promise | Create folder |
| listFolders() | Promise<Folder[]> | List Drive folders |
| isSignedIn() | boolean | Check auth status |
| signOut() | void | Clear tokens |

## Examples

### Basic Usage
```tsx
function MyComponent() {
  const [images, setImages] = useState([]);

  return (
    <ImageDriveUpload
      onUploadSuccess={(file) => {
        setImages([...images, file]);
      }}
    />
  );
}
```

### With Image Selection
```tsx
function MyForm() {
  const [selectedImage, setSelectedImage] = useState('');

  return (
    <ImageDriveUpload
      onImageSelect={(url) => setSelectedImage(url)}
      maxFileSize={5}
    />
  );
}
```

### Check Auth Status
```tsx
import googleImageUploadService from '../services/googleImageUploadService';

const isConnected = googleImageUploadService.isSignedIn();
```

## Troubleshooting

### Common Issues

1. **"No authorization code received"**
   - Make sure redirect URI is configured in Google Cloud Console
   - Check browser console for errors

2. **"Upload failed"**
   - Verify OAuth token is valid
   - Check file size limits
   - Ensure internet connection

3. **"Token exchange failed"**
   - Verify client secret is correct
   - Check redirect URI matches exactly
   - Clear localStorage and try again

### Debug Mode

Enable console logging to see detailed information:
```typescript
console.log('Auth URL:', googleImageUploadService.generateAuthUrl());
console.log('Signed In:', googleImageUploadService.isSignedIn());
```

## Security Notes

- ⚠️ Never commit client secrets to version control
- ✅ Tokens are stored securely in localStorage
- ✅ HTTPS should be used in production
- ✅ Token refresh happens automatically
- ✅ Users can sign out to revoke access

## Next Steps

1. Add the component to your upload page
2. Configure the OAuth redirect route
3. Test the authentication flow
4. Test image uploads
5. Handle uploaded files in your application

## Support

For issues or questions:
1. Check browser console for errors
2. Verify Google Cloud Console settings
3. Review OAuth flow documentation
4. Test with a simple image first

---

Created with Google Drive API and OAuth 2.0
