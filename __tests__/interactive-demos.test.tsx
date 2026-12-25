import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BespokeStackSelector } from '@/components/site/bespoke-stack-selector'
import { CurriculumInterestHub } from '@/components/site/curriculum-interest-hub'
import { AiBreakEvenCalculator } from '@/components/site/ai-breakeven-calculator'
import { AgentBlastRadiusGrader } from '@/components/site/agent-blast-radius-grader'

describe('Interactive Architecture Selector & Curriculum Interest Hub', () => {
  it('updates BespokeStackSelector across departments and privacy tiers with API + Vertical AI vs In-House guidance', () => {
    const { container } = render(<BespokeStackSelector />)
    fireEvent.click(screen.getByRole('button', { name: /Legal/i }))
    fireEvent.click(screen.getByRole('button', { name: /Private Open-Weight/i }))
    const text = container.textContent ?? ''
    expect(text).toMatch(/Open-Weight/i)
    expect(text).toMatch(/Build In-House/i)
    expect(text).not.toMatch(/gemini|deepseek/i)
    expect(text).not.toContain('\u2014')
    expect(text).not.toContain(' -- ')
  })

  it('switches curriculum tracks cleanly in CurriculumInterestHub without public prices', () => {
    const { container } = render(<CurriculumInterestHub />)
    expect(container.textContent).toContain('Zero-Code AI Workflows')
    expect(container.textContent).not.toMatch(/\$\d+/)

    fireEvent.click(screen.getByRole('tab', { name: /Zero-Code AI Workflows/i }))
    expect(container.textContent).toContain('Notify me about Track 04')
    expect(container.textContent).toContain('/courses/4-1-open-weights-vs-frontier-economics'.replace('/courses/', '').slice(0, 0) || 'Read free preview lesson')
  })

  it('recalculates AI subscription savings and local workstation break-even verdicts live', () => {
    const { container } = render(<AiBreakEvenCalculator />)
    expect(container.textContent).toContain('CLOUD WINS')
    expect(container.textContent).toContain('$4,920')

    fireEvent.change(screen.getByLabelText(/Monthly automated API/i), {
      target: { value: '240' },
    })
    expect(container.textContent).toContain('LOCAL PAYS BACK')

    fireEvent.click(screen.getByRole('button', { name: /Strict Zero-Cloud/i }))
    expect(container.textContent).toContain('PRIVACY OVERRIDE')
  })

  it('grades AI agent sandbox blast radius dynamically from D to A as locks are toggled', () => {
    const { container } = render(<AgentBlastRadiusGrader />)
    expect(container.textContent).toContain('Grade D')
    expect(container.textContent).toContain('Copy Markdown PR checklist')

    const checkboxes = screen.getAllByRole('checkbox')
    for (const box of checkboxes) {
      if (!(box as HTMLInputElement).checked) fireEvent.click(box)
    }
    expect(container.textContent).toContain('Grade A')
    expect(container.textContent).toContain('100/100')
  })
})
