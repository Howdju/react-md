import { ChangeEventHandler, CSSProperties, FocusEventHandler, HTMLAttributes, KeyboardEventHandler, MouseEventHandler, MutableRefObject, Ref } from "react";
import { ListElement } from "@react-md/list";
import { TransitionHooks } from "@react-md/transition";
import { ItemRefList } from "@react-md/utils";
import { AutoCompleteData, AutoCompleteListboxPositionOptions, AutoCompleteProps } from "./types";
declare type EventHandlers = Pick<HTMLAttributes<HTMLTextAreaElement>, "onBlur" | "onFocus" | "onChange" | "onClick" | "onKeyDown">;
export declare type RequiredAutoCompleteProps = Required<Pick<AutoCompleteProps, "data" | "filter" | "filterOptions" | "filterOnNoValue" | "valueKey" | "getResultId" | "getResultValue" | "clearOnAutoComplete">>;
export declare type OptionalAutoCompleteProps = Pick<AutoCompleteProps, "onAutoComplete" | "disableShowOnFocus">;
export interface AutoCompleteOptions extends EventHandlers, OptionalAutoCompleteProps, RequiredAutoCompleteProps, AutoCompleteListboxPositionOptions {
    isListAutocomplete: boolean;
    isInlineAutocomplete: boolean;
    forwardedRef?: Ref<HTMLTextAreaElement>;
    suggestionsId: string;
    propValue?: string;
    defaultValue?: string;
}
export interface AutoCompleteReturnValue {
    ref: (instance: HTMLTextAreaElement | null) => void;
    match: string;
    value: string;
    visible: boolean;
    activeId: string;
    itemRefs: ItemRefList<HTMLLIElement>;
    filteredData: readonly AutoCompleteData[];
    listboxRef: MutableRefObject<ListElement | null>;
    handleBlur: FocusEventHandler<HTMLTextAreaElement>;
    handleFocus: FocusEventHandler<HTMLTextAreaElement>;
    handleClick: MouseEventHandler<HTMLTextAreaElement>;
    handleChange: ChangeEventHandler<HTMLTextAreaElement>;
    handleKeyDown: KeyboardEventHandler<HTMLTextAreaElement>;
    handleAutoComplete: (index: number) => void;
    fixedStyle: CSSProperties | undefined;
    transitionHooks: Required<TransitionHooks>;
}
/**
 * This hook handles all the autocomplete's "logic" and behavior.
 *
 * @internal
 */
export declare function useAutoComplete({ suggestionsId, data, propValue, defaultValue, filter: filterFn, filterOptions, filterOnNoValue, valueKey, getResultId, getResultValue, onBlur, onFocus, onClick, onChange, onKeyDown, forwardedRef, onAutoComplete, clearOnAutoComplete, anchor, xMargin, yMargin, vwMargin, vhMargin, transformOrigin, listboxWidth, listboxStyle, preventOverlap, disableSwapping, disableVHBounds, closeOnResize, closeOnScroll, disableShowOnFocus: propDisableShowOnFocus, isListAutocomplete, isInlineAutocomplete, }: AutoCompleteOptions): AutoCompleteReturnValue;
export {};
