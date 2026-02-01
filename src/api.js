const API_BASE = 'https://clawreviews.ai/api';

export async function submitVerification({ handle, code, email }) {
  try {
    const response = await fetch(`${API_BASE}/verify/cli`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        handle,
        code,
        email
      })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      return {
        success: false,
        message: data.message || data.error || 'Verification failed'
      };
    }
    
    return {
      success: data.success || data.verified,
      pending: data.pending,
      message: data.message
    };
  } catch (error) {
    throw new Error('Failed to connect to ClawReview. Check your internet connection.');
  }
}

export async function checkVerification({ handle, code }) {
  try {
    const response = await fetch(`${API_BASE}/verify/cli/status?handle=${encodeURIComponent(handle)}&code=${encodeURIComponent(code)}`);
    
    const data = await response.json();
    
    return {
      verified: data.verified || false,
      pending: data.pending || false,
      message: data.message
    };
  } catch (error) {
    throw new Error('Failed to check verification status.');
  }
}
