// src/utils/msg91Widget.js
const MSG91_WIDGET_ID = '366c776e6c4a333436343034';
const MSG91_WIDGET_TOKEN = '602671TYVzNJDEm56b2bd741P1';
const MSG91_SCRIPT_URL = 'https://verify.msg91.com/otp-provider.js';

let scriptPromise = null;
let lastSuccessToken = '';

function parseErrorMessage(err, fallback) {
  if (!err) return fallback;
  if (typeof err === 'string') return err;
  return err.message || err.error || err.msg || fallback;
}

function loadMsg91Script() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Browser environment required.'));
  }
  if (typeof window.initSendOTP === 'function') {
    return Promise.resolve();
  }
  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${MSG91_SCRIPT_URL}"]`);
    if (existing) {
      const check = setInterval(() => {
        if (typeof window.initSendOTP === 'function') {
          clearInterval(check);
          resolve();
        }
      }, 100);
      setTimeout(() => {
        clearInterval(check);
        if (typeof window.initSendOTP === 'function') resolve();
        else reject(new Error('Timed out loading OTP verification script.'));
      }, 10000);
      return;
    }

    const script = document.createElement('script');
    script.src = MSG91_SCRIPT_URL;
    script.type = 'text/javascript';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error('Failed to load MSG91 OTP verification service.'));
    };
    document.body.appendChild(script);
  });

  return scriptPromise;
}

export async function initMsg91Widget(captchaRenderId = 'msg91-captcha-container') {
  await loadMsg91Script();

  if (typeof window.initSendOTP !== 'function') {
    throw new Error('MSG91 OTP SDK did not initialize.');
  }

  lastSuccessToken = '';

  if (typeof window.sendOtp !== 'function' || typeof window.verifyOtp !== 'function') {
    window.initSendOTP({
      widgetId: MSG91_WIDGET_ID,
      tokenAuth: MSG91_WIDGET_TOKEN,
      exposeMethods: true,
      captchaRenderId,
      success: (data) => {
        if (typeof data === 'string') {
          lastSuccessToken = data;
        } else if (data && (data.message || data.token || data.accessToken)) {
          lastSuccessToken = data.message || data.token || data.accessToken;
        }
      },
      failure: () => {},
    });

    // Wait briefly for SDK methods to bind onto window
    await new Promise((resolve, reject) => {
      const start = Date.now();
      const poll = setInterval(() => {
        if (typeof window.sendOtp === 'function' && typeof window.verifyOtp === 'function') {
          clearInterval(poll);
          resolve();
        } else if (Date.now() - start > 8000) {
          clearInterval(poll);
          reject(new Error('OTP service took too long to initialize. Please try again.'));
        }
      }, 100);
    });
  }
}

export function normalizePhoneDigits(rawPhone, countryCode = '+91') {
  const cleaned = String(rawPhone || '').replace(/[\s()-]/g, '');
  if (cleaned.startsWith('+')) {
    const digits = cleaned.replace(/\D/g, '');
    return digits.length >= 10 ? digits : null;
  }
  let digits = cleaned.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  if (digits.length === 10) {
    const cc = countryCode.replace(/\D/g, '') || '91';
    digits = `${cc}${digits}`;
  }
  return digits.length >= 11 && digits.length <= 15 ? digits : null;
}

export async function sendWidgetOtp(phoneDigits, captchaRenderId = 'msg91-captcha-container') {
  await initMsg91Widget(captchaRenderId);

  return new Promise((resolve, reject) => {
    window.sendOtp(
      phoneDigits,
      (res) => {
        const reqId =
          typeof res === 'string'
            ? res
            : res?.message || res?.reqId || res?.data?.reqId || '';
        resolve({ reqId, raw: res });
      },
      (err) => {
        reject(new Error(parseErrorMessage(err, 'Failed to send OTP. Please check the number and try again.')));
      }
    );
  });
}

export async function verifyWidgetOtp(otp, reqId) {
  await initMsg91Widget();
  lastSuccessToken = '';

  return new Promise((resolve, reject) => {
    window.verifyOtp(
      String(otp).trim(),
      (res) => {
        const token =
          (typeof res === 'string' && res) ||
          res?.message ||
          res?.token ||
          res?.accessToken ||
          res?.data?.accessToken ||
          lastSuccessToken ||
          '';
        if (!token) {
          reject(new Error('OTP verified, but verification token was missing. Please try again.'));
          return;
        }
        resolve({ accessToken: token, raw: res });
      },
      (err) => {
        reject(new Error(parseErrorMessage(err, 'Invalid or expired OTP. Please try again.')));
      },
      reqId || undefined
    );
  });
}

export async function retryWidgetOtp(reqId, channel = '11') {
  await initMsg91Widget();

  return new Promise((resolve, reject) => {
    window.retryOtp(
      channel,
      (res) => resolve(res),
      (err) => reject(new Error(parseErrorMessage(err, 'Could not resend OTP right now.'))),
      reqId || undefined
    );
  });
}
