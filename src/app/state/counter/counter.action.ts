import {createAction} from "@ngrx/store";

// Step 1 : Create & Register Actions

// [Counter Component] Increment -> Unique name provided to the action. Simillarly we have to give unique name for all the actions.

export const IncrementCount = createAction('[Counter Component] Increment');
export const DecrementCount = createAction('[Counter Component] DecrementCount');
export const ResetCount = createAction('[Counter Component] ResetCount');