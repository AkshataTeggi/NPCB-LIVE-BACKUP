import * as React from "react"

interface CustomCheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

const CustomCheckbox = React.forwardRef<HTMLInputElement, CustomCheckboxProps>(
  ({ className, label, checked, onChange, ...props }, ref) => {
    return (
      <label
        className="rfq-custom-checkbox"
        style={{
          display: "flex",
          cursor: "pointer",
          fontSize: "5px",
          lineHeight: "1",
        }}
      >
        <input
          type="checkbox"
          ref={ref}
          checked={checked}
          onChange={onChange}
          style={{
            width: "2px",
            height: "2px"
          }}
          {...props}
        />
        <span style={{ fontSize: "5px" }}>{label}</span>
      </label>
    )
  },
)
CustomCheckbox.displayName = "CustomCheckbox"

export { CustomCheckbox }

