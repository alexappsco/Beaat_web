'use client';

import { useRef } from 'react';

import { OTP_LENGTH } from 'src/auth/constants';

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function OtpInput({ value, onChange }: Props) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length: OTP_LENGTH }, (_, index) => value[index] || '');

  const updateDigit = (index: number, digit: string) => {
    const next = digits.slice();
    next[index] = digit;
    onChange(next.join('').slice(0, OTP_LENGTH));
  };

  return (
    <div className="auth-otp" dir="rtl">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(node) => {
            inputsRef.current[index] = node;
          }}
          className={['auth-otp-input', digit ? 'is-filled' : ''].filter(Boolean).join(' ')}
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(event) => {
            const nextDigit = event.target.value.replace(/\D/g, '').slice(-1);
            updateDigit(index, nextDigit);
            if (nextDigit && index < OTP_LENGTH - 1) {
              inputsRef.current[index + 1]?.focus();
            }
          }}
          onKeyDown={(event) => {
            if (event.key === 'Backspace' && !digits[index] && index > 0) {
              inputsRef.current[index - 1]?.focus();
            }
          }}
        />
      ))}
    </div>
  );
}
