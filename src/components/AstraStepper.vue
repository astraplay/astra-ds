<script setup lang="ts">
import { Step as VoltStep, StepList as VoltStepList, Stepper as VoltStepper } from '../volt/stepper';

export interface AstraStepItem {
    key: number;
    label: string;
    description?: string;
}

interface Props {
    steps: AstraStepItem[];
    currentStep: number;
    maxVisitedStep?: number;
}

const props = withDefaults(defineProps<Props>(), {
    maxVisitedStep: 1,
});

const emit = defineEmits<{
    (e: 'select', step: number): void;
}>();

function isClickable(stepKey: number): boolean {
    return stepKey <= Math.max(props.currentStep, props.maxVisitedStep);
}

function handleValueUpdate(value: string | number | undefined): void {
    if (value === undefined) {
        return;
    }

    const numericStep = Number(value);
    if (!Number.isNaN(numericStep) && isClickable(numericStep)) {
        emit('select', numericStep);
    }
}
</script>

<template>
    <nav aria-label="Etapas" class="w-full overflow-x-auto pb-1">
        <VoltStepper :value="currentStep" @update:value="handleValueUpdate">
            <VoltStepList>
                <VoltStep
                    v-for="step in steps"
                    :key="step.key"
                    :value="step.key"
                    :disabled="!isClickable(step.key)"
                >
                    <span class="block text-xs font-semibold text-slate-900 dark:text-[#f4f5f7] truncate">
                        {{ step.label }}
                    </span>
                    <span
                        v-if="step.description"
                        class="block text-[11px] font-normal text-slate-600 dark:text-zinc-400 truncate"
                    >
                        {{ step.description }}
                    </span>
                </VoltStep>
            </VoltStepList>
        </VoltStepper>
    </nav>
</template>
