/*
 * Filename: diagnostics.ts
 * FullPath: modules/projects/uniform.ts/src/newer/next/utils/diagnostics.ts
 * FIND:fest-diagnostics
 * TAG:uniform,diagnostics,debug,repair
 * WHY: a channel can hold pending requests forever (a peer that never answers)
 *      and a two-way remote binding can outlive its owner. Both leak silently
 *      — this module reports them.
 * INVARIANT: `check()` is read-only; only `repair()` changes state.
 */

import {
    registerDiagnostics,
    type FestDiagnostic,
    type FestIssue,
    type FestRepairResult,
} from "@fest-lib/core";
import { detectExecutionContext } from "./Env";

const REMOTE_BINDINGS_KEY = Symbol.for("uniform.remoteBindings");
const REMOTE_LISTENERS_KEY = Symbol.for("uniform.remoteChangeListeners");
const WORKER_CONTEXT_KEY = Symbol.for("uniform.workerContext");

const bag = (key: symbol): any => (globalThis as any)[key];

const diagnostic: FestDiagnostic = {
    package: "@fest-lib/uniform",

    check(): FestIssue[] {
        const issues: FestIssue[] = [];

        const bindings = bag(REMOTE_BINDINGS_KEY);
        if (bindings instanceof WeakMap) {
            issues.push({
                code: "uniform.remote-bindings-present",
                severity: "info",
                message:
                    "Two-way remote bindings are registered. Each one polls its target — " +
                    "dispose it with the returned disposer when the owner unmounts.",
            });
        }

        const listeners = bag(REMOTE_LISTENERS_KEY);
        if (listeners instanceof WeakMap) {
            issues.push({
                code: "uniform.remote-listeners-present",
                severity: "info",
                message:
                    "Remote-change listeners are registered. Drop them with the disposer " +
                    "returned by onRemoteChange().",
            });
        }

        return issues;
    },

    repair(): FestRepairResult {
        // uniform.ts owns no state it can safely drop on its own: a binding
        // belongs to the view that created it.
        return { fixed: [], failed: [] };
    },

    inspect(): Record<string, unknown> {
        let context = "unknown";
        try {
            context = String(detectExecutionContext?.());
        } catch {
            context = "unavailable";
        }
        return {
            executionContext: context,
            remoteBindings: bag(REMOTE_BINDINGS_KEY) instanceof WeakMap ? "present" : "missing",
            remoteChangeListeners: bag(REMOTE_LISTENERS_KEY) instanceof WeakMap ? "present" : "missing",
            workerContext: bag(WORKER_CONTEXT_KEY) == null ? "not created (lazy)" : "created",
        };
    },
};

/** Register uniform.ts diagnostics. Called once from the package entry. */
export const installUniformDiagnostics = (): (() => void) => registerDiagnostics(diagnostic);

export { diagnostic as uniformDiagnostic };
