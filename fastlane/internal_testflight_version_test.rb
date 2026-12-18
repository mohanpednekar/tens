# frozen_string_literal: true

require 'minitest/autorun'
require_relative 'internal_testflight_version'

class InternalTestFlightVersionTest < Minitest::Test
  def test_uses_the_claims_indian_date_even_if_the_runner_starts_later
    assert_equal '26.12.17', InternalTestFlightVersion.for_archive(
      period: '2026-12-16T18:30:00.000Z', now: Time.utc(2026, 12, 18)
    )
  end

  def test_same_day_keeps_the_same_version
    %w[2026-12-17T02:30:00Z 2026-12-17T17:30:00Z].each do |period|
      assert_equal '26.12.17', InternalTestFlightVersion.for_archive(period: period)
    end
  end

  def test_manual_archive_uses_current_indian_day_without_zero_padding
    assert_equal '27.1.1', InternalTestFlightVersion.for_archive(period: '', now: Time.utc(2026, 12, 31, 19))
  end

  def test_invalid_claim_does_not_silently_use_current_date
    assert_raises(ArgumentError) { InternalTestFlightVersion.for_archive(period: 'invalid') }
  end

  def test_group_wait_uses_the_rest_of_the_job_budget_when_the_build_is_already_processed
    assert_equal 58 * 60, InternalTestFlightVersion.group_wait_seconds(started_at: 100.0, now: 100.0)
  end

  def test_group_wait_shrinks_after_a_long_processing_wait
    assert_equal 28 * 60, InternalTestFlightVersion.group_wait_seconds(started_at: 0.0, now: 30 * 60.0)
  end

  def test_group_wait_never_drops_below_the_floor
    assert_equal 25 * 60, InternalTestFlightVersion.group_wait_seconds(started_at: 0.0, now: 40 * 60.0)
  end
end
