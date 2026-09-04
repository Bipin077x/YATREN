export interface IEmailProvider {
  sendEmail(to: string, template: string, payload: any): Promise<{ success: boolean; providerRef?: string; error?: string }>;
}

export interface ISmsProvider {
  sendSms(to: string, message: string): Promise<{ success: boolean; providerRef?: string; error?: string }>;
}

export interface IPushProvider {
  sendPush(token: string, title: string, body: string, payload?: any): Promise<{ success: boolean; providerRef?: string; error?: string }>;
}

export class MockEmailProvider implements IEmailProvider {
  async sendEmail(to: string, template: string, payload: any) {
    console.log(`[MockEmailProvider] Sending ${template} to ${to} with payload:`, payload);
    return { success: true, providerRef: `email_${Date.now()}` };
  }
}

export class MockSmsProvider implements ISmsProvider {
  async sendSms(to: string, message: string) {
    console.log(`[MockSmsProvider] Sending SMS to ${to}: ${message}`);
    return { success: true, providerRef: `sms_${Date.now()}` };
  }
}

export class MockPushProvider implements IPushProvider {
  async sendPush(token: string, title: string, body: string, payload?: any) {
    console.log(`[MockPushProvider] Sending PUSH to ${token}: ${title} - ${body}`);
    return { success: true, providerRef: `push_${Date.now()}` };
  }
}

export const EmailProvider = new MockEmailProvider();
export const SmsProvider = new MockSmsProvider();
export const PushProvider = new MockPushProvider();
