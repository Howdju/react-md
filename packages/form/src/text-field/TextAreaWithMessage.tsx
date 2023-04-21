import React, { forwardRef, ReactElement } from "react";

import {
  FieldMessageContainerExtension,
  FormMessageContainer,
} from "../FormMessageContainer";
import { TextArea, TextAreaProps } from "./TextArea";

/**
 * @remarks \@since 2.5.0
 */
export type TextAreaWithMessageProps =
  FieldMessageContainerExtension<TextAreaProps>;

/**
 * This component is a simple wrapper for the `TextArea` and `FormMessage`
 * components that should be used along with the `useTextField` hook to
 * conditionally show help and error messages with a `TextArea`.
 *
 * Simple example:
 *
 * ```ts
 * const [value, areaProps] = useTextField({
 *   id: "area-id",
 * });
 *
 * return (
 *   <TextFieldWithMessage
 *     label="Label"
 *     placeholder="Placeholder"
 *     {...areaProps}
 *   />
 * );
 * ```
 *
 * @remarks \@since 2.5.0
 */
export const TextAreaWithMessage = forwardRef<
  HTMLTextAreaElement,
  TextAreaWithMessageProps
>(function TextAreaWithMessage(
  { messageProps, messageContainerProps, maxLength, value, ...props },
  ref
): ReactElement {
  const length = maxLength ? (value ? value.length : 0) : undefined;
  const messageId = messageProps?.id ?? props.id + "-message";
  return (
    <FormMessageContainer
      {...messageContainerProps}
      messageProps={{ ...messageProps, id: messageId, length, maxLength }}
    >
      <TextArea {...props} value={value} maxLength={maxLength} ref={ref} />
    </FormMessageContainer>
  );
});
