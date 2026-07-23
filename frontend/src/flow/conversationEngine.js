/**
 * Modular conversation graph (LangGraph-style flow without the library).
 * Each step is a pure transition based on current `step` + user input.
 */

import { classifyWard } from './classifyWard.js'

/** @typedef {'awaiting_symptoms' | 'awaiting_name' | 'awaiting_age' | 'awaiting_query' | 'complete'} FlowStep */

/**
 * @typedef {Object} PatientState
 * @property {string} name
 * @property {string} age
 * @property {string} query
 * @property {string} ward
 */

/**
 * @typedef {Object} FlowState
 * @property {FlowStep} step
 * @property {PatientState} patient
 */

export const WELCOME_MESSAGE =
  "Hello, I'm the hospital reception assistant. Please describe your symptoms or what brings you in today."

/**
 * @returns {FlowState}
 */
export function createInitialFlowState() {
  return {
    step: 'awaiting_symptoms',
    patient: { name: '', age: '', query: '', ward: '' },
  }
}

/**
 * Process one user turn. Returns new state, bot reply lines, and whether to trigger submit.
 * @param {FlowState} state
 * @param {string} userText
 * @returns {{ nextState: FlowState, botReplies: string[], shouldSubmit: boolean }}
 */
export function advanceConversation(state, userText) {
  const text = userText.trim()
  if (!text) {
    return { nextState: state, botReplies: [], shouldSubmit: false }
  }

  const patient = { ...state.patient }

  switch (state.step) {
    case 'awaiting_symptoms': {
      patient.query = text
      patient.ward = classifyWard(text)
      return {
        nextState: { step: 'awaiting_name', patient },
        botReplies: [
          `Based on your description, you are assigned to **${patient.ward}**. What is your full name?`,
        ],
        shouldSubmit: false,
      }
    }
    case 'awaiting_name': {
      patient.name = text
      return {
        nextState: { step: 'awaiting_age', patient },
        botReplies: ['Thank you. What is your age?'],
        shouldSubmit: false,
      }
    }
    case 'awaiting_age': {
      patient.age = text
      if (!patient.query.trim()) {
        return {
          nextState: { step: 'awaiting_query', patient },
          botReplies: [
            'Could you briefly describe the reason for your visit?',
          ],
          shouldSubmit: false,
        }
      }
      return {
        nextState: { step: 'complete', patient },
        botReplies: ['Your details are complete. Sending your information now…'],
        shouldSubmit: true,
      }
    }
    case 'awaiting_query': {
      patient.query = text
      return {
        nextState: { step: 'complete', patient },
        botReplies: ['Thank you. Sending your information now…'],
        shouldSubmit: true,
      }
    }
    case 'complete':
    default:
      return { nextState: state, botReplies: [], shouldSubmit: false }
  }
}
