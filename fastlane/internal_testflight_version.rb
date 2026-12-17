# frozen_string_literal: true

require 'time'

module InternalTestFlightVersion
  # The cadence claim is UTC; use the corresponding release day in India.
  def self.for_archive(period:, now: Time.now)
    instant = period.to_s.empty? ? now : Time.iso8601(period)
    day = instant.getlocal('+05:30')
    [day.year % 100, day.month, day.day].join('.')
  end
end
