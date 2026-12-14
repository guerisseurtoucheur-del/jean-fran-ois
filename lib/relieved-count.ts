'use client'

import { useEffect, useState } from 'react'

const BASE_COUNT = 6450
const PER_WEEK = 6
const START_DATE = new Date('2024-01-01')
const MS_PER_WEEK = 1000 * 60 * 60 * 24 * 7

export const INITIAL_RELIEVED_COUNT = 6500

export function computeRelievedCount(today: Date = new Date()): number {
  const diffWeeks = Math.floor(Math.abs(today.getTime() - START_DATE.getTime()) / MS_PER_WEEK)
  return BASE_COUNT + diffWeeks * PER_WEEK
}

// Computed after mount so server and client render the same initial markup.
export function useRelievedCount(): number {
  const [count, setCount] = useState(INITIAL_RELIEVED_COUNT)

  useEffect(() => {
    setCount(computeRelievedCount())
  }, [])

  return count
}
