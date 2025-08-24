// Setp 2 : Create a reducer.
import {createReducer, on} from "@ngrx/store";
import { DecrementCount, IncrementCount, ResetCount } from "./counter.action";

export interface CounterState {
    count: number
};

export const initialCounterState:CounterState = {
    count: 0
};

export const counterReducer = createReducer(
    initialCounterState,
    on(IncrementCount, state => ({
        ...state,
        count: state.count + 1
    })),
    on(DecrementCount, state => ({
        ...state,
        count: state.count - 1
    })),
    on(ResetCount, state => ({
        ...state,
        count: 0
    }))
)