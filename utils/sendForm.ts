/** Sends a form through our private function. True only when the email really went out. */
export async function sendForm(form: 'contact' | 'apply' | 'format', data: object): Promise<boolean> {
  try {
    const response = await fetch('/api/send-form', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ form, data }),
    });
    const result = await response.json();
    return response.ok && result.ok === true;
  } catch {
    return false;
  }
}
