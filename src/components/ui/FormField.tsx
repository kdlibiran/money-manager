interface FormFieldProps {
  label: string;
  type?: 'text' | 'number' | 'email' | 'password';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}

export function FormField({
  label,
  type = 'text',
  onChange,
  placeholder,
  required = false,
}: FormFieldProps) {
  return (
    <view className="FormGroup">
      <text className="FormLabel">
        {label}
        {required && <text style={{ color: '#dc2626' }}> *</text>}
      </text>
      <input
        className="FormInput"
        type={type}
        placeholder={placeholder}
        bindinput={(e) => onChange(e.detail.value)}
      />
    </view>
  );
}
