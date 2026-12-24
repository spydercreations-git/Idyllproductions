import React from 'react';

/** Hidden from people. Bots fill in every box they find, which gives them away. */
export const BotTrap: React.FC<{ value: string; onChange: (value: string) => void }> = ({ value, onChange }) => (
  <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
    <label>
      Leave this empty
      <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  </div>
);

export const SendError: React.FC<{ email: string }> = ({ email }) => (
  <p role="alert" className="border border-red-300 bg-red-50 rounded-[4px] px-4 py-3 text-base text-red-900">
    Sorry, this could not be sent. Your text is still here, so please try again, or email us at{' '}
    <a href={`mailto:${email}`} className="font-medium underline underline-offset-4">{email}</a>.
  </p>
);
