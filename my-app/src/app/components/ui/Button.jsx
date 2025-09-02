"use client";
import react from react;
import clsx from  "clsx"


export default function Button({
    children, 
    varirant="primary",
    size="md",
    className="",
    ...props
})
{
    const baseStyles=
       "inline-flex items-center justify-center font-medium rounded-3xl transition focus:outline-none";




       const variants={
        primary: "bg-secondary text-white hover:bg-primary",
        secondary: "bg-primary text-white hover:bg-secondary",
        outline: "border border-primary text-primary hover:bg-primary hover:text-white",
        danger:" bg-secondary text-white rounded-3xl hover:bg-primary transition",
    }


     const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
}

  return (
    <button
      className={clsx(
        baseStyles,
        variants[variant],
        sizes[size],
        className // allow overrides
      )}
      {...props}
    >
      {children}
    </button>
  );
}