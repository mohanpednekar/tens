# frozen_string_literal: true

require 'time'

module InternalTestFlightVersion
  # The cadence claim is UTC; use the corresponding release day in India.
  def self.for_archive(period:, now: Time.now)
    instant = period.to_s.empty? ? now : Time.iso8601(period)
    day = instant.getlocal('+05:30')
    [day.year % 100, day.month, day.day].join('.')
  end

  # Tens Internal auto-adds each processed build, but Apple's delay varies a lot: builds 221 and 222
  # appeared after about 20 min on 2026-12-17, while 223 to 228 all missed a 25 min wait later that
  # day. The distribute job may run 65 min in all, so the lane stops waiting 55 min after it started,
  # whatever the processing wait and notes took, leaving room for runner setup and the next step.
  GROUP_WAIT_DEFAULT = 25 * 60
  GROUP_WAIT_BUDGET = 55 * 60

  def self.group_wait_deadline(started_at:)
    started_at + GROUP_WAIT_BUDGET
  end
end
