"use client"

import * as React from "react"
import {
  Control,
  Controller,
  FieldValues,
  useFormContext,
  Path,
  FormProvider,
  ControllerRenderProps,
  FieldError,
} from "react-hook-form"

import {
  createContext,
  useContext,
} from "react"

import {
  cn,
} from "@/lib/utils"
import { Label } from "@/components/ui/label"

const FormFieldContext = createContext({
  name: "",
})

const useFormFieldContext = () => {
  return useContext(FormFieldContext)
}

const Form = ({
  children,
  ...props
}: React.ComponentProps<typeof FormProvider>) => {
  return (
    <FormProvider {...props}>
      {children}
    </FormProvider>
  )
}

const FormField = <TFieldValues extends FieldValues = FieldValues, TName extends Path<TFieldValues> = Path<TFieldValues>>(
  {
    control,
    name,
    render,
  }: {
    control: Control<TFieldValues>
    name: TName
    render: (field: ControllerRenderProps<TFieldValues, TName>) => React.ReactElement
  }
) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <FormFieldContext.Provider value={{ name }}>
          {render(field)}
        </FormFieldContext.Provider>
      )}
    />
  )
}

const FormItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "space-y-2",
        className
      )}
      {...props}
    />
  )
})
FormItem.displayName = "FormItem"

const FormLabel = React.forwardRef<
  HTMLLabelElement,
  React.HTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => {
  return (
    <Label
      ref={ref}
      className={cn(
        "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...props}
    />
  )
})
FormLabel.displayName = "FormLabel"

const FormControl = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("min-h-0 flex-1", className)}
      {...props}
    />
  )
})
FormControl.displayName = "FormControl"

const FormMessage = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  const { name } = useFormFieldContext()
  const context = useFormContext()
  const error = context?.formState?.errors[name] as FieldError | undefined

  if (!error) return null

  return (
    <p
      ref={ref}
      className={cn("text-sm font-medium text-destructive", className)}
      {...props}
    >
      {error?.message}
    </p>
  )
})
FormMessage.displayName = "FormMessage"

export {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormField,
  FormMessage,
}
