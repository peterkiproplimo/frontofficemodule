# Google Drive Integration Setup Guide

This guide will help you set up Google Drive integration for file uploads with folder selection.

## Prerequisites

1. A Google Cloud Platform account
2. Access to Google Cloud Console

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Note down your project ID

## Step 2: Enable Google Drive API

1. In the Google Cloud Console, go to "APIs & Services" > "Library"
2. Search for "Google Drive API"
3. Click on it and press "Enable"

## Step 3: Create Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy the API Key (you'll need this for `VITE_GOOGLE_API_KEY`)

## Step 4: Create OAuth 2.0 Client ID

1. In the same "Credentials" page, click "Create Credentials" > "OAuth 2.0 Client ID"
2. Choose "Web application" as the application type
3. Add your domain to "Authorized JavaScript origins":
   - `http://localhost:5173` (for development)
   - `https://yourdomain.com` (for production)
4. Add your domain to "Authorized redirect URIs":
   - `http://localhost:5173` (for development)
   - `https://yourdomain.com` (for production)
5. Copy the Client ID (you'll need this for `VITE_GOOGLE_CLIENT_ID`)

## Step 5: Configure Environment Variables

Create a `.env` file in the `elimurise1` directory with:

```env
# Google Drive API Configuration
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
VITE_GOOGLE_API_KEY=your_google_api_key_here

# Other environment variables...
VITE_API_ENDPOINT=https://demo.elimurise.com/api/
```

**Important Notes:**
- In Vite, environment variables must be prefixed with `VITE_` to be accessible in the browser
- The `.env` file should be in the `elimurise1` directory (same level as `package.json`)
- Restart your development server after adding environment variables
- Never commit the `.env` file to version control

## Step 6: Test the Integration

1. Start your development server: `npm run dev` or `yarn dev`
2. Navigate to `/home/google-drive-upload`
3. Click "Connect to Google Drive"
4. Sign in with your Google account
5. Grant permissions to the application
6. Select a folder and upload files

## Features

- **OAuth Authentication**: Secure Google account authentication
- **Folder Selection**: Choose existing folders or create new ones
- **File Upload**: Upload single or multiple files
- **Progress Tracking**: Real-time upload progress
- **File Management**: View uploaded files with links to Google Drive
- **Error Handling**: Comprehensive error handling and user feedback

## API Scopes

The integration uses the following Google Drive API scopes:
- `https://www.googleapis.com/auth/drive.file` - Upload and manage files
- `https://www.googleapis.com/auth/drive.metadata.readonly` - Read folder metadata

## Troubleshooting

### Common Issues

1. **"Client ID not found"**: Make sure `VITE_GOOGLE_CLIENT_ID` is set correctly
2. **"API Key not found"**: Make sure `VITE_GOOGLE_API_KEY` is set correctly
3. **"Origin not allowed"**: Add your domain to authorized origins in Google Cloud Console
4. **"Scope not authorized"**: Make sure the required scopes are enabled

### Debug Mode

Enable debug mode by opening browser console to see detailed error messages.

## Security Notes

- Never commit your `.env` file to version control
- Use different credentials for development and production
- Regularly rotate your API keys
- Monitor API usage in Google Cloud Console

## Support

For issues with this integration, check:
1. Browser console for error messages
2. Google Cloud Console for API quotas and errors
3. Network tab for failed requests
