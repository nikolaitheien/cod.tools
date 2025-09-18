import { createFormHook, createFormHookContexts } from '@tanstack/react-form'
import { CheckboxField } from './checkbox-field'
import { CheckboxGroupField } from './checkbox-group-field'
import { ColorHexField } from './color-hex-field'
import { ImageOrIconField } from './image-or-icon-field'
import { MultiSelectField } from './multi-select'
import { NumericField } from './numeric-field'
import { RadioGroupField } from './radio-group-field'
import { SelectField } from './select-field'
import { SubmitButton } from './submit-button'
import { TabField } from './tab-field'
import { TextField } from './text-field'
import { TextareaField } from './textarea-field'

export const { fieldContext, useFieldContext, formContext, useFormContext } =
  createFormHookContexts()

export const { useAppForm, withForm } = createFormHook({
  fieldComponents: {
    CheckboxField,
    CheckboxGroupField,
    ColorHexField,
    ImageOrIconField,
    MultiSelectField,
    NumericField,
    RadioGroupField,
    SelectField,
    TabField,
    TextField,
    TextareaField,
  },
  formComponents: {
    SubmitButton,
  },
  fieldContext,
  formContext,
})
