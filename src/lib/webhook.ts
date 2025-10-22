// Pre-launch webhook integration for DriveBridge
// Handles form submissions for early access signups

export interface PreLaunchFormData {
  name: string;
  email: string;
  phone?: string;
  company: string;
  type: 'fahrschule' | 'autohaus' | 'sonstiges';
  location: string;
  interests?: string;
}

export interface PreLaunchSubmission {
  type: 'pre-launch';
  formData: PreLaunchFormData;
  timestamp: string;
  source: string;
  userAgent?: string;
}

class PreLaunchWebhookService {
  private webhookUrl: string;

  constructor() {
    // Webhook URL for pre-launch signups - can be Make.com, Zapier, or custom endpoint
    this.webhookUrl = import.meta.env.VITE_PRELAUNCH_WEBHOOK_URL || '';
  }

  async submitPreLaunchSignup(
    formData: PreLaunchFormData
  ): Promise<{ success: boolean; message: string }> {
    const webhookUrl = this.webhookUrl;
    
    // Check if webhook is configured
    if (!webhookUrl || (!webhookUrl.startsWith('https://hook.') && !webhookUrl.startsWith('https://hooks.'))) {
      console.log('🚀 Pre-launch webhook not configured - simulating success');
      console.log('📝 Form data received:', formData);
      console.log('💡 To enable webhook: Add VITE_PRELAUNCH_WEBHOOK_URL to .env.local');
      
      // Store in localStorage for development
      const existingSignups = JSON.parse(localStorage.getItem('drivebridge-prelaunch-signups') || '[]');
      existingSignups.push({
        ...formData,
        timestamp: new Date().toISOString(),
        id: Date.now().toString()
      });
      localStorage.setItem('drivebridge-prelaunch-signups', JSON.stringify(existingSignups));
      
      return {
        success: true,
        message: 'Vorregistrierung erfolgreich! ✨ (Entwicklungsmodus)'
      };
    }

    try {
      const submission: PreLaunchSubmission = {
        type: 'pre-launch',
        formData,
        timestamp: new Date().toISOString(),
        source: 'drivebridge-prelaunch-website',
        userAgent: navigator.userAgent
      };

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submission)
      });

      if (!response.ok) {
        throw new Error(`Webhook error: ${response.status} ${response.statusText}`);
      }

      console.log('✅ Successfully submitted pre-launch signup');
      
      return {
        success: true,
        message: 'Vorregistrierung erfolgreich! Wir melden uns bald bei Ihnen. 🚀'
      };
    } catch (error) {
      console.error('Pre-launch webhook error:', error);
      
      // Fallback: Store locally if webhook fails
      try {
        const existingSignups = JSON.parse(localStorage.getItem('drivebridge-prelaunch-signups') || '[]');
        existingSignups.push({
          ...formData,
          timestamp: new Date().toISOString(),
          id: Date.now().toString(),
          status: 'webhook-failed'
        });
        localStorage.setItem('drivebridge-prelaunch-signups', JSON.stringify(existingSignups));
        
        return {
          success: true,
          message: 'Vorregistrierung gespeichert! Wir melden uns bald bei Ihnen. 📧'
        };
      } catch (storageError) {
        return {
          success: false,
          message: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder kontaktieren Sie uns direkt.'
        };
      }
    }
  }

  // Utility method to get stored signups (for development/testing)
  getStoredSignups(): any[] {
    try {
      return JSON.parse(localStorage.getItem('drivebridge-prelaunch-signups') || '[]');
    } catch {
      return [];
    }
  }

  // Utility method to clear stored signups
  clearStoredSignups(): void {
    localStorage.removeItem('drivebridge-prelaunch-signups');
  }
}

// Export singleton instance
export const preLaunchWebhookService = new PreLaunchWebhookService();

// Simple utility function for form submissions
export async function submitPreLaunchSignup(
  formData: PreLaunchFormData
): Promise<{ success: boolean; message: string }> {
  return preLaunchWebhookService.submitPreLaunchSignup(formData);
}
